"""Give each Inspect sample a fresh Docker executor."""

import asyncio
import atexit
import json
import os
import re
import subprocess
import tarfile
import traceback
from contextlib import ExitStack, contextmanager
from functools import partial
from importlib.metadata import version
from pathlib import Path
from tempfile import TemporaryFile
from uuid import uuid4

from coloph_agent_inspect.codex import codex_solver
from coloph_agent_runtime import CodexRunOptions
from inspect_ai.log import transcript
from inspect_ai.solver import solver

from app_server import (
    CODEX_DOCKER,
    SHARED_INSTRUCTIONS,
    capture_session,
    start_app_server,
)
from documentation_exposure import documentation_exposure, exposure_summary, targets_for
from grade_report import reader_grade
from package_artifact import (
    COMPANION_MODULES,
    COMPANION_STARTER,
    EXTRACTED_PACKAGE,
    WORKER_TARBALL,
)
from sample_attribution import is_onboarding_sample, setup_mode, uses_companions

HERE = Path(__file__).resolve().parent
BUILD = HERE / ".build"
RUNTIME_MANIFEST = BUILD / "runtime.json"
WORKSPACE = Path("/workspace")
shared_server = None

WORKER_SETUP = "/opt/setup.py"


def configure_anta(worker, mode):
    if mode == "preconfigured":
        docker("exec", worker, "python", WORKER_SETUP, "activate-anta")


def docker(*args, timeout=40, capture=True, check=True):
    try:
        return subprocess.run(
            ["docker", *args],
            timeout=timeout,
            capture_output=capture,
            text=True,
            check=check,
        )
    except subprocess.CalledProcessError as error:
        if error.stderr:
            error.add_note(error.stderr.strip())
        raise


def load_runtime():
    if RUNTIME_MANIFEST.is_file():
        runtime = json.loads(RUNTIME_MANIFEST.read_text())
        if runtime.get("runtime_image") and runtime.get(
            "codex_runtime_version"
        ) == version("coloph-agent-runtime"):
            return runtime
    raise RuntimeError(
        "Run uv run --locked python build_runtime.py to build the matching benchmark image"
    )


def load_manifest():
    prepared = BUILD / "package.json"
    if not prepared.is_file():
        raise RuntimeError(
            "Start an evaluation through run.py to copy the checkout package"
        )
    return {**json.loads(prepared.read_text()), **load_runtime()}


@contextmanager
def sample_workspace(manifest, *, install_network=None, companions=False):
    worker = "anta-worker-" + uuid4().hex
    artifact = BUILD / manifest["anta_artifact"]
    if not (artifact / WORKER_TARBALL).is_file():
        raise RuntimeError(
            "The checkout package is missing. Start a new evaluation through run.py."
        )
    if install_network:
        proxy = "http://127.0.0.1:3128"
        mounts = [
            "--cap-add=CHOWN",
            "--cap-add=DAC_OVERRIDE",
            "--mount",
            f"type=volume,src={install_network},dst=/egress,readonly",
            "--env",
            f"HTTPS_PROXY={proxy}",
            "--env",
            f"https_proxy={proxy}",
            "--env",
            f"HTTP_PROXY={proxy}",
            "--env",
            f"http_proxy={proxy}",
            "--env",
            "NO_PROXY=127.0.0.1,localhost",
            "--env",
            "no_proxy=127.0.0.1,localhost",
            "--env",
            "NPM_CONFIG_REGISTRY=http://127.0.0.1:4873",
            "--env",
            "NPM_CONFIG_AUDIT=false",
        ]
    else:
        starter = COMPANION_STARTER if companions else WORKER_TARBALL.parent
        mounts = [
            "--mount",
            f"type=bind,src={artifact / EXTRACTED_PACKAGE},dst=/workspace/node_modules/@antadesign/anta,readonly",
            "--mount",
            f"type=bind,src={artifact / 'source'},dst=/opt/anta-source,readonly",
            "--mount",
            f"type=bind,src={artifact / starter},dst=/opt/anta-starter,readonly",
        ]
        if companions:
            for name in manifest["anta_companion_modules"]:
                mounts.extend(
                    [
                        "--mount",
                        f"type=bind,src={artifact / COMPANION_MODULES / name},dst=/workspace/node_modules/{name},readonly",
                    ]
                )
    try:
        docker(
            "run",
            "-d",
            "--name",
            worker,
            "--pull=never",
            "--init",
            "--cap-drop=ALL",
            "--security-opt=no-new-privileges",
            "--cpus=2",
            "--memory=2g",
            "--memory-swap=2g",
            "--pids-limit=256",
            "--network=none",
            *mounts,
            manifest["runtime_image"],
            *(["online"] if install_network else []),
        )
        CODEX_DOCKER.wait_for_executor(worker)
        if install_network:
            docker(
                "exec",
                "--user",
                "root",
                worker,
                "python",
                WORKER_SETUP,
                "allow-dependencies",
            )
        else:
            docker("exec", worker, "python", WORKER_SETUP, "declare-package")
            if companions:
                for archive in (artifact / starter).glob(".anta-*.tgz"):
                    docker(
                        "exec",
                        worker,
                        "ln",
                        "-s",
                        f"/opt/anta-starter/{archive.name}",
                        f"/workspace/{archive.name}",
                    )
        yield worker
    finally:
        with report_execution_errors(
            "The benchmark could not remove the sample worker."
        ):
            result = docker("rm", "-fv", worker, check=False)
            if result.returncode and "No such container" not in result.stderr:
                result.check_returncode()


