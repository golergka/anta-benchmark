"""Build the shared benchmark runtime image."""

import json
import shutil
import tomllib
from importlib.metadata import version
from pathlib import Path
from tempfile import TemporaryDirectory

from workspace import BUILD, HERE, RUNTIME_MANIFEST, docker


def write_runtime_requirement(context: Path, runtime_version: str) -> None:
    """Pin the image to the same Runtime wheel and digest as the host lock."""
    with (HERE / "uv.lock").open("rb") as stream:
        packages = tomllib.load(stream)["package"]
    (runtime,) = (
        package
        for package in packages
        if package["name"] == "coloph-agent-runtime"
        and package["version"] == runtime_version
    )
    (wheel,) = (
        wheel
        for wheel in runtime["wheels"]
        if wheel["url"].endswith("-py3-none-any.whl")
    )
    (context / "coloph-runtime.txt").write_text(
        f"coloph-agent-runtime @ {wheel['url']} --hash={wheel['hash']}\n",
        encoding="utf-8",
    )


def build_runtime():
    runtime_version = version("coloph-agent-runtime")
    BUILD.mkdir(exist_ok=True)
    with TemporaryDirectory(prefix="anta-runtime-", dir=BUILD) as temporary:
        context = Path(temporary)
        shutil.copytree(
            HERE / "starter",
            context / "starter",
            ignore=shutil.ignore_patterns("node_modules", "dist"),
        )
        shutil.copytree(
            HERE / "container",
            context / "container",
            ignore=shutil.ignore_patterns("__pycache__"),
        )
        (context / "worker").mkdir()
        shutil.copy2(HERE / "worker" / "setup.py", context / "worker")
        for file in ("Dockerfile", "package_artifact.py"):
            shutil.copy2(HERE / file, context)
        write_runtime_requirement(context, runtime_version)
        image_id = context / "runtime.iid"
        docker(
            "build",
            "--load",
            "--tag",
            "anta-benchmark-runtime:local",
            "--iidfile",
            str(image_id),
            temporary,
            timeout=None,
            capture=False,
        )
        pending = context / "runtime.json"
        pending.write_text(
            json.dumps(
                {
                    "runtime_image": image_id.read_text().strip(),
                    "codex_runtime_version": runtime_version,
                },
                indent=2,
            )
            + "\n"
        )
        pending.replace(RUNTIME_MANIFEST)


if __name__ == "__main__":
    build_runtime()
