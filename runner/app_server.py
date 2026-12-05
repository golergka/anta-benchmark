"""Launch the benchmark's trusted Codex controller."""

import json
from pathlib import Path
from tempfile import TemporaryDirectory

from coloph_agent_runtime.codex_docker import DockerCodexRuntime

SHARED_INSTRUCTIONS = "Use anta.design."
CODEX_DOCKER = DockerCodexRuntime()
ACCOUNT_LOCK = ("flock", "-n", "/home/agent/.codex/benchmark.lock")


def start_app_server(controller):
    return CODEX_DOCKER.app_server(
        controller,
        command_prefix=ACCOUNT_LOCK,
        codex_args=(
            "-c",
            'web_search="disabled"',
            "--disable",
            "plugins",
            "--disable",
            "multi_agent",
        ),
    )


def capture_session(controller, server, session_id, destination):
    """Publish the local trial file only after checking benchmark isolation."""
    with TemporaryDirectory(dir=destination.parent) as temporary:
        captured = Path(temporary) / destination.name
        CODEX_DOCKER.capture_session(controller, server, session_id, captured)
        with captured.open(encoding="utf-8") as records:
            for line in records:
                _check_developer_instructions(json.loads(line))
        captured.replace(destination)


def _check_developer_instructions(record):
    payload = record.get("payload", {})
    if record.get("type") != "response_item" or payload.get("role") != "developer":
        return
    for item in payload.get("content", []):
        text = item.get("text", "")
        if "(orchestrator resource:" in text:
            raise RuntimeError(
                "Codex exposed orchestrator skills to a benchmark sample"
            )
        if "<apps_instructions>" in text:
            raise RuntimeError("Codex exposed app instructions to a benchmark sample")
