"""Extract agent-facing prompts from the private sample descriptions."""

import re
from pathlib import Path

PROMPT_START = re.compile(
    r"<!-- prompt(?:: ((?:0|[1-9][0-9]*)(?:, (?:0|[1-9][0-9]*))*))? -->"
)
PROMPT_END = "<!-- /prompt -->"


def sample_prompts(directory: Path) -> dict[int, str]:
    readme = directory / "README.md"
    section = readme.read_text(encoding="utf-8").partition("\n## Prompt\n")[2]
    prompts = {}
    levels = []
    lines = []
    for line in section.split("\n"):
        start = PROMPT_START.fullmatch(line)
        if start:
            if levels:
                raise ValueError(f"Nested prompt block in {readme}")
            levels = [int(value) for value in (start[1] or "0").split(", ")]
        elif line == PROMPT_END:
            prompt = "\n".join(lines).strip()
            if not levels or not prompt:
                raise ValueError(f"Unexpected prompt end or empty prompt in {readme}")
            for level in levels:
                if level in prompts:
                    raise ValueError(
                        f"Duplicate prompt for context level {level} in {readme}"
                    )
                prompts[level] = prompt
            levels.clear()
            lines.clear()
        elif line == "## Scoring" or (not levels and line.startswith("## ")):
            break
        elif levels:
            lines.append(line)
    if levels or not prompts:
        raise ValueError(f"Missing or unclosed prompt block in {readme}")
    return prompts


def agent_prompt(directory: Path, context_level: int = 0) -> str:
    prompts = sample_prompts(directory)
    if context_level not in prompts:
        raise ValueError(
            f"Missing prompt for {directory.name} at context level {context_level}"
        )
    return prompts[context_level]
