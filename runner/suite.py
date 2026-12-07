"""Run the authored Anta benchmark samples in Inspect."""

from inspect_ai import Task, task
from inspect_ai.dataset import Sample
from inspect_ai.scorer import CORRECT, INCORRECT, Score, Scorer, accuracy, mean, scorer
from inspect_ai.viewer import TaskSamplesColumn, TaskSamplesView, ViewerConfig

from grading import SAMPLES, verify
from sample_attribution import SAMPLE_ATTRIBUTION, is_onboarding_sample, setup_mode
from sample_prompts import sample_prompts
from workspace import isolated_codex

MIGRATION_SAMPLES = (
    "dispatch-booking",
    "export-jobs",
    "incident-detail",
    "release-approval",
    "shift-handoff",
    "support-queue",
    "trace-explorer",
    "workspace-access",
)

COHORTS = {
    "migration": dict.fromkeys(MIGRATION_SAMPLES, 0),
    "reproductions": {
        "card-regions": 2,
        "card-action": 1,
        "closable-tabs": 2,
        "folder-disclosure": 9,
        "service-filter-tabs": 9,
        "responsive-card": 20,
        "reviewable-banner": 20,
        "responsive-panel": 20,
        "menu-registration": 20,
        "disclosure-registration": 20,
        "dialog-registration": 20,
        "controlled-dialog-request": 21,
        "panel-preserves-note": 21,
        "select-default-formdata": 20,
        "autofocus-rerender": 20,
        "feed-metadata-tone": 20,
        "controlled-report-tabs": 20,
        "scrolling-card-action": 20,
        "menu-outside-dismiss": 20,
        "menu-trigger-replace": 20,
        "expander-route-state": 20,
        "tabs-filter-route": 20,
        "tabs-home-end": 20,
        "theme-warning-banner": 21,
        "copy-current-summary": 21,
        "tabs-panels": 20,
        "queued-notifications": 20,
        "dialog-tooltip-escape": 20,
        "tabs-panel-link-focus": 20,
        "record-undo-notice": 21,
        "narrow-long-action": 20,
    },
    "controls": {
        "dismissible-notice": 1,
        "initials-avatar": 2,
        "input-and-select": 3,
        "success-tag": 3,
        "card-footer-toggle": 21,
        "slider-registration": 20,
        "menu-disabled-skip": 20,
        "dialog-refocus-draft": 20,
    },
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


def sample_contexts(
    context_level: int,
    cohort: str | None,
    *,
    prompts: dict[str, dict[int, str]] | None = None,
) -> dict[str, int]:
    if context_level < 0:
        raise ValueError("Context level cannot be negative")
    if prompts is None:
        prompts = {
            sample_id: sample_prompts(SAMPLES / sample_id)
            for sample_id in SAMPLE_ATTRIBUTION
        }
    sample_ids = sorted(prompts)
    if cohort == "onboarding":
        if context_level:
            raise ValueError("Onboarding samples do not have context levels")
        return {
            sample_id: 0 for sample_id in sample_ids if is_onboarding_sample(sample_id)
        }
    if cohort == "starter-apps":
        return {
            sample_id: context_level
            for sample_id in sample_ids
            if not is_onboarding_sample(sample_id)
            and (SAMPLES / sample_id / "starter" / "src").is_dir()
            and (not context_level or context_level in prompts[sample_id])
        }
    if cohort is not None:
        if context_level:
            raise ValueError("Select a calibrated cohort or a context level")
        if cohort in ("baseline", "full"):
            calibrated = {**COHORTS["controls"], **COHORTS["reproductions"]}
            return {
                sample_id: calibrated[sample_id]
                if sample_id in calibrated
                else (0 if 0 in prompts[sample_id] else max(prompts[sample_id]))
                for sample_id in sample_ids
                if cohort == "full" or not is_onboarding_sample(sample_id)
            }
        if cohort not in COHORTS:
            raise ValueError(
                f"Unknown cohort {cohort!r}. Choose from {', '.join(COHORTS)}, starter-apps, baseline, onboarding, full."
            )
        return COHORTS[cohort]
    return {
        sample_id: context_level
        for sample_id in sample_ids
        if not is_onboarding_sample(sample_id)
        and not (SAMPLES / sample_id / "starter").is_dir()
        and context_level in prompts[sample_id]
    }


@task
def anta_benchmark(
    agent_model: str | None = None,
    context_level: int = 0,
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
    prompts = {
        sample_id: sample_prompts(SAMPLES / sample_id)
        for sample_id in SAMPLE_ATTRIBUTION
    }
    dataset = []
    for sample_id, level in sample_contexts(
        context_level, cohort, prompts=prompts
    ).items():
        if level not in prompts.get(sample_id, {}):
            raise ValueError(f"Missing prompt for {sample_id} at context level {level}")
        attribution = SAMPLE_ATTRIBUTION[sample_id]
        if not requested.issubset(attribution["failure_classes"]):
            continue
        metadata = dict(attribution)
        metadata["anta_setup"] = setup_mode(sample_id)
        if level:
            metadata["context_level"] = level
        dataset.append(
            Sample(id=sample_id, input=prompts[sample_id][level], metadata=metadata)
        )
    if not dataset:
        if requested:
            classes = ", ".join(sorted(requested))
            raise ValueError(
                f"No samples in {cohort or 'the greenfield suite'} at context level {context_level} "
                f"match all requested failure classes: {classes}."
            )
        raise ValueError(f"No samples define context level {context_level}")
    starters = None
    if cohort in ("starter-apps", "baseline", "onboarding", "full", "migration"):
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
