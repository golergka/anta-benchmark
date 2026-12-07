"""Publish Anta evaluation logs and their artifacts through Coloph Inspect."""

from pathlib import Path

from coloph_agent_inspect.publishing import (
    PublicationArtifacts,
    publish_static_space,
    refresh_static_space,
    stage_codex_session,
    static_space_origin,
)
from huggingface_hub import HfApi
from inspect_ai.log import EvalLog

from .artifacts import stage_app_artifacts
from .viewer import prepare_viewer

RUNNER = Path(__file__).resolve().parents[1]


def publish(
    log: Path, api: HfApi, space_id: str, *, include_sessions: bool = True
) -> str:
    """Publish the log with its Anta previews, source, and selected sessions."""
    artifact_root = RUNNER / ".build" / "artifacts"
    records = RUNNER / "agent-runs"

    def stage(record: EvalLog, artifacts: PublicationArtifacts) -> None:
        for sample in record.samples or []:
            if include_sessions:
                stage_codex_session(sample, records, artifacts)
            stage_app_artifacts(sample, artifact_root, artifacts)

    # Keep the log and its artifacts together if the destination is full.
    # Never bypass a quota with a log-only upload or a remote index patch.
    return publish_static_space(
        log,
        api,
        space_id,
        storage_repo=f"{space_id}-artifacts",
        stage=stage,
        customize_viewer=prepare_viewer,
        variant=None if include_sessions else "exclude-codex-sessions",
    )


def refresh_index(api: HfApi, space_id: str) -> str:
    """Refresh the Space index with Anta metrics and return its URL."""
    origin = static_space_origin(api, space_id)
    refresh_static_space(
        api,
        space_id,
        storage_repo=f"{space_id}-artifacts",
        customize_viewer=prepare_viewer,
    )
    return f"{origin}/index.html"
