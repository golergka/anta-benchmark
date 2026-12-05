"""Prepare the app and dependency state inside a benchmark worker."""

import argparse
import json
import re
import shutil
import subprocess
from html import escape
from pathlib import Path


def declare_package(workspace: Path, starter: Path):
    for filename in ("package.json", "package-lock.json"):
        shutil.copyfile(starter / filename, workspace / filename)
    (workspace / ".anta.tgz").symlink_to(starter / ".anta.tgz")


def allow_dependencies(workspace: Path):
    modules = workspace / "node_modules"
    (modules / "@antadesign" / "anta").rmdir()
    Path("/opt/anta-source").rmdir()
    subprocess.run(["chmod", "-R", "u+w", modules], check=True)
    subprocess.run(["chown", "-R", "agent:agent", modules], check=True)


def rename_project(workspace: Path, name: str, title: str):
    for filename in ("package.json", "package-lock.json"):
        path = workspace / filename
        manifest = json.loads(path.read_text(encoding="utf-8"))
        manifest["name"] = name
        if filename == "package-lock.json":
            manifest["packages"][""]["name"] = name
        path.write_text(
            json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8"
        )

    index = workspace / "index.html"
    page, replacements = re.subn(
        r"<title>[^<]*</title>",
        lambda _: f"<title>{escape(title)}</title>",
        index.read_text(encoding="utf-8"),
        count=1,
    )
    if not replacements:
        raise ValueError("The starter index.html has no title")
    index.write_text(page, encoding="utf-8")


def activate_anta(workspace: Path):
    entry = workspace / "src/main.tsx"
    source = entry.read_text(encoding="utf-8")
    entry.write_text(
        "import '@antadesign/anta/bundle.css'\nimport '@antadesign/anta/bundle'\n\n"
        + source,
        encoding="utf-8",
    )


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="action", required=True)
    for name in ("activate-anta", "declare-package", "allow-dependencies"):
        commands.add_parser(name)
    rename = commands.add_parser("rename-project")
    rename.add_argument("name")
    rename.add_argument("title")
    args = parser.parse_args()
    workspace = Path.cwd()
    if args.action == "activate-anta":
        activate_anta(workspace)
    elif args.action == "declare-package":
        declare_package(workspace, Path("/opt/anta-starter"))
    elif args.action == "allow-dependencies":
        allow_dependencies(workspace)
    else:
        rename_project(workspace, args.name, args.title)


if __name__ == "__main__":
    main()
