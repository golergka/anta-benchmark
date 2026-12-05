"""Publish a completed evaluation or refresh the public Inspect index."""

import argparse
import os
from pathlib import Path

from dotenv import load_dotenv
from huggingface_hub import HfApi, get_token

from publishing import publish, refresh_index


def main() -> None:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument(
        "log", type=Path, nargs="?", help="Path to one finished Inspect log."
    )
    parser.add_argument(
        "--refresh-index",
        action="store_true",
        help="Rebuild the index of published runs.",
    )
    parser.add_argument(
        "--include-sessions",
        dest="include_sessions",
        action="store_true",
        default=True,
        help="Publish original Codex sessions with the run (default).",
    )
    parser.add_argument(
        "--exclude-sessions",
        dest="include_sessions",
        action="store_false",
        help="Do not publish original Codex sessions.",
    )
    args = parser.parse_args()

    load_dotenv(Path(__file__).with_name(".env"))
    space_id = os.getenv("ANTA_HF_SPACE")
    if not space_id:
        parser.error("Set ANTA_HF_SPACE to the Space ID (owner/name).")
    token = get_token()
    if not token:
        parser.error("Set HF_TOKEN in the runner .env or sign in with hf auth login.")
    api = HfApi(token=token)
    if args.refresh_index:
        if args.log:
            parser.error("Use --refresh-index on its own.")
        print(refresh_index(api, space_id))
        return
    if (
        not args.log
        or not args.log.is_file()
        or args.log.suffix not in {".eval", ".json"}
    ):
        parser.error("Supply one Inspect .eval or .json file.")

    print(
        publish(
            args.log,
            api,
            space_id,
            include_sessions=args.include_sessions,
        )
    )


if __name__ == "__main__":
    main()