def overlay_workspace(worker, directory, *, app_files=False):
    """Install app source and optional project names as the worker user."""
    source = directory / "src"
    if source.is_symlink():
        raise ValueError("Fixture source must be a directory inside the fixture")
    project_path = directory / "project.json"
    project = None
    if project_path.is_symlink():
        raise ValueError(
            f"Project metadata must be a file inside the starter: {project_path}"
        )
    if project_path.exists():
        project = json.loads(project_path.read_text(encoding="utf-8"))
        name = project.get("name") if isinstance(project, dict) else None
        title = project.get("title") if isinstance(project, dict) else None
        if not isinstance(name, str) or not re.fullmatch(
            r"[a-z0-9]+(?:-[a-z0-9]+)*", name
        ):
            raise ValueError(f"Expected a lowercase package name in {project_path}")
        if not isinstance(title, str) or not title.strip():
            raise ValueError(f"Expected a browser title in {project_path}")
    files = sorted(source.rglob("*"))
    if app_files:
        app = directory / "app"
        if app.is_symlink():
            raise ValueError(f"App source must be inside the starter: {app}")
        if app.is_dir() and (directory / "package.json").is_file():
            docker(
                "exec",
                worker,
                "rm",
                "-rf",
                "src",
                "tsconfig.json",
                "index.html",
                "vite.config.mjs",
            )
        files += sorted(app.rglob("*"))
        files += [
            directory / name
            for name in (
                "index.html",
                "package.json",
                "package-lock.json",
                "tsconfig.json",
                "vite.config.mjs",
            )
            if (directory / name).exists()
        ]
    if not files and project is None:
        return
    with TemporaryFile() as stream:
        with tarfile.open(fileobj=stream, mode="w") as archive:
            for path in files:
                relative = path.relative_to(directory)
                if path.is_symlink() or any(
                    part.startswith(".") or part == "node_modules"
                    for part in relative.parts
                ):
                    raise ValueError(f"Unexpected file in sample source: {relative}")
                if path.is_file():
                    if path.suffix not in {
                        ".ts",
                        ".tsx",
                        ".js",
                        ".jsx",
                        ".css",
                    } and not (
                        app_files
                        and relative.parent == Path(".")
                        and path.suffix in {".html", ".json", ".mjs"}
                    ):
                        raise ValueError(
                            f"Unexpected file in sample source: {relative}"
                        )
                    archive.add(path, arcname=str(relative), recursive=False)
        stream.seek(0)
        subprocess.run(
            [
                "docker",
                "exec",
                "-i",
                worker,
                "tar",
                "--no-same-owner",
                "-xf",
                "-",
                "-C",
                str(WORKSPACE),
            ],
            stdin=stream,
            timeout=30,
            check=True,
        )
    if project is not None:
        docker("exec", worker, "python", WORKER_SETUP, "rename-project", name, title)


