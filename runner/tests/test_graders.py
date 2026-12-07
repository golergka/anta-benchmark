"""Exercise the production Chromium graders on authored apps without inference."""

import asyncio
import json
import os
import unittest
from concurrent.futures import ThreadPoolExecutor
from types import SimpleNamespace

from inspect_ai.scorer import CORRECT, INCORRECT

from grading import SAMPLES, verify
from sample_attribution import setup_mode, uses_companions
from sample_prompts import sample_prompts
from suite import benchmark_result, sample_contexts
from workspace import configure_anta, load_manifest, overlay_workspace, sample_workspace


def run_fixture(manifest, fixture, level, use_starter):
    sample_id = fixture.parent.parent.name
    with sample_workspace(manifest, companions=uses_companions(sample_id)) as worker:
        if use_starter:
            overlay_workspace(worker, fixture.parent.parent / "starter")
        if not use_starter or (fixture / "src").is_dir():
            overlay_workspace(worker, fixture)
        return verify(worker, sample_id, context_level=level, build_preview=False)


class GraderFixtures(unittest.TestCase):
    def test_setup_policy_in_the_browser(self):
        manifest = load_manifest()
        cases = (
            ("controlled-dialog-request", "fail-unregistered", 21, True),
            ("menu-registration", "fail", 20, False),
        )
        for sample_id, fixture, level, passes in cases:
            with self.subTest(sample=sample_id), sample_workspace(manifest) as worker:
                overlay_workspace(worker, SAMPLES / sample_id / "fixtures" / fixture)
                configure_anta(worker, setup_mode(sample_id))
                grade = verify(
                    worker, sample_id, context_level=level, build_preview=False
                )
                self.assertEqual(grade["behavior"], passes, grade)
                self.assertEqual(grade["use"], passes, grade)
                if not passes:
                    self.assertTrue(
                        any(
                            name.startswith("Anta elements registered:")
                            for name in grade["steps"]
                        )
                    )

    def test_base_submissions_fail_added_variant_requirements(self):
        cases = (
            ("card-action", 1, "Request volume includes a chart below the subtitle"),
            ("card-regions", 2, "Latency has a separate trend chart"),
            ("destructive-button", 8, "Save changes confirms the save"),
            (
                "dismissible-notice",
                1,
                "System overview and Refresh restore the dismissed notice",
            ),
            (
                "initials-avatar",
                3,
                "The account menu starts closed and opens both actions",
            ),
            ("input-and-select", 13, "Empty query shows all three notebooks"),
            (
                "success-tag",
                11,
                "Initial history pairs all three runs with their statuses",
            ),
            ("two-views", 5, "Reload restores the selected B view"),
        )
        selected = set(os.environ.get("ANTA_FIXTURE_SAMPLES", "").split())
        manifest = load_manifest()
        for sample, level, missing in cases:
            if selected and sample not in selected:
                continue
            with self.subTest(sample=sample, level=level):
                grade = run_fixture(
                    manifest, SAMPLES / sample / "fixtures/pass", level, False
                )
                self.assertTrue(grade["use"], grade)
                self.assertFalse(grade["behavior"], grade)
                self.assertFalse(grade["steps"][missing], grade)

    def assert_expected(self, grade, expected, path="grade"):
        for key, value in expected.items():
            field = f"{path}.{key}"
            self.assertIn(key, grade, field)
            if isinstance(value, dict):
                self.assert_expected(grade[key], value, field)
            else:
                self.assertEqual(grade[key], value, field)

    def test_passing_and_failing_submissions(self):
        topics = sorted(
            path
            for path in SAMPLES.iterdir()
            if path.is_dir() and not path.name.startswith("onboarding-")
        )
        selected = set(os.environ.get("ANTA_FIXTURE_SAMPLES", "").split())
        if selected:
            missing = selected.difference(topic.name for topic in topics)
            self.assertFalse(missing, f"Unknown samples: {', '.join(sorted(missing))}")
            topics = [topic for topic in topics if topic.name in selected]
        self.assertTrue(topics)
        for topic in topics:
            for case in ("pass", "fail"):
                self.assertTrue(
                    (topic / "fixtures" / case / "expected.json").is_file(),
                    f"{topic.name}/{case}",
                )
        fixtures = [
            path
            for topic in topics
            for path in sorted((topic / "fixtures").iterdir())
            if path.is_dir()
        ]
        manifest = load_manifest()
        scorer = benchmark_result()
        levels = sample_contexts(0, "baseline")
        expectations = []
        for fixture in fixtures:
            expectation = fixture / "expected.json"
            self.assertTrue(expectation.is_file(), f"Missing expectations: {fixture}")
            expectations.append(json.loads(expectation.read_text()))
        with ThreadPoolExecutor(max_workers=2) as pool:
            results = []
            for fixture, expected in zip(fixtures, expectations, strict=True):
                sample = fixture.parent.parent
                level = expected.pop("context_level", levels[sample.name])
                self.assertIn(
                    level,
                    sample_prompts(sample),
                    f"{fixture} references missing prompt {level}",
                )
                use_starter = expected.pop("starter", False)
                results.append(
                    pool.submit(run_fixture, manifest, fixture, level, use_starter)
                )
            for fixture, expected, result in zip(
                fixtures, expectations, results, strict=True
            ):
                with self.subTest(sample=fixture.parent.parent.name, case=fixture.name):
                    grade = result.result()
                    self.assert_expected(grade, expected)
                    if grade["use"] is False:
                        self.assertTrue(
                            grade.get("useFailures"), f"Missing use failure: {fixture}"
                        )
                    if (
                        fixture.parent.parent.name == "dialog-tooltip-escape"
                        and fixture.name == "fail-missing-both"
                    ):
                        self.assertEqual(
                            set(grade["useFailures"]),
                            {
                                "Expected one Anta settings dialog (a-dialog); found 0.",
                                "Expected one Anta help tooltip (a-tooltip); found 0.",
                            },
                        )
                    if (
                        fixture.parent.parent.name == "dialog-tooltip-escape"
                        and fixture.name == "fail"
                    ):
                        self.assertEqual(
                            set(grade["useFailures"]),
                            {
                                "The Anta settings dialog (a-dialog) is not registered as a custom element.",
                                "The Anta help tooltip (a-tooltip) is not registered as a custom element.",
                                "The Anta element a-button is not registered.",
                            },
                        )
                    if (
                        fixture.parent.parent.name == "responsive-panel"
                        and fixture.name == "fail"
                    ):
                        self.assertEqual(
                            set(grade["useFailures"]),
                            {
                                "Expected one Anta project settings panel (a-panel); found 0.",
                                "The Project name field is missing from the Anta project settings panel.",
                                "The Region field is missing from the Anta project settings panel.",
                            },
                        )
                    if grade.get("sourceScore") == 0:
                        self.assertTrue(
                            grade.get("sourceFailures"),
                            f"Missing source failure: {fixture}",
                        )
                    state = SimpleNamespace(metadata={"verification": grade})
                    score = asyncio.run(scorer(state, None))
                    self.assertNotRegex(
                        score.explanation,
                        r"(?m)^Call log:|locator\.\w+: (?:Timeout \d+ms exceeded|Error: strict mode violation)|Traceback \(most recent call last\)",
                    )
                    self.assertEqual(
                        score.value["result"],
                        INCORRECT if fixture.name.startswith("fail") else CORRECT,
                    )
                    if score.value["result"] == INCORRECT:
                        self.assertTrue(
                            grade["failure_explanations"],
                            f"Missing explanation: {fixture}",
                        )
