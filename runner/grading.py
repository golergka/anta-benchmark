"""Grade the agent’s code changes and save the results and source for review."""

import json
import os
import subprocess
import traceback
from pathlib import Path, PurePosixPath
from tempfile import TemporaryDirectory
from urllib.parse import urlparse

from anta_setup_checks import add_setup_route_check
from sample_attribution import SAMPLES, setup_mode
from source_view import write_source_view
from workspace import HERE, docker, load_manifest

BROWSER_DIR = HERE / "browser"


def validate_outcome(outcome):
    """Check the worker's JSON shape before using it as a grading result."""

    def valid_check(value):
        return type(value) is bool or (
            isinstance(value, dict)
            and bool(value)
            and all(type(item) is bool for item in value.values())
        )

    def valid_score(value):
        return type(value) in (int, float) and 0 <= value <= 1

    def validate_messages(field, failed, label):
        failures = outcome.get(field)
        if (
            not isinstance(failures, list)
            or any(
                not isinstance(message, str) or not message.strip()
                for message in failures
            )
            or failed != bool(failures)
        ):
            raise ValueError(f"Failed {label} requires specific failure messages")

    if not isinstance(outcome, dict):
        raise ValueError("Grader must return a result object")
    behavior = outcome.get("behaviorScore")
    if (
        type(outcome.get("use")) is not bool
        or not valid_score(behavior)
        or not isinstance(outcome.get("steps"), dict)
        or not outcome["steps"]
        or not all(valid_check(check) for check in outcome["steps"].values())
    ):
        raise ValueError("Grader must report separate Anta use and behavior checks")

    validate_messages("behaviorFailures", behavior < 1, "behavior")
    validate_messages("useFailures", outcome["use"] is False, "Anta use")
    source = outcome.get("sourceScore")
    if source is not None:
        if not valid_score(source):
            raise ValueError("Grader must report a source score between 0 and 1")
        validate_messages("sourceFailures", source < 1, "source")


def copy_browser_helpers(worker, directory):
    docker("cp", str(BROWSER_DIR), f"{worker}:{directory}/browser")


def worker_temp_dir(worker):
    return docker("exec", worker, "mktemp", "-d").stdout.strip()


def snapshot_path(name):
    path = PurePosixPath(name)
    if (
        path.is_absolute()
        or not path.name
        or ".." in path.parts
        or path.as_posix() != name
    ):
        raise ValueError(f"Invalid submission path: {name!r}")
    return path


def capture_source(worker, *, include_lockfile=False):
    """Read a filtered snapshot from the isolated workspace without copying a tree."""
    directory = worker_temp_dir(worker)
    script = f"{directory}/capture_source.py"
    docker("cp", str(HERE / "worker/capture_source.py"), f"{worker}:{script}")
    options = ("--include-lockfile",) if include_lockfile else ()
    result = docker("exec", worker, "python", "-I", script, *options, timeout=30)
    snapshot = json.loads(result.stdout)
    if not (
        isinstance(snapshot, dict)
        and isinstance(snapshot.get("files"), dict)
        and isinstance(snapshot.get("omitted"), list)
        and all(isinstance(data, str) for data in snapshot["files"].values())
        and all(isinstance(name, str) for name in snapshot["omitted"])
    ):
        raise ValueError("Invalid source snapshot from sample worker")
    for name in (*snapshot["files"], *snapshot["omitted"]):
        snapshot_path(name)
    return snapshot


