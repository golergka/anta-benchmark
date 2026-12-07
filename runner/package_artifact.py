"""Describe the prepared Anta package shared by workers and the npm registry."""

import hashlib
import sys
from pathlib import Path

ANTA_ROOT = Path(__file__).resolve().parents[1] / "anta"
ANTA_PACKAGE = "@antadesign/anta"
WORKER_TARBALL = Path("starter") / ".anta.tgz"
EXTRACTED_PACKAGE = Path("package")
COMPANION_STARTER = Path("companion-starter")
COMPANION_MODULES = Path("companion-modules")


def package_fingerprint(package: Path) -> str:
    """Hash the installed file tree, excluding nested dependencies."""
    if not (package / "package.json").is_file():
        raise FileNotFoundError(package / "package.json")

    digest = hashlib.sha256()
    for path in sorted(package.rglob("*")):
        relative = path.relative_to(package)
        if "node_modules" not in relative.parts and path.is_file():
            digest.update(relative.as_posix().encode() + b"\0")
            with path.open("rb") as stream:
                digest.update(hashlib.file_digest(stream, "sha256").digest())
    return digest.hexdigest()


if __name__ == "__main__":
    try:
        print(package_fingerprint(Path(sys.argv[1])))
    except FileNotFoundError:
        sys.exit(1)
