"""Copy the Anta submodule package and source for offline workers."""

import hashlib
import json
import shutil
import subprocess
import sys
import tarfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
from tempfile import TemporaryDirectory

from package_artifact import (
    ANTA_ROOT,
    COMPANION_MODULES,
    COMPANION_STARTER,
    EXTRACTED_PACKAGE,
    WORKER_TARBALL,
    package_fingerprint,
)
from sample_attribution import SAMPLE_ATTRIBUTION, uses_companions

HERE = Path(__file__).resolve().parent
BUILD = HERE / ".build"
COMPANIONS = ("plot", "virtual-scroll", "stickers")


def check_package(archive):
    published_paths = {
        "dist",
        "docs",
        "package.json",
        "readme.md",
        "license.md",
        "notices.md",
        "theme-antithesis-license.md",
    }
    for member in archive.getmembers():
        parts = Path(member.name).parts
        if (
            len(parts) < 2
            or parts[0] != "package"
            or parts[1].lower() not in published_paths
            or any(
                part.lower() in {"benchmark", "benchmarks", ".git", ".."}
                for part in parts
            )
            or not (member.isfile() or member.isdir())
        ):
            raise ValueError(f"Unexpected file in the Anta package: {member.name}")


def check_node_version():
    expected = (ANTA_ROOT / ".node-version").read_text().strip()
    active = subprocess.check_output(["node", "--version"], text=True).strip()
    if active != f"v{expected}":
        raise RuntimeError(
            f"Expected Node {expected}, found {active}. Run nvm use from the checkout."
        )


def build_package(source_root):
    def build(target):
        subprocess.run(
            ["pnpm", "run", target], cwd=source_root, stdout=sys.stderr, check=True
        )

    # Types write .d.ts files. The JS and CSS builds can replace bundle files.
    with ThreadPoolExecutor(max_workers=1) as executor:
        types = executor.submit(build, "build:types")
        for target in ("build:js", "build:css", "build:bundle"):
            build(target)
        types.result()


def companion_modules(base, external, extended):
    """Verify the frozen external graph before installing the worker overlay."""
    local = {f"node_modules/@antadesign/{name}" for name in COMPANIONS}
    if set(base) & set(external):
        raise RuntimeError("Companion dependency lock overlaps the base runtime lock")
    expected = set(base) | set(external) | local
    if expected != set(extended):
        changed = sorted(expected ^ set(extended))
        raise RuntimeError(
            f"Update the companion dependency lock for changed paths: {changed}"
        )
    for path, package in (base | external).items():
        if path and any(
            package.get(key) != extended[path].get(key)
            for key in ("version", "resolved", "integrity")
        ):
            raise RuntimeError(f"Companion install changed a locked dependency: {path}")
    additions = local | set(external)
    for path in additions:
        parent, separator, _ = path.rpartition("/node_modules/")
        if separator and parent not in additions:
            raise RuntimeError(
                f"Companion install needs a nested dependency under a base module: {path}"
            )
    return sorted(
        path.removeprefix("node_modules/")
        for path in additions
        if "/node_modules/" not in path
    )


def pack_companions(source_root, snapshot):
    starter = snapshot / COMPANION_STARTER
    shutil.copytree(snapshot / WORKER_TARBALL.parent, starter)
    archives = []
    for name in COMPANIONS:
        package = source_root / name
        dist = package / "dist"
        if dist.exists():
            shutil.rmtree(dist)
        subprocess.run(["pnpm", "run", "build"], cwd=package, check=True)
        packed = subprocess.check_output(
            [
                "npm",
                "pack",
                "--ignore-scripts",
                "--json",
                "--pack-destination",
                str(starter),
            ],
            cwd=package,
            text=True,
        )
        archive = f".anta-{name}.tgz"
        (starter / json.loads(packed)[0]["filename"]).rename(starter / archive)
        archives.append(f"./{archive}")

    return install_companions(snapshot, starter, archives)


def install_companions(snapshot, starter, archives):
    lock = starter / "package-lock.json"
    lock_data = json.loads(lock.read_text())
    base = lock_data["packages"].copy()
    external = json.loads((HERE / "companion-dependencies.lock.json").read_text())
    lock_data["packages"].update(external)
    lock.write_text(json.dumps(lock_data))
    subprocess.run(
        [
            "npm",
            "install",
            "--package-lock-only",
            "--save-prod",
            "--ignore-scripts",
            "--prefer-offline",
            "--no-audit",
            "--no-fund",
            *archives,
        ],
        cwd=starter,
        check=True,
    )
    extended = json.loads(lock.read_text())["packages"]
    modules = companion_modules(base, external, extended)
    subprocess.run(
        [
            "npm",
            "ci",
            "--omit=dev",
            "--ignore-scripts",
            "--prefer-offline",
            "--no-audit",
            "--no-fund",
        ],
        cwd=starter,
        check=True,
    )
    installed = starter / "node_modules"
    for name in modules:
        dest = snapshot / COMPANION_MODULES / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        (installed / name).rename(dest)
    shutil.rmtree(installed)
    return modules


