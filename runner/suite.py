"""Run the authored Anta benchmark samples in Inspect."""

from inspect_ai import Task, task
from inspect_ai.dataset import Sample
from inspect_ai.scorer import CORRECT, INCORRECT, Score, Scorer, accuracy, mean, scorer
from inspect_ai.viewer import TaskSamplesColumn, TaskSamplesView, ViewerConfig

from grading import SAMPLES, verify
from sample_attribution import SAMPLE_ATTRIBUTION, is_onboarding_sample, setup_mode
from sample_prompts import agent_prompt
from workspace import isolated_codex

COHORTS = {
    "reproductions": (
        "card-regions",
        "card-action",
        "closable-tabs",
        "folder-disclosure",
        "service-filter-tabs",
        "responsive-card",
        "reviewable-banner",
        "responsive-panel",
        "menu-registration",
        "disclosure-registration",
        "dialog-registration",
        "controlled-dialog-request",
        "panel-preserves-note",
        "select-default-formdata",
        "autofocus-rerender",
        "feed-metadata-tone",
        "controlled-report-tabs",
        "scrolling-card-action",
        "menu-outside-dismiss",
        "menu-trigger-replace",
        "expander-route-state",
        "tabs-filter-route",
        "tabs-home-end",
        "theme-warning-banner",
        "copy-current-summary",
        "tabs-panels",
        "queued-notifications",
        "dialog-tooltip-escape",
        "tabs-panel-link-focus",
        "record-undo-notice",
        "narrow-long-action",
    ),
    "controls": (
        "dismissible-notice",
        "initials-avatar",
        "input-and-select",
        "success-tag",
        "card-footer-toggle",
        "slider-registration",
        "menu-disabled-skip",
        "dialog-refocus-draft",
    ),
}


@scorer(
    metrics={
        "behavior": [mean()],
        "result": [accuracy()],
        "use": [mean()],
        "source": [mean()],
    }
)
def benchmark_result() -> Scorer:
    async def score(state, target) -> Score:
        grade = state.metadata["verification"]
        failures = []
        if grade["behaviorScore"] != 1:
            failures.append("behavior")
        if grade["use"] is not True:
            failures.append("Anta use")
        source = grade.get("sourceScore")
        if source is not None and source != 1:
            failures.append("source")
        details = grade.get("failure_explanations", [])
        display = list(details)
        if not failures:
            display.append("All applicable checks passed.")
        if grade.get("preview_url"):
            display.append(f"[Open interactive app]({grade['preview_url']})")
        elif grade.get("preview_error"):
            display.append(grade["preview_error"])
        if grade.get("source_url"):
            display.append(f"[Browse submitted source]({grade['source_url']})")
        explanation = "\n\n".join(display)
        return Score(
            value={
                "behavior": grade["behaviorScore"],
                "result": INCORRECT if failures else CORRECT,
                "use": int(grade["use"] is True),
                "source": float("nan") if source is None else source,
            },
            answer=", ".join(failures) if failures else "All checks passed",
            explanation=explanation,
        )

    return score


def sample_ids_for_cohort(cohort: str | None):
    sample_ids = sorted(SAMPLE_ATTRIBUTION)
    if cohort in COHORTS:
        return COHORTS[cohort]
    if cohort == "full":
        return sample_ids
    if cohort == "onboarding":
        return [
            sample_id for sample_id in sample_ids if is_onboarding_sample(sample_id)
        ]
    regular = [
        sample_id for sample_id in sample_ids if not is_onboarding_sample(sample_id)
    ]
    if cohort == "baseline":
        return regular
    if cohort == "starter-apps":
        return [
            sample_id
            for sample_id in regular
            if (SAMPLES / sample_id / "starter").is_dir()
        ]
    if cohort is None:
        return [
            sample_id
            for sample_id in regular
            if not (SAMPLES / sample_id / "starter").is_dir()
        ]
    raise ValueError(
        f"Unknown cohort {cohort!r}. Choose from {', '.join(COHORTS)}, starter-apps, baseline, onboarding, full."
    )


@task
def anta_benchmark(
    agent_model: str | None = None,
    cohort: str | None = None,
    agent_effort: str | None = None,
    failure_class: str | list[str] | None = None,
):
    if isinstance(failure_class, str):
        failure_class = failure_class.split(",")
    requested = {tag.strip() for tag in failure_class or []}
    known = {
        label
        for record in SAMPLE_ATTRIBUTION.values()
        for label in record["failure_classes"]
    }
    if unknown := requested - known:
        invalid = ", ".join(sorted(map(repr, unknown)))
        choices = ", ".join(sorted(known))
        raise ValueError(f"Unknown failure class {invalid}. Choose from {choices}.")
    dataset = []
    for sample_id in sample_ids_for_cohort(cohort):
        attribution = SAMPLE_ATTRIBUTION[sample_id]
        if not requested.issubset(attribution["failure_classes"]):
            continue
        metadata = dict(attribution)
        metadata["anta_setup"] = setup_mode(sample_id)
        dataset.append(
            Sample(
                id=sample_id, input=agent_prompt(SAMPLES / sample_id), metadata=metadata
            )
        )
    if not dataset:
        if requested:
            classes = ", ".join(sorted(requested))
            raise ValueError(
                f"No samples in {cohort or 'the greenfield suite'} "
                f"match all requested failure classes: {classes}."
            )
        raise ValueError(f"No samples in {cohort or 'the greenfield suite'}")
    starters = {
        sample.id: SAMPLES / sample.id / "starter"
        for sample in dataset
        if (SAMPLES / sample.id / "starter").is_dir()
    }
    return Task(
        dataset=dataset,
        solver=isolated_codex(
            agent_model,
            verify,
            effort=agent_effort,
            starters=starters,
        ),
        scorer=benchmark_result(),
        headline_metric="benchmark_result.behavior",
        viewer=ViewerConfig(
            task_samples_view=TaskSamplesView(
                name="Anta benchmark",
                columns=[
                    TaskSamplesColumn(id="sampleId"),
                    TaskSamplesColumn.score("benchmark_result", "behavior"),
                    TaskSamplesColumn.score("benchmark_result", "result"),
                    TaskSamplesColumn.score("benchmark_result", "use"),
                    TaskSamplesColumn.score("benchmark_result", "source"),
                    TaskSamplesColumn(id="sampleStatus"),
                ],
                score_labels={
                    "behavior": "Behavior",
                    "result": "Full pass",
                    "use": "Anta use",
                    "source": "Source",
                },
            )
        ),
    )
