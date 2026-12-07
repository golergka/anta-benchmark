"""Check that Inspect displays recorded failures and distinct grading metrics."""

import asyncio
import json
import math
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import patch

from inspect_ai import Task, eval
from inspect_ai.dataset import Sample
from inspect_ai.log import bundle_log_dir, read_eval_log
from inspect_ai.log._log import eval_error
from inspect_ai.solver import solver

from grade_report import reader_grade
from publishing.viewer import prepare_viewer
from suite import anta_benchmark, benchmark_result
from two_views import two_views_score
from workspace import BenchmarkExecutionError, report_execution_errors


class ScoringDisplayTest(unittest.TestCase):
    def test_missing_use_never_passes(self):
        state = SimpleNamespace(
            metadata={"verification": {"use": None, "behaviorScore": 1}}
        )
        score = asyncio.run(benchmark_result()(state, None))
        self.assertEqual(score.value["result"], "I")
        self.assertEqual(score.value["use"], 0)

    def test_null_source_score_is_unscored(self):
        grade = {"use": True, "behaviorScore": 1, "sourceScore": None}
        state = SimpleNamespace(metadata={"verification": grade})
        score = asyncio.run(benchmark_result()(state, None))
        self.assertEqual(score.value["result"], "C")
        self.assertTrue(math.isnan(score.value["source"]))

    def test_shared_and_sample_errors_appear_in_score(self):
        messages = [
            "The installed Anta menu is missing.",
            "Open menu",
            "Anta elements registered: a-menu",
            "Anta component styles loaded: a-menu",
        ]
        grade = {"use": False, "behaviorScore": 0.25, "failure_explanations": messages}
        score = asyncio.run(
            benchmark_result()(SimpleNamespace(metadata={"verification": grade}), None)
        )
        self.assertEqual(score.explanation, "\n\n".join(messages))

    def test_one_explanation_and_separate_metrics(self):
        grade = {
            "use": False,
            "behaviorScore": 1,
            "failure_explanations": ["Anta Tabs were not detected."],
            "preview_url": "https://example.com/app",
            "source_url": "https://example.com/source",
        }
        state = SimpleNamespace(metadata={"verification": grade})
        verdict = asyncio.run(benchmark_result()(state, None))
        standalone = asyncio.run(two_views_score()(state, None))
        self.assertIn("Anta Tabs were not detected.", verdict.explanation)
        self.assertIn("Browse submitted source", verdict.explanation)
        self.assertEqual(verdict.value["result"], "I")
        self.assertEqual(verdict.value["behavior"], 1)
        self.assertEqual(verdict.value["use"], 0)
        self.assertNotIn('"behaviorScore"', standalone.explanation)

    def test_preview_and_diagnostics_stay_out_of_both_score_explanations(self):
        raw = "sentinel subprocess output"
        grade = {
            "use": True,
            "behaviorScore": 1,
            "steps": {"Open the menu": True},
            "diagnostics": {
                "preview": {"stderr": raw},
                "blockedChecks": {"Open the menu": raw},
            },
            "browserErrors": [raw],
            "preview_error": raw,
        }
        self.assertNotIn(raw, json.dumps(reader_grade(grade)))
        state = SimpleNamespace(metadata={"verification": grade})
        for scorer in (benchmark_result(), two_views_score()):
            score = asyncio.run(scorer(state, None))
            self.assertIn(
                "The interactive preview could not be built.", score.explanation
            )
            self.assertNotIn(raw, score.explanation)
            self.assertEqual(score.value["behavior"], 1)
            self.assertEqual(score.value["use"], 1)

    def test_inspect_execution_error_has_a_local_diagnostic_reference(self):
        raw = " ".join(("sentinel", "worker", "error"))
        with tempfile.TemporaryDirectory() as tmp, patch("workspace.BUILD", Path(tmp)):
            try:
                with report_execution_errors("The benchmark grader could not finish."):
                    raise RuntimeError(raw)
            except BenchmarkExecutionError as error:
                stored = eval_error(error, type(error), error, error.__traceback__)
            else:
                self.fail("Expected an Inspect execution error")
            (diagnostic,) = (Path(tmp) / "errors").glob("*.log")
            self.assertIn(raw, diagnostic.read_text())
            self.assertIn(diagnostic.stem, stored.message)
            self.assertNotIn(raw, stored.model_dump_json())

    def test_one_score_preserves_metric_aggregation(self):
        navigation = "two-views"
        status = "success-tag"

        @solver
        def populate():
            async def solve(state, generate):
                state.metadata["verification"] = {
                    "behaviorScore": 0.5 if state.sample_id == navigation else 1,
                    "use": state.sample_id == status,
                    "sourceScore": float("nan") if state.sample_id == navigation else 1,
                }
                return state

            return solve

        with tempfile.TemporaryDirectory() as directory:
            logs = Path(directory) / "logs"
            viewer = Path(directory) / "viewer"
            benchmark = anta_benchmark(cohort="baseline")
            task = Task(
                name="anta_benchmark",
                dataset=[
                    Sample(
                        id=navigation,
                        input="a",
                        metadata={"failure_classes": ["historical-class"]},
                    ),
                    Sample(id=status, input="b"),
                ],
                solver=populate(),
                scorer=benchmark_result(),
                headline_metric=benchmark.headline_metric,
                viewer=benchmark.viewer,
            )
            log = eval(
                task,
                model="mockllm/model",
                log_dir=str(logs),
                display="none",
                metadata={"run_name": "Baseline run"},
                tags=["experiment"],
            )[0]
            self.assertEqual(log.status, "success")
            scores = {item.name: item for item in log.results.scores}
            self.assertEqual(scores["result"].metrics["accuracy"].value, 0.5)
            self.assertEqual(log.results.headline.score, "behavior")
            self.assertEqual(log.results.headline.metric, "mean")
            self.assertEqual(scores["behavior"].metrics["mean"].value, 0.75)
            self.assertEqual(scores["use"].scored_samples, 2)
            self.assertEqual(scores["use"].metrics["mean"].value, 0.5)
            self.assertEqual(scores["source"].scored_samples, 1)
            self.assertTrue(all(len(sample.scores) == 1 for sample in log.samples))
            self.assertTrue(
                all(
                    sum(event.event == "score" for event in sample.events) == 1
                    for sample in log.samples
                )
            )
            bundle_log_dir(log_dir=str(logs), output_dir=str(viewer))
            prepare_viewer(viewer)
            names = json.loads((viewer / "run-names.json").read_text())
            ((filename, name),) = names.items()
            self.assertEqual(name, "Baseline run")
            bundled_log = read_eval_log(viewer / "logs" / filename, header_only=True)
            self.assertEqual(bundled_log.tags, ["experiment"])
            self.assertEqual(bundled_log.eval.task, "anta_benchmark")
            headlines = json.loads((viewer / "score-headlines.json").read_text())
            self.assertEqual(
                list(headlines.values()), [{"label": "Behavior", "value": 0.75}]
            )
            topics = json.loads((viewer / "sample-topics.json").read_text())
            self.assertEqual(
                list(topics.values()),
                [
                    {
                        "component-choice": [[status, 1]],
                        "component-contract": [[status, 1]],
                        "historical-class": [[navigation, 1]],
                    }
                ],
            )


if __name__ == "__main__":
    unittest.main()
