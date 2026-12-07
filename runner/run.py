"""Run or resume an Inspect evaluation with a signed-in Codex controller."""

import argparse
import hashlib
import json
import os
import re
import shlex
import subprocess
import sys
import time
from contextlib import ExitStack, contextmanager
from dataclasses import dataclass, field
from pathlib import Path
from uuid import uuid4

from coloph_agent_inspect.publishing import download_live_logs, static_space_origin
from coloph_agent_runtime import CodexSessionExpiredError, CodexSubscriptionAuth
from dotenv import dotenv_values, load_dotenv
from huggingface_hub import HfApi, get_token
from inspect_ai.log import read_eval_log

from app_server import ACCOUNT_LOCK, CODEX_DOCKER
from checkout_package import copy_checkout_package
from package_artifact import ANTA_ROOT, WORKER_TARBALL
from publishing import publish
from sample_attribution import INSTALL_COHORTS
from workspace import BUILD, HERE, docker, load_manifest, load_runtime

DEFAULT_AUTH_VOLUME = "anta-benchmark-codex-auth"
DEFAULT_AGENT_MODEL = "gpt-5.6-luna"
DEFAULT_MAX_SAMPLES = 8


def remove(name):
    docker("rm", "-fv", name)


def host_auth():
    config = HERE / ".env.codex"
    configured_home = dotenv_values(config).get("CODEX_HOME")
    if config.exists() and not configured_home:
        raise SystemExit(f"Set CODEX_HOME in {config}.")
    try:
        local = (
            CodexSubscriptionAuth.from_local(
                codex_home=Path(configured_home).expanduser()
            )
            if configured_home
            else CodexSubscriptionAuth.from_local()
        )
        return local.controller_snapshot(min_valid_seconds=300)
    except CodexSessionExpiredError as error:
        raise SystemExit(str(error)) from error
    except (FileNotFoundError, ValueError) as error:
        if configured_home:
            raise SystemExit(
                f"Sign in to Codex with ChatGPT in the runner’s CODEX_HOME ({configured_home})."
            ) from error
        return None


def runner_revision():
    root = HERE.parent
    return {
        "runner_commit": subprocess.check_output(
            ["git", "rev-parse", "HEAD"],
            cwd=root,
            text=True,
        ).strip(),
        "runner_dirty_checkout": bool(
            subprocess.check_output(
                ["git", "status", "--porcelain"],
                cwd=root,
                text=True,
            )
        ),
    }


def require_checkout_package(manifest):
    commit = subprocess.check_output(
        ["git", "rev-parse", "HEAD"],
        cwd=ANTA_ROOT,
        text=True,
    ).strip()
    dirty = subprocess.check_output(["git", "status", "--porcelain"], cwd=ANTA_ROOT)
    if manifest.get("dirty_checkout") or commit != manifest["anta_commit"] or dirty:
        raise SystemExit(
            "The benchmark package differs from the clean Anta submodule. Start a new evaluation."
        )


@contextmanager
def install_network(manifest):
    name = "anta-install-" + uuid4().hex
    artifact = BUILD / manifest["anta_artifact"]
    if not (artifact / WORKER_TARBALL).is_file():
        raise RuntimeError(
            "The checkout package is missing before starting the install registry."
        )
    with ExitStack() as cleanup:
        docker("volume", "create", name)
        cleanup.callback(docker, "volume", "rm", name)
        docker(
            "run",
            "-d",
            "--name",
            name,
            "--pull=never",
            "--init",
            "--cap-drop=ALL",
            "--security-opt=no-new-privileges",
            "--read-only",
            "--mount",
            f"type=volume,src={name},dst=/egress",
            "--mount",
            f"type=bind,src={artifact},dst=/package,readonly",
            "--entrypoint",
            "python",
            manifest["runtime_image"],
            "/opt/install_registry.py",
            "/package",
        )
        cleanup.callback(remove, name)
        deadline = time.monotonic() + 10
        while time.monotonic() < deadline:
            ready = docker(
                "exec", name, "test", "-S", "/egress/registry.sock", check=False
            )
            if ready.returncode == 0:
                break
            time.sleep(0.1)
        else:
            raise RuntimeError(
                f"The install registry did not start: {docker('logs', name).stdout}"
            )
        yield name


