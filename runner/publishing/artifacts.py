"""Attach Anta app previews and source browsers to a public evaluation log."""

from pathlib import Path

from coloph_agent_inspect.publishing import PublicationArtifacts, replace_score_link
from inspect_ai.log import EvalSample


def stage_app_artifacts(
    sample: EvalSample, artifact_root: Path, staging: PublicationArtifacts
) -> None:
    verification = sample.metadata.get("verification", {})
    artifact = verification.get("artifact")
    if not artifact or not (
        verification.get("preview_url") or verification.get("source_url")
    ):
        return

    artifact_path = artifact_root.parent.parent / artifact
    artifact_dir = artifact_path.resolve()
    if artifact_path.is_symlink() or artifact_dir.parent != artifact_root.resolve():
        raise ValueError(f"Invalid artifact for {sample.id}: {artifact}")

    for key, directory, destination in (
        ("preview_url", "dist", "apps"),
        ("source_url", "source", "sources"),
    ):
        before = verification.get(key)
        if not before:
            continue
        source = artifact_dir / directory
        if not (source / "index.html").is_file():
            raise ValueError(f"Missing {directory} for {sample.id}: {artifact}")
        url = staging.add(source, f"{destination}/{artifact_dir.name}") + "/index.html"
        verification[key] = url
        replace_score_link(sample, before, url)
