"""Capture readable submission files inside the sample worker."""

import argparse
import json
import os
import stat
from pathlib import Path

SOURCE_EXTENSIONS = {
    ".ts",
    ".tsx",
    ".mts",
    ".cts",
    ".js",
    ".jsx",
    ".mjs",
    ".cjs",
    ".css",
    ".html",
    ".json",
    ".svg",
    ".md",
}
EXCLUDED_DIRECTORIES = {"node_modules", "dist", ".git", ".vite", ".next"}
LOCKFILES = {"package-lock.json", "pnpm-lock.yaml"}
MAX_FILE_BYTES = 1024 * 1024


def capture(root: Path, *, include_lockfile: bool = False) -> dict:
    """Return source and omitted paths without following directory or file links."""
    files = {}
    omitted = []
    for base, directories, names, directory in os.fwalk(root, follow_symlinks=False):
        directories[:] = sorted(set(directories) - EXCLUDED_DIRECTORIES)
        for name in sorted(names):
            path = Path(base, name).relative_to(root)
            if path.suffix.lower() not in SOURCE_EXTENSIONS:
                continue
            if name in LOCKFILES and not include_lockfile:
                continue
            relative = path.as_posix()
            try:
                fd = os.open(
                    name, os.O_RDONLY | os.O_NOFOLLOW | os.O_NONBLOCK, dir_fd=directory
                )
                with os.fdopen(fd, "rb") as stream:
                    metadata = os.fstat(stream.fileno())
                    if (
                        not stat.S_ISREG(metadata.st_mode)
                        or metadata.st_size > MAX_FILE_BYTES
                    ):
                        omitted.append(relative)
                        continue
                    data = stream.read(MAX_FILE_BYTES + 1)
                if len(data) > MAX_FILE_BYTES:
                    omitted.append(relative)
                    continue
                files[relative] = data.decode("utf-8")
            except (OSError, UnicodeError):
                omitted.append(relative)
    return {"files": files, "omitted": omitted}


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--include-lockfile", action="store_true")
    args = parser.parse_args()
    print(
        json.dumps(capture(Path("/workspace"), include_lockfile=args.include_lockfile))
    )


if __name__ == "__main__":
    main()