@contextmanager
def infrastructure(auth_volume, manifest):
    prefix = "anta-benchmark-" + uuid4().hex
    volume, controller, proxy = (
        f"{prefix}-{role}" for role in ("egress", "codex", "proxy")
    )
    mount = f"type=volume,src={volume},dst=/egress"
    auth_mount = (
        ["--mount", f"type=volume,src={auth_volume},dst=/home/agent/.codex"]
        if auth_volume
        else []
    )
    with ExitStack() as cleanup:
        docker("volume", "create", volume)
        cleanup.callback(docker, "volume", "rm", volume)
        docker(
            "run",
            "-d",
            "--name",
            proxy,
            "--pull=never",
            "--init",
            "--cap-drop=ALL",
            "--security-opt=no-new-privileges",
            "--read-only",
            "--mount",
            mount,
            "--entrypoint",
            "python",
            manifest["runtime_image"],
            "/opt/proxy.py",
        )
        cleanup.callback(remove, proxy)
        docker(
            "run",
            "-d",
            "--name",
            controller,
            "--pull=never",
            "--init",
            "--cap-drop=ALL",
            "--security-opt=no-new-privileges",
            "--network=none",
            "--env",
            "HTTPS_PROXY=http://127.0.0.1:3128",
            "--env",
            "HTTP_PROXY=http://127.0.0.1:3128",
            "--env",
            "NO_PROXY=127.0.0.1,localhost",
            "--env",
            "CODEX_EXEC_SERVER_URL=none",
            "--mount",
            mount + ",readonly",
            *auth_mount,
            manifest["runtime_image"],
            "proxy",
        )
        cleanup.callback(remove, controller)
        CODEX_DOCKER.wait_for_socket(controller, "/egress/proxy.sock")
        yield controller


@dataclass(frozen=True)
class Evaluation:
    inspect_action: str
    inspect_args: tuple[str, ...]
    log_dir: Path
    onboarding: bool
    original_environment: str | None = None


@dataclass(frozen=True)
class LiveLogs:
    directory: str
    token: str = field(repr=False)


@dataclass(frozen=True)
class Publication:
    api: HfApi
    space_id: str
    live: LiveLogs | None = None


def argument_parser():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "--auth-volume", help="Use device login from this Docker volume"
    )
    parser.add_argument("--name", help="Human-readable evaluation name")
    parser.add_argument("--no-publish", action="store_true", help="Keep the run local")
    parser.add_argument(
        "--log-dir", type=Path, help="Parent directory for evaluation logs"
    )
    parser.add_argument("--tags", help="Comma-separated Inspect tags")
    parser.add_argument(
        "--agent-model", help=f"Codex model (default: {DEFAULT_AGENT_MODEL})"
    )
    parser.add_argument("--model", help=argparse.SUPPRESS)
    parser.add_argument("-T", "--task-arg", action="append", default=[])
    parser.add_argument("action", choices=["login", "eval", "retry"])
    return parser


def model_name(parser, args):
    legacy_models = [
        value.partition("=")[2]
        for value in args.task_arg
        if value.startswith("agent_model=")
    ]
    if len(legacy_models) > 1 or (
        legacy_models and args.agent_model and legacy_models[0] != args.agent_model
    ):
        parser.error("Supply one consistent Codex model.")
    model = (
        args.agent_model or (legacy_models[0] if legacy_models else DEFAULT_AGENT_MODEL)
    ).strip()
    if not model or any(char in model for char in ",/ \t\r\n"):
        parser.error("Give --agent-model one Codex model name.")
    if args.model and args.model not in ("mockllm/model", f"codex/{model}"):
        parser.error("Use --agent-model to select the Codex model.")
    return model


def plan_evaluation(parser, args, inspect_args):
    if args.action == "retry":
        if not inspect_args or not inspect_args[0].endswith((".eval", ".json")):
            parser.error(
                "Pass the original .eval or .json log immediately after retry."
            )
        original = Path(inspect_args[0]).resolve()
        if not original.is_file():
            parser.error(f"No evaluation log at {original}.")
        header = read_eval_log(str(original), header_only=True)
        return Evaluation(
            inspect_action="eval-retry",
            inspect_args=(str(original), *inspect_args[1:]),
            log_dir=(args.log_dir or original.parent).resolve(),
            onboarding=(header.eval.task_args or {}).get("cohort") in INSTALL_COHORTS,
            original_environment=(header.eval.metadata or {}).get(
                "benchmark_environment"
            ),
        )

    name = (args.name or "").strip()
    if not name or any(char in name for char in ",\n\r"):
        parser.error("Give this run a non-empty --name without commas or line breaks.")
    model = model_name(parser, args)
    task_args = [item for item in args.task_arg if not item.startswith("agent_model=")]
    inspect_args = list(inspect_args)
    for item in [*task_args, f"agent_model={model}"]:
        inspect_args.extend(["-T", item])
    inspect_args.extend(
        [
            "--model",
            f"codex/{model}",
            "--metadata",
            f"run_name={json.dumps(name, ensure_ascii=False)}",
        ]
    )
    if args.tags:
        inspect_args.extend(["--tags", args.tags])
    log_parent = (args.log_dir or HERE / "logs").resolve()
    return Evaluation(
        inspect_action="eval",
        inspect_args=tuple(inspect_args),
        log_dir=log_parent / f"run-{uuid4().hex}",
        onboarding=any(f"cohort={cohort}" in task_args for cohort in INSTALL_COHORTS),
    )


