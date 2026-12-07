"""Run and score the first authored benchmark sample."""

from inspect_ai import Task, task
from inspect_ai.dataset import Sample
from inspect_ai.scorer import Score, mean, scorer

from grade_report import explain_grade
from grading import SAMPLES, verify
from sample_prompts import agent_prompt
from workspace import isolated_codex


@scorer(metrics={"use": [mean()], "behavior": [mean()]})
def two_views_score():
    async def score(state, target):
        grade = state.metadata["verification"]
        return Score(
            value={"use": int(grade["use"]), "behavior": grade["behaviorScore"]},
            explanation=explain_grade(
                grade, passed=grade["use"] and grade["behaviorScore"] == 1
            ),
        )

    return score


@task
def two_views(agent_model: str | None = None):
    return Task(
        dataset=[Sample(id="two-views", input=agent_prompt(SAMPLES / "two-views"))],
        solver=isolated_codex(agent_model, verify),
        scorer=two_views_score(),
    )