@solver
def isolated_codex(
    agent_model,
    verify,
    *,
    effort=None,
    starters=None,
):
    async def solve(state, generate):
        global shared_server
        controller = os.getenv("ANTA_CONTROLLER")
        if not controller:
            raise RuntimeError("Run Inspect through uv run python run.py eval")
        onboarding = is_onboarding_sample(state.sample_id)
        network = os.getenv("ANTA_INSTALL_NETWORK") if onboarding else None
        if onboarding and not network:
            raise RuntimeError("Start the onboarding cohort through run.py")
        mode = setup_mode(state.sample_id)
        with ExitStack() as cleanup:
            with report_execution_errors("The benchmark could not prepare the sample."):
                manifest = json.loads(os.environ["ANTA_BENCHMARK_MANIFEST"])
                if shared_server is None:
                    shared_server = start_app_server(controller)
                    atexit.register(shared_server.close)
                worker = cleanup.enter_context(
                    sample_workspace(
                        manifest,
                        install_network=network,
                        companions=uses_companions(state.sample_id),
                    )
                )
                if (
                    starters is not None
                    and (starter := starters.get(state.sample_id)) is not None
                ):
                    await asyncio.to_thread(
                        overlay_workspace, worker, starter, app_files=onboarding
                    )
                    if onboarding and (starter / "package.json").is_file():
                        await asyncio.to_thread(
                            docker,
                            "exec",
                            worker,
                            "npm",
                            "ci",
                            "--no-audit",
                            "--no-fund",
                            timeout=180,
                        )
                await asyncio.to_thread(configure_anta, worker, mode)
                from grading import capture_source

                baseline = await asyncio.to_thread(
                    capture_source,
                    worker,
                    include_lockfile=state.sample_id == "onboarding-install-ci",
                )
                state.metadata.update(manifest)
                state.metadata.update(json.loads(os.environ["ANTA_BENCHMARK_RUNNER"]))
                state.metadata.update(
                    inference="chatgpt",
                    worker=worker,
                    controller=controller,
                    developer_instructions=SHARED_INSTRUCTIONS,
                    package_setup="registry" if onboarding else "preinstalled",
                    anta_setup=mode,
                )
            async with CODEX_DOCKER.executor_connection(controller, worker) as url:
                client = shared_server.client(
                    worker, url, developer_instructions=SHARED_INSTRUCTIONS
                )
                run = codex_solver(
                    cwd=WORKSPACE,
                    records=HERE / "agent-runs",
                    client=client,
                    session_capture=partial(capture_session, controller, shared_server),
                    options=CodexRunOptions(
                        model=agent_model,
                        effort=effort,
                        timeout_seconds=300 if onboarding else 180,
                        sandbox="danger-full-access",
                        ephemeral=False,
                        capture_events=False,
                    ),
                )
                state = await run(state, generate)
            with report_execution_errors("The benchmark grader could not finish."):
                trace = transcript()
                exposure = documentation_exposure(
                    BUILD / manifest["anta_artifact"] / "package",
                    manifest.get("anta_package_tree_sha256"),
                    trace.events,
                    targets_for(state.sample_id),
                )
                state.metadata["documentation_exposure"] = exposure
                trace.info(
                    exposure_summary(exposure), source="Anta documentation exposure"
                )
                grade = await asyncio.to_thread(
                    verify,
                    worker,
                    state.sample_id,
                    state.input if isinstance(state.input, str) else None,
                    baseline,
                    context_level=state.metadata.get("context_level", 0),
                )
                if grade.get("diagnostics") and not grade.get("artifact"):
                    artifact = BUILD / "artifacts" / worker
                    artifact.mkdir(parents=True, exist_ok=True)
                    (artifact / "grade.json").write_text(
                        json.dumps(grade, indent=2) + "\n", encoding="utf-8"
                    )
                    grade["artifact"] = str(artifact.relative_to(HERE))
                state.metadata["verification"] = reader_grade(grade)
        return state

    return solve


class BenchmarkExecutionError(RuntimeError):
    """Report a sample execution error with a local diagnostic reference."""

    def __init__(self, message):
        super().__init__(message)
        self.message = message


@contextmanager
def report_execution_errors(message):
    try:
        yield
    except BenchmarkExecutionError:
        raise
    except Exception as error:
        key = uuid4().hex
        directory = BUILD / "errors"
        try:
            directory.mkdir(parents=True, exist_ok=True)
            (directory / f"{key}.log").write_text(
                "".join(traceback.format_exception(error)), encoding="utf-8"
            )
        except OSError:
            raise BenchmarkExecutionError(message) from None
        raise BenchmarkExecutionError(f"{message} Diagnostic ID {key}.") from None