def publication_for(parser):
    load_dotenv(HERE / ".env")
    space_id = os.getenv("ANTA_HF_SPACE")
    token = get_token()
    if not space_id or not token:
        parser.error(
            "Set ANTA_HF_SPACE and HF_TOKEN, or use --no-publish for a local run."
        )
    api = HfApi(token=token)
    try:
        static_space_origin(api, space_id)
    except ValueError as error:
        parser.error(str(error))

    live_parent = os.getenv("ANTA_HF_LIVE_LOG_DIR", "").rstrip("/")
    live_space_id = os.getenv("ANTA_HF_LIVE_SPACE", "")
    if bool(live_parent) != bool(live_space_id):
        parser.error(
            "Set both ANTA_HF_LIVE_LOG_DIR and ANTA_HF_LIVE_SPACE for live viewing."
        )
    if not live_parent:
        return Publication(api, space_id)

    match = re.fullmatch(
        r"hf://buckets/([a-zA-Z0-9][a-zA-Z0-9_.-]*)/([a-zA-Z0-9][a-zA-Z0-9_.-]*)(?:/[a-zA-Z0-9][a-zA-Z0-9_.-]*)*",
        live_parent,
    )
    if not match:
        parser.error("ANTA_HF_LIVE_LOG_DIR must be an hf://buckets/owner/bucket path.")
    bucket_id = f"{match[1]}/{match[2]}"
    live_token = os.getenv("ANTA_HF_LIVE_TOKEN") or token
    live_api = HfApi(token=live_token)
    if not live_api.bucket_info(bucket_id).private:
        parser.error(f"Use a private Hugging Face bucket for {bucket_id}.")
    live_space = live_api.space_info(live_space_id)
    if not live_space.private or live_space.sdk != "docker" or not live_space.host:
        parser.error(f"Use a private Hugging Face Docker Space for {live_space_id}.")
    print(
        f"Live Inspect viewer: {live_space.host.rstrip('/')}\n"
        f"Space access: https://huggingface.co/spaces/{live_space_id}",
        flush=True,
    )
    return Publication(
        api, space_id, LiveLogs(f"{live_parent}/run-{uuid4().hex}", live_token)
    )


def environment_identity(manifest, revision):
    encoded = json.dumps([manifest, revision], sort_keys=True).encode()
    return hashlib.sha256(encoded).hexdigest()


def log_arguments(plan, live):
    if live:
        return ["--log-dir", live.directory, "--log-shared", "10"]
    return ["--log-dir", str(plan.log_dir)]


def evaluation_environment(controller, manifest, revision, *, network, live):
    env = {
        **os.environ,
        "ANTA_CONTROLLER": controller,
        "ANTA_BENCHMARK_MANIFEST": json.dumps(manifest),
        "ANTA_BENCHMARK_RUNNER": json.dumps(revision),
    }
    env.pop("ANTA_INSTALL_NETWORK", None)
    env.pop("ANTA_HF_LIVE_TOKEN", None)
    env.pop("HF_TOKEN", None)
    if network:
        env["ANTA_INSTALL_NETWORK"] = network
    if live:
        env["HF_TOKEN"] = live.token
    return env


def recover_live_logs(live, log_dir, *, run_failed):
    try:
        download_live_logs(live.directory, log_dir, token=live.token)
    except Exception as error:
        recovery = shlex.join(
            [
                "hf",
                "buckets",
                "sync",
                live.directory,
                str(log_dir),
                "--ignore-existing",
            ]
        )
        print(
            f"Could not copy live logs from {live.directory}: {error}\n"
            f"Recover with a bucket token: {recovery}",
            file=sys.stderr,
            flush=True,
        )
        if not run_failed:
            raise