def sample_document_base(sample_id):
    """Link sample notes only when this commit is available from the configured remote."""
    root = HERE.parent
    revision = os.environ.get("ANTA_BENCHMARK_REVISION")
    if not revision:
        revision = json.loads(os.environ.get("ANTA_BENCHMARK_RUNNER", "{}")).get(
            "runner_commit"
        )
    if not revision:
        revision = subprocess.check_output(
            ["git", "rev-parse", "HEAD"], cwd=root, text=True
        ).strip()
    remote = subprocess.run(
        ["git", "remote", "get-url", "origin"],
        cwd=root,
        capture_output=True,
        text=True,
        check=False,
    )
    if remote.returncode:
        return ""
    address = remote.stdout.strip()
    if address.startswith("git@github.com:"):
        path = address.removeprefix("git@github.com:")
    else:
        parsed = urlparse(address)
        if parsed.hostname != "github.com" or parsed.scheme not in {
            "http",
            "https",
            "ssh",
        }:
            return ""
        path = parsed.path.lstrip("/")
    path = path.removesuffix(".git").strip("/")
    if len(path.split("/")) != 2:
        return ""
    published = subprocess.run(
        ["git", "branch", "-r", "--contains", revision],
        cwd=root,
        capture_output=True,
        text=True,
        check=False,
    )
    if published.returncode or not any(
        line.strip().startswith("origin/") for line in published.stdout.splitlines()
    ):
        return ""
    return f"https://github.com/{path}/tree/{revision}/samples/{sample_id}/"


def run_grader(worker, sample_id, grader, directory, mode, context_level):
    runner_dir = f"{directory}/runner"
    sample_dir = f"{directory}/samples/{sample_id}"
    docker("exec", worker, "mkdir", "-p", runner_dir, sample_dir)
    copy_browser_helpers(worker, runner_dir)
    docker("cp", str(grader), f"{worker}:{sample_dir}/grader.mjs")
    result = None
    try:
        result = docker(
            "exec",
            "--env",
            f"ANTA_GRADER_CONTEXT_LEVEL={context_level}",
            "--env",
            f"ANTA_GRADER_SETUP_MODE={mode}",
            worker,
            "node",
            f"{runner_dir}/browser/grade-sample.mjs",
            f"{sample_dir}/grader.mjs",
            timeout=240 if sample_id.startswith("onboarding-") else 90,
        )
        outcome = json.loads(result.stdout)
        validate_outcome(outcome)
    except (
        subprocess.CalledProcessError,
        subprocess.TimeoutExpired,
        ValueError,
    ) as error:
        process = result if result is not None else error
        details = "\n".join(
            line
            for line in (
                str(error),
                output_text(getattr(process, "stdout", None)),
                output_text(getattr(process, "stderr", None)),
            )
            if line
        )
        raise RuntimeError(f"{sample_id} grader failed: {details}") from error
    return outcome


def check_installed_package(outcome, files, worker, sample_id, directory):
    package_root = (
        "/tmp/anta-install-ci-workspace"
        if sample_id == "onboarding-install-ci"
        else "/workspace"
    )
    package_path = f"{package_root}/node_modules/@antadesign/anta"
    script = f"{directory}/package_artifact.py"
    docker("cp", str(HERE / "package_artifact.py"), f"{worker}:{script}")
    fingerprint = docker(
        "exec", worker, "python", "-I", script, package_path, check=False
    )
    if fingerprint.returncode and (
        fingerprint.returncode != 1 or fingerprint.stdout or fingerprint.stderr
    ):
        raise RuntimeError(f"Package fingerprint failed\n{fingerprint.stderr}")
    recorded_manifest = os.getenv("ANTA_BENCHMARK_MANIFEST")
    manifest = json.loads(recorded_manifest) if recorded_manifest else load_manifest()
    expected = manifest["anta_package_tree_sha256"]
    provenance = fingerprint.returncode == 0 and fingerprint.stdout.strip() == expected

    try:
        app = json.loads(files.get("package.json", "{}"))
        declared = (app.get("dependencies", {}) | app.get("devDependencies", {})).get(
            "@antadesign/anta"
        )
    except (AttributeError, TypeError, ValueError):
        declared = None

    diagnostics = outcome.setdefault("diagnostics", {})
    diagnostics["evaluatedPackageInstalled"] = provenance
    diagnostics["declaredAntaDependency"] = declared
    if not provenance or not declared:
        outcome["use"] = False
        if not provenance:
            outcome["useFailures"].append(
                "The installed Anta package does not match the package under evaluation."
            )
        if not declared:
            outcome["useFailures"].append(
                "package.json does not declare an @antadesign/anta dependency."
            )


def changed_paths(captured, baseline):
    unknown = set(baseline["omitted"]) | set(captured["omitted"])
    changed = sorted(
        name
        for name, contents in captured["files"].items()
        if name not in unknown and baseline["files"].get(name) != contents
    )
    removed = sorted(baseline["files"].keys() - captured["files"].keys() - unknown)
    return changed, removed


