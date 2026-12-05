"""Use the repository's Node release for host-side benchmark commands."""

import subprocess
from functools import cache
from pathlib import Path

ANTA_ROOT = Path(__file__).resolve().parents[1] / "anta"


def pinned_pnpm():
    pin = ANTA_ROOT / ".node-version"
    if not pin.is_file():
        raise RuntimeError("Initialize the Anta submodule with git submodule update --init anta.")
    version = pin.read_text().strip()
    # pnpm accepts release/X.Y.Z and fetches that distribution even when
    # its own Node process already has the same version.
    return ["pnpm", f"--config.use-node-version=release/{version}"]


@cache
def pinned_node():
    return Path(subprocess.check_output(
        [*pinned_pnpm(), "--silent", "node", "-p", "process.execPath"],
        cwd=ANTA_ROOT,
        text=True,
    ).strip())


def bundled_npm():
    node = pinned_node()
    npm = node.parent.parent / "lib" / "node_modules" / "npm" / "bin" / "npm-cli.js"
    if not npm.is_file():
        raise RuntimeError(f"The pnpm-managed Node release has no bundled npm at {npm}.")
    return [node, npm]
