"""Read each agent task from the Prompt section of its sample README."""

import re
from pathlib import Path


def agent_prompt(directory: Path) -> str:
    readme = directory / "README.md"
    document = readme.read_text(encoding="utf-8")
    sections = re.split(r"^## Prompt[ \t]*$", document, flags=re.MULTILINE)
    if len(sections) != 2:
        raise ValueError(f"Expected one Prompt section in {readme}")
    prompt = re.split(
        r"^#{1,2}(?:[ \t]|$)", sections[1], maxsplit=1, flags=re.MULTILINE
    )[0].strip()
    if not prompt:
        raise ValueError(f"Empty Prompt section in {readme}")
    return prompt