def execute_evaluation(plan, manifest, revision, auth_volume, live, extra_args):
    auth = host_auth() if auth_volume is None else None
    volume = None if auth else auth_volume or DEFAULT_AUTH_VOLUME
    with ExitStack() as cleanup:
        controller = cleanup.enter_context(infrastructure(volume, manifest))
        if auth:
            CODEX_DOCKER.install_auth(controller, auth)
            del auth
        status = docker("exec", controller, "codex", "login", "status", check=False)
        if (
            status.returncode
            or "Logged in using ChatGPT" not in status.stdout + status.stderr
        ):
            raise SystemExit(
                "Sign in to the host Codex CLI or run uv run python run.py login."
            )
        network = (
            cleanup.enter_context(install_network(manifest))
            if plan.onboarding
            else None
        )
        env = evaluation_environment(
            controller, manifest, revision, network=network, live=live
        )
        if plan.inspect_action == "eval":
            env.setdefault("INSPECT_EVAL_MAX_SAMPLES", str(DEFAULT_MAX_SAMPLES))
        try:
            subprocess.run(
                [
                    sys.executable,
                    "-m",
                    "inspect_ai",
                    plan.inspect_action,
                    *plan.inspect_args,
                    *extra_args,
                    *log_arguments(plan, live),
                ],
                cwd=HERE,
                env=env,
                check=True,
            )
        finally:
            if live:
                recover_live_logs(
                    live, plan.log_dir, run_failed=sys.exc_info()[0] is not None
                )


def login(auth_volume):
    with infrastructure(
        auth_volume or DEFAULT_AUTH_VOLUME, load_runtime()
    ) as controller:
        subprocess.run(
            [
                "docker",
                "exec",
                "-i",
                controller,
                *ACCOUNT_LOCK,
                "codex",
                "login",
                "--device-auth",
            ],
            check=True,
        )


def incomplete_evaluation(log, header, revision):
    message = f"Evaluation incomplete ({header.status}): {log}"
    if revision["runner_dirty_checkout"]:
        return (
            message
            + "\nThis run used a dirty runner checkout and cannot be retried reproducibly. "
            "Start a new evaluation."
        )
    command = shlex.join(
        ["uv", "run", "--locked", "python", "run.py", "retry", str(log)]
    )
    return message + f"\nRetry with the original clean environment: {command}"


def check_completed_logs(log_dir, previous_logs, publication, revision):
    logs = sorted(
        (set(log_dir.glob("*.eval")) | set(log_dir.glob("*.json"))) - previous_logs
    )
    if not logs:
        raise SystemExit(f"Inspect produced no logs in {log_dir}.")
    failures = []
    for log in logs:
        try:
            header = read_eval_log(log, header_only=True)
        except Exception as error:
            failures.append(f"Cannot read evaluation log {log}: {error}")
            continue
        result = header.results
        if (
            header.status != "success"
            or result is None
            or result.completed_samples != result.total_samples
        ):
            failures.append(incomplete_evaluation(log, header, revision))
            continue
        if publication is None:
            continue
        try:
            print(publish(log, publication.api, publication.space_id), flush=True)
        except Exception as error:
            command = shlex.join(
                ["uv", "run", "--locked", "python", "publish.py", str(log)]
            )
            failures.append(
                f"Publishing failed for {log}: {error}\nRetry with: {command}"
            )
    if failures:
        raise SystemExit("\n".join(failures))


def main(argv=None):
    parser = argument_parser()
    args, inspect_args = parser.parse_known_args(argv)
    if args.action == "login":
        login(args.auth_volume)
        return

    plan = plan_evaluation(parser, args, inspect_args)
    if args.action == "eval":
        copy_checkout_package()
    manifest = load_manifest()
    require_checkout_package(manifest)
    revision = runner_revision()
    identity = environment_identity(manifest, revision)
    if args.action == "retry" and (
        revision["runner_dirty_checkout"] or identity != plan.original_environment
    ):
        parser.error(
            "Retry requires the original clean runner revision, Anta package, and runtime image."
        )
    extra_args = (
        ["--metadata", f"benchmark_environment={identity}"]
        if args.action == "eval"
        else []
    )

    publication = None if args.no_publish else publication_for(parser)
    plan.log_dir.mkdir(parents=True, exist_ok=args.action == "retry")
    previous_logs = set(plan.log_dir.iterdir())
    execute_evaluation(
        plan,
        manifest,
        revision,
        args.auth_volume,
        publication.live if publication else None,
        extra_args,
    )
    check_completed_logs(plan.log_dir, previous_logs, publication, revision)


if __name__ == "__main__":
    main()