def copy_checkout_package():
    source_root = ANTA_ROOT
    check_node_version()
    commit = subprocess.check_output(
        ["git", "rev-parse", "HEAD"], cwd=source_root, text=True
    ).strip()
    dirty = bool(
        subprocess.check_output(["git", "status", "--porcelain"], cwd=source_root)
    )
    # The package's tracked docs belong to the checkout. Build only the dist
    # files, from an empty output directory, so the copy uses those exact docs.
    dist = source_root / "dist"
    if dist.exists():
        shutil.rmtree(dist)
    build_package(source_root)
    BUILD.mkdir(exist_ok=True)
    with TemporaryDirectory(prefix="anta-preparation-", dir=BUILD) as temporary:
        staging = Path(temporary)
        packed = subprocess.check_output(
            [
                "npm",
                "pack",
                "--ignore-scripts",
                "--json",
                "--pack-destination",
                temporary,
            ],
            cwd=source_root,
            text=True,
        )
        tarball = staging / json.loads(packed)[0]["filename"]
        with tarball.open("rb") as stream:
            package_digest = hashlib.file_digest(stream, "sha256").hexdigest()
        snapshot = staging / "snapshot"
        snapshot.mkdir()
        with tarfile.open(tarball) as archive:
            check_package(archive)
            archive.extractall(snapshot, filter="data")
        package = json.loads(
            (snapshot / EXTRACTED_PACKAGE / "package.json").read_text()
        )
        template = HERE / "starter"
        runtime = json.loads((template / "package.json").read_text())
        missing = {
            name: version
            for name, version in package.get("dependencies", {}).items()
            if runtime["dependencies"].get(name) != version
        }
        if missing:
            raise RuntimeError(
                f"Update the runtime dependency pins and lockfile for {missing}"
            )

        source = snapshot / "source"
        shutil.copytree(source_root / "src", source, symlinks=True)
        for path in source.rglob("*"):
            if path.is_symlink() or path.name.lower() in {
                "benchmark",
                "benchmarks",
                ".git",
            }:
                raise ValueError(
                    f"Unexpected path in the Anta source snapshot: {path.relative_to(source)}"
                )
        package_archive = snapshot / WORKER_TARBALL
        starter = package_archive.parent
        starter.mkdir()
        tarball.rename(package_archive)
        manifests = [starter / name for name in ("package.json", "package-lock.json")]
        for path in manifests:
            shutil.copyfile(template / path.name, path)
        subprocess.run(
            [
                "npm",
                "install",
                "--save-prod",
                "--package-lock-only",
                "--prefer-offline",
                "--ignore-scripts",
                "--no-audit",
                "--no-fund",
                "./.anta.tgz",
            ],
            cwd=starter,
            check=True,
        )
        digest = hashlib.sha256(package_digest.encode())
        companion_modules = []
        companions = []
        if any(uses_companions(sample_id) for sample_id in SAMPLE_ATTRIBUTION):
            companion_modules = pack_companions(source_root, snapshot)
            companions = sorted((snapshot / COMPANION_STARTER).iterdir())
        for path in [*manifests, *companions, *sorted(source.rglob("*"))]:
            if path.is_file():
                digest.update(path.relative_to(snapshot).as_posix().encode() + b"\0")
                with path.open("rb") as stream:
                    digest.update(hashlib.file_digest(stream, "sha256").digest())
        artifact = BUILD / "packages" / digest.hexdigest()
        artifact.parent.mkdir(exist_ok=True)
        try:
            snapshot.rename(artifact)
        except OSError:
            if not artifact.is_dir():
                raise

        manifest = {
            "anta_artifact": str(artifact.relative_to(BUILD)),
            "anta_commit": commit,
            "dirty_checkout": dirty,
            "anta_tarball_sha256": package_digest,
            "anta_version": package["version"],
            "anta_package_tree_sha256": package_fingerprint(
                artifact / EXTRACTED_PACKAGE
            ),
        }
        if companion_modules:
            manifest["anta_companion_modules"] = companion_modules
        pending = staging / "package.json"
        pending.write_text(json.dumps(manifest, indent=2) + "\n")
        pending.replace(BUILD / "package.json")


if __name__ == "__main__":
    copy_checkout_package()