def build_app_preview(worker, artifact, origin):
    try:
        result = docker(
            "exec",
            worker,
            "./node_modules/.bin/vite",
            "build",
            "--configLoader",
            "native",
            "--base=./",
            timeout=90,
            check=False,
        )
        if result.returncode:
            return preview_failure({"stdout": result.stdout, "stderr": result.stderr})
        with TemporaryDirectory(dir=artifact) as staging:
            built = Path(staging) / "dist"
            docker("cp", f"{worker}:/workspace/dist", str(built))
            if built.is_symlink() or any(
                path.is_symlink() for path in built.rglob("*")
            ):
                return {"preview_error": "The app preview contains symbolic links."}
            built.rename(artifact / "dist")
    except (subprocess.CalledProcessError, subprocess.TimeoutExpired) as error:
        return preview_failure(
            {
                "traceback": traceback.format_exc(),
                "stdout": output_text(error.stdout),
                "stderr": output_text(error.stderr),
            }
        )
    return {"preview_url": f"{origin}/{worker}/dist/"}


def preview_failure(details):
    return {
        "preview_error": "The interactive preview could not be built.",
        "preview_diagnostics": details,
    }


def output_text(output):
    return output.decode(errors="replace") if isinstance(output, bytes) else output


def verify(
    worker,
    sample_id,
    sample_input=None,
    baseline=None,
    *,
    context_level=0,
    build_preview=True,
):
    """Grade the submitted code and save a local result for review."""
    grader = SAMPLES / sample_id / "grader.mjs"
    if not grader.is_file() or grader.parent.parent != SAMPLES:
        raise ValueError(f"Unknown sample {sample_id}")

    artifact = HERE / ".build" / "artifacts" / worker
    artifact.mkdir(parents=True)
    captured = capture_source(
        worker, include_lockfile=sample_id == "onboarding-install-ci"
    )
    files = captured["files"]
    for name, contents in files.items():
        output = artifact / "submission" / snapshot_path(name)
        output.parent.mkdir(parents=True, exist_ok=True)
        output.write_text(contents, encoding="utf-8")

    directory = worker_temp_dir(worker)
    mode = setup_mode(sample_id)
    outcome = run_grader(worker, sample_id, grader, directory, mode, context_level)
    if sample_id.startswith("onboarding-"):
        check_installed_package(outcome, files, worker, sample_id, directory)
    add_setup_route_check(outcome, files, mode)
    validate_outcome(outcome)
    outcome["failure_explanations"] = list(
        dict.fromkeys(
            message
            for field in ("useFailures", "behaviorFailures", "sourceFailures")
            for message in outcome.get(field, ())
        )
    )

    changed, removed = (
        (None, []) if baseline is None else changed_paths(captured, baseline)
    )
    if changed is not None:
        outcome.update(changed_files=changed, removed_files=removed)
    outcome["artifact"] = str(artifact.relative_to(HERE))
    document_path = grader.with_name("README.md")
    sample_document = document_path.read_text() if document_path.is_file() else ""
    document_base = sample_document_base(sample_id) if sample_document else ""
    origin = os.environ.get("ANTA_PREVIEW_ORIGIN", "http://127.0.0.1:18765").rstrip("/")
    outcome["source_url"] = f"{origin}/{worker}/source/"
    # Static preview hosting can serve Vite output. Next.js requires a server.
    if build_preview and sample_id != "onboarding-settings":
        preview = build_app_preview(worker, artifact, origin)
        if (details := preview.pop("preview_diagnostics", None)) is not None:
            outcome.setdefault("diagnostics", {})["preview"] = details
        outcome.update(preview)
    (artifact / "grade.json").write_text(
        json.dumps(outcome, indent=2) + "\n", encoding="utf-8"
    )
    write_source_view(
        artifact / "source",
        files,
        captured["omitted"],
        sample_document=sample_document,
        agent_prompt=sample_input or "",
        grade=outcome,
        document_base=document_base,
        changed_files=changed,
        removed_files=removed,
    )
    return outcome
