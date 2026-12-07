"""Check that cohorts select samples with their authored prompt and starter."""

import re
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

import suite
from sample_attribution import setup_mode
from sample_prompts import agent_prompt


class SuiteSelection(unittest.TestCase):
    def test_cohort_uses_the_same_prompts_as_the_full_benchmark(self):
        cohorts = {"example": ("card-regions", "two-views")}
        full = {
            sample.id: sample for sample in suite.anta_benchmark(cohort="full").dataset
        }
        with (
            patch.object(suite, "COHORTS", cohorts),
            patch.object(suite, "isolated_codex", wraps=suite.isolated_codex) as solver,
        ):
            task = suite.anta_benchmark(cohort="example", agent_effort="low")

        card, tabs = task.dataset
        self.assertEqual(card, full["card-regions"])
        self.assertEqual(tabs, full["two-views"])
        self.assertEqual(card.metadata["failure_classes"], ["component-contract"])
        self.assertEqual(tabs.metadata["failure_classes"], ["component-choice"])
        self.assertTrue(tabs.metadata["application_behavior"])
        solver.assert_called_once_with(None, suite.verify, effort="low", starters={})

    def test_full_cohort_preserves_each_sample_prompt_and_starter(self):
        with patch.object(
            suite, "isolated_codex", wraps=suite.isolated_codex
        ) as solver:
            full = suite.anta_benchmark(cohort="full")
        expected = {
            sample.id: (sample.input, sample.metadata)
            for cohort in ("baseline", "onboarding")
            for sample in suite.anta_benchmark(cohort=cohort).dataset
        }
        self.assertEqual(len(full.dataset), len(expected))
        self.assertEqual(
            {sample.id: (sample.input, sample.metadata) for sample in full.dataset},
            expected,
        )
        self.assertEqual(
            set(solver.call_args.kwargs["starters"]),
            {
                sample_id
                for sample_id in expected
                if (suite.SAMPLES / sample_id / "starter").is_dir()
            },
        )

    def test_failure_class_catalog_covers_each_runnable_sample(self):
        self.assertEqual(
            set(suite.SAMPLE_ATTRIBUTION),
            {
                directory.name
                for directory in suite.SAMPLES.iterdir()
                if directory.is_dir()
            },
        )
        for sample_id, record in suite.SAMPLE_ATTRIBUTION.items():
            with self.subTest(sample_id=sample_id):
                classes = record["failure_classes"]
                self.assertIsInstance(record["application_behavior"], bool)
                self.assertTrue(classes, "Every sample must test Anta use")
                self.assertLessEqual(
                    set(classes),
                    {"component-choice", "onboarding", "component-contract"},
                )
                self.assertEqual(classes, sorted(set(classes)))

    def test_setup_policy_tracks_the_skill_under_test(self):
        expected = {
            "two-views": "preconfigured",
            "controlled-dialog-request": "preconfigured",
            "menu-registration": "agent-managed",
            "granular-retry": "granular",
            "granular-select": "granular",
            "onboarding-kiosk": "granular",
            "onboarding-upload": "bundle",
        }
        baseline = suite.anta_benchmark(cohort="baseline")
        onboarding = suite.anta_benchmark(cohort="onboarding")
        samples = {
            sample.id: sample
            for task in (baseline, onboarding)
            for sample in task.dataset
        }
        for sample_id, mode in expected.items():
            self.assertEqual(setup_mode(sample_id), mode)
            self.assertEqual(samples[sample_id].metadata["anta_setup"], mode)
        self.assertTrue(
            all(
                sample.metadata["anta_setup"] != "preconfigured"
                for sample in onboarding.dataset
            )
        )
        self.assertTrue(
            all(
                sample.metadata["anta_setup"]
                in {"preconfigured", "agent-managed", "bundle", "granular"}
                for sample in samples.values()
            )
        )

    def test_failure_class_filter_intersects_classes_and_cohort(self):
        baseline = suite.anta_benchmark(cohort="baseline")
        expected = [
            sample
            for sample in baseline.dataset
            if {"onboarding", "component-contract"}.issubset(
                sample.metadata["failure_classes"]
            )
        ]
        self.assertTrue(expected)
        self.assertLess(len(expected), len(baseline.dataset))
        for selection in (
            "onboarding, component-contract",
            ["onboarding", "component-contract"],
        ):
            with self.subTest(selection=selection):
                selected = suite.anta_benchmark(
                    cohort="baseline", failure_class=selection
                )
                self.assertEqual(list(selected.dataset), expected)

    def test_failure_class_filter_rejects_unknown_and_empty_matches(self):
        with self.assertRaisesRegex(ValueError, "Unknown failure class.*unknown"):
            suite.anta_benchmark(failure_class="unknown")
        with (
            patch.object(suite, "COHORTS", {"example": ("two-views",)}),
            self.assertRaisesRegex(ValueError, "No samples.*onboarding"),
        ):
            suite.anta_benchmark(cohort="example", failure_class="onboarding")

    def test_onboarding_class_covers_installation_and_registration(self):
        installs = suite.anta_benchmark(cohort="onboarding")
        filtered = suite.anta_benchmark(cohort="onboarding", failure_class="onboarding")
        self.assertEqual(list(installs.dataset), list(filtered.dataset))
        self.assertEqual(
            [sample.id for sample in installs.dataset],
            [
                "onboarding-faq",
                "onboarding-install",
                "onboarding-install-ci",
                "onboarding-kiosk",
                "onboarding-settings",
                "onboarding-toolbar",
                "onboarding-upload",
            ],
        )
        for sample in installs.dataset:
            if sample.id in {"onboarding-install", "onboarding-install-ci"}:
                self.assertEqual(sample.metadata["failure_classes"], ["onboarding"])
                self.assertFalse(sample.metadata["application_behavior"])
                self.assertEqual(sample.metadata["anta_setup"], "agent-managed")

        preinstalled = suite.anta_benchmark(
            cohort="baseline", failure_class="onboarding"
        )
        self.assertIn(
            "menu-registration", {sample.id for sample in preinstalled.dataset}
        )

    def test_onboarding_migrations_start_with_native_apps(self):
        entries = {
            "onboarding-faq": ("index.html", r"<dl\b"),
            "onboarding-kiosk": ("src/App.tsx", r"<button\b"),
            "onboarding-settings": ("app/page.jsx", r"<button\b"),
            "onboarding-toolbar": ("src/App.tsx", r"h\('button'"),
            "onboarding-upload": ("src/App.tsx", r"<button\b"),
        }
        with patch.object(
            suite, "isolated_codex", wraps=suite.isolated_codex
        ) as solver:
            suite.anta_benchmark(cohort="onboarding")

        starters = solver.call_args.kwargs["starters"]
        self.assertEqual(set(starters), set(entries))
        source_extensions = {".html", ".js", ".jsx", ".json", ".mjs", ".ts", ".tsx"}
        for sample_id, (app_file, native_markup) in entries.items():
            with self.subTest(sample_id=sample_id):
                starter = starters[sample_id]
                self.assertRegex((starter / app_file).read_text(), native_markup)
                for file in starter.rglob("*"):
                    if file.is_file() and file.suffix in source_extensions:
                        self.assertNotRegex(
                            file.read_text(),
                            r"@antadesign/anta\b|<a-[a-z]",
                            str(file),
                        )

    def test_starter_apps_require_the_explicit_cohort(self):
        greenfield = suite.anta_benchmark()
        with patch.object(
            suite, "isolated_codex", wraps=suite.isolated_codex
        ) as solver:
            existing = suite.anta_benchmark(cohort="starter-apps")

        starters = solver.call_args.kwargs["starters"]
        self.assertTrue(starters)
        self.assertEqual(set(starters), {sample.id for sample in existing.dataset})
        self.assertFalse(set(starters) & {sample.id for sample in greenfield.dataset})
        self.assertTrue(
            all((starter / "src").is_dir() for starter in starters.values())
        )

    def test_extraction_returns_the_prompt_section(self):
        with TemporaryDirectory() as temporary:
            directory = Path(temporary)
            readme = directory / "README.md"
            contents = (
                "# Example\n\n## Purpose\n\nPrivate purpose.\n\n"
                "## Prompt\n\nAdd a **widget**.\n\n"
                "### Options\n\nKeep this second paragraph.\n\n"
                "## Scoring\n\nPrivate grader guidance.\n"
            )
            readme.write_text(contents)
            self.assertEqual(
                agent_prompt(directory),
                "Add a **widget**.\n\n### Options\n\nKeep this second paragraph.",
            )
            for invalid in ("## Scoring\n", f"{contents}\n## Prompt\n\nExtra."):
                readme.write_text(invalid)
                with self.assertRaisesRegex(ValueError, "Expected one Prompt section"):
                    agent_prompt(directory)
            readme.write_text("## Prompt\n\n## Scoring\nPrivate guidance.")
            with self.assertRaisesRegex(ValueError, "Empty Prompt section"):
                agent_prompt(directory)

    def test_sample_layout_and_reference_links(self):
        for sample in sorted(path for path in suite.SAMPLES.iterdir() if path.is_dir()):
            with self.subTest(sample=sample):
                readme = (sample / "README.md").read_text()
                self.assertTrue((sample / "grader.mjs").is_file())
                text = agent_prompt(sample)
                if sample.name.startswith("onboarding-"):
                    self.assertIn("@antadesign/anta", text)
                    self.assertRegex(text, r"(?i)\binstall\b")
                    self.assertNotRegex(text, r"@antadesign/anta/|<a-[a-z]")
                else:
                    self.assertNotRegex(text, r"(?i)\banta\b|@antadesign/|<a-[a-z]")
                for label, outcome in (("failure", "fail"), ("pass", "pass")):
                    if not sample.name.startswith("onboarding-"):
                        self.assertTrue(
                            (sample / "fixtures" / outcome / "expected.json").is_file()
                        )
                    link = re.search(
                        rf"\[Reference {label}\]\((fixtures/{outcome}(?:-[a-z0-9-]+)?)/?\)",
                        readme,
                    )
                    self.assertIsNotNone(link, f"Missing reference {label} link")
                    self.assertTrue((sample / link[1] / "expected.json").is_file())
                if (sample / "starter" / "src").is_dir():
                    self.assertTrue((sample / "starter" / "project.json").is_file())

    def test_unknown_cohort_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "Unknown cohort 'unknown'"):
            suite.anta_benchmark(cohort="unknown")

    def test_baseline_selects_one_prompt_per_sample_and_uses_its_starter(self):
        with patch.object(
            suite, "isolated_codex", wraps=suite.isolated_codex
        ) as solver:
            task = suite.anta_benchmark(cohort="baseline")

        ids = [sample.id for sample in task.dataset]
        self.assertEqual(
            ids,
            sorted(
                path.name
                for path in suite.SAMPLES.iterdir()
                if path.is_dir() and not path.name.startswith("onboarding-")
            ),
        )
        starters = solver.call_args.kwargs["starters"]
        self.assertEqual(
            set(starters),
            {
                sample_id
                for sample_id in ids
                if (suite.SAMPLES / sample_id / "starter" / "src").is_dir()
            },
        )
        greenfield = suite.anta_benchmark()
        with_starters = suite.anta_benchmark(cohort="starter-apps")
        self.assertEqual(
            {sample.id for sample in greenfield.dataset}
            | {sample.id for sample in with_starters.dataset},
            set(ids),
        )
