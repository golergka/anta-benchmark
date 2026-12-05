"""Start the sample executor or the trusted controller's egress relay."""

import argparse
import os
import subprocess
from threading import Thread

from coloph_agent_runtime.codex_docker import DockerCodexRuntime
from coloph_agent_runtime.socket_relay import loopback_to_unix


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "role", nargs="?", default="worker", choices=("worker", "online", "proxy")
    )
    role = parser.parse_args().role
    executor = DockerCodexRuntime().executor_command()
    if role == "worker":
        os.execvp(executor[0], executor)
    if role == "online":
        with (
            loopback_to_unix(3128, "/egress/web.sock") as web,
            loopback_to_unix(4873, "/egress/registry.sock") as registry,
        ):
            Thread(target=web.serve_forever, daemon=True).start()
            Thread(target=registry.serve_forever, daemon=True).start()
            raise SystemExit(subprocess.run(executor, check=False).returncode)
    with loopback_to_unix(3128, "/egress/proxy.sock") as proxy:
        proxy.serve_forever()


if __name__ == "__main__":
    main()
