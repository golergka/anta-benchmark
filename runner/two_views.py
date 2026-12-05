"""Run and score the first authored benchmark sample."""

from inspect_ai import Task, task
from inspect_ai.dataset import Sample
from inspect_ai.scorer import Score, mean, scorer

from grading import SAMPLES, verify
from sample_prompts import agent_prompt
from workspace import isolated_codex


@scorer(metrics={"use": [mean()], "behavior": [mean()]})
def two_views_score():
    async def score(state, target):
        grade = state.metadata["verification"]
        display = list(grade.get("failure_explanations", []))
        if grade["use"] and grade["behaviorScore"] == 1:
            display.append("All applicable checks passed.")
        if grade.get("preview_url"):
            display.append(f"[Open interactive app]({grade['preview_url']})")
        if grade.get("source_url"):
            display.append(f"[Browse submitted source]({grade['source_url']})")
        return Score(
            value={"use": int(grade["use"]), "behavior": grade["behaviorScore"]},
            explanation="\n\n".join(display),
        )

    return score


@task
def two_views(agent_model: str | None = None):
    return Task(
        dataset=[Sample(id="two-views", input=agent_prompt(SAMPLES / "two-views"))],
        solver=isolated_codex(agent_model, verify),
        scorer=two_views_score(),
    )
