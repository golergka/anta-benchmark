"""Check that context and cohort selection only select prompts."""

import re
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from unittest.mock import patch

import suite
from sample_attribution import setup_mode
from sample_prompts import agent_prompt, sample_prompts


class SuiteSelection(unittest.TestCase):
    def test_cohort_selects_each_prompt(self):
        cohorts = {"example": {"card-regions": 2, "two-views": 0}}
        with (
            patch.object(suite, "COHORTS", cohorts),
            patch.object(suite, "isolated_codex", wraps=suite.isolated_codex) as solver,
        ):
            task = suite.anta_benchmark(cohort="example", agent_effort="low")

        card, tabs = task.dataset
        self.assertEqual(card.input, agent_prompt(suite.SAMPLES / card.id, 2))
        self.assertEqual(card.metadata["context_level"], 2)
        self.assertEqual(card.metadata["failure_classes"], ["component-contract"])
        self.assertEqual(tabs.input, agent_prompt(suite.SAMPLES / tabs.id))
        self.assertNotIn("context_level", tabs.metadata)
        self.assertEqual(tabs.metadata["failure_classes"], ["component-choice"])
        self.assertTrue(tabs.metadata["application_behavior"])
        solver.assert_called_once_with(
            None,
            suite.verify,
            effort="low",
            starters=None,
        )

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

    def test_migration_cohort_uses_working_starters_without_package_hints(self):
        with patch.object(
            suite, "isolated_codex", wraps=suite.isolated_codex
        ) as solver:
            migration = suite.anta_benchmark(cohort="migration")

        self.assertEqual(
            tuple(sample.id for sample in migration.dataset), suite.MIGRATION_SAMPLES
        )
        starters = solver.call_args.kwargs["starters"]
        self.assertEqual(set(starters), set(suite.MIGRATION_SAMPLES))
        for sample in migration.dataset:
            with self.subTest(sample=sample.id):
                self.assertEqual(sample.metadata["anta_setup"], "preconfigured")
                self.assertEqual(sample.input, agent_prompt(suite.SAMPLES / sample.id))
                starter_source = starters[sample.id] / "src"
                self.assertTrue(starter_source.is_dir())
                for source in starter_source.rglob("*"):
                    if source.is_file():
                        self.assertNotRegex(
                            source.read_text(),
                            r"@antadesign/|<a-[a-z]|anta\.design",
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
        with self.assertRaisesRegex(ValueError, "No samples.*onboarding"):
            suite.anta_benchmark(failure_class="onboarding")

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

    def test_extraction_returns_only_the_selected_prompt(self):
        with TemporaryDirectory() as temporary:
            directory = Path(temporary)
            readme = directory / "README.md"
            contents = (
                "# Example\n\n## Purpose\n\nPrivate purpose.\n\n"
                "## Prompt\n\n### Default\n\n<!-- prompt: 0, 1 -->\n\n"
                "Add a **widget**.\n\n## Options\n\nKeep this second paragraph.\n\n<!-- /prompt -->\n\n"
                "### With sidebar\n\n<!-- prompt: 20 -->\n\n"
                "Add a sidebar.\n\n<!-- /prompt -->\n\n"
                "## Scoring\n\nPrivate grader guidance.\n"
            )
            readme.write_text(contents)
            default = "Add a **widget**.\n\n## Options\n\nKeep this second paragraph."
            self.assertEqual(
                sample_prompts(directory),
                {0: default, 1: default, 20: "Add a sidebar."},
            )
            self.assertEqual(agent_prompt(directory, 20), "Add a sidebar.")
            with self.assertRaisesRegex(ValueError, "Missing prompt .* level 2"):
                agent_prompt(directory, 2)

            readme.write_text(contents.replace("<!-- /prompt -->", "", 1))
            with self.assertRaisesRegex(ValueError, "Nested prompt"):
                agent_prompt(directory)

            readme.write_text(
                contents.replace("<!-- /prompt -->\n\n## Scoring", "## Scoring")
                + "\n<!-- /prompt -->\n"
            )
            with self.assertRaisesRegex(ValueError, "unclosed prompt"):
                agent_prompt(directory)

    def test_sample_layout_and_reference_links(self):
        for sample in sorted(path for path in suite.SAMPLES.iterdir() if path.is_dir()):
            with self.subTest(sample=sample):
                readme = (sample / "README.md").read_text()
                self.assertTrue((sample / "grader.mjs").is_file())
                self.assertFalse((sample / "contexts").exists())
                self.assertFalse((sample / "prompt.md").exists())
                for text in sample_prompts(sample).values():
                    if sample.name.startswith("onboarding-"):
                        self.assertIn("@antadesign/anta", text)
                        self.assertRegex(text, r"(?i)\binstall\b")
                        self.assertNotRegex(text, r"@antadesign/anta/|<a-[a-z]")
                    elif sample.name in suite.MIGRATION_SAMPLES:
                        self.assertEqual(
                            text,
                            "Migrate this UI to Anta. Preserve its existing behavior.",
                        )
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

    def test_starter_app_context_keeps_its_starter(self):
        with patch.object(
            suite, "isolated_codex", wraps=suite.isolated_codex
        ) as solver:
            task = suite.anta_benchmark(cohort="starter-apps", context_level=1)

        self.assertTrue(task.dataset)
        for sample in task.dataset:
            directory = suite.SAMPLES / sample.id
            self.assertEqual(sample.input, agent_prompt(directory, 1))
            self.assertEqual(
                solver.call_args.kwargs["starters"][sample.id], directory / "starter"
            )
            self.assertEqual(sample.metadata["context_level"], 1)
            self.assertTrue(
                sample.metadata["failure_classes"]
                or sample.metadata["application_behavior"]
            )
        greenfield_ids = {
            sample.id for sample in suite.anta_benchmark(context_level=1).dataset
        }
        self.assertFalse(greenfield_ids & {sample.id for sample in task.dataset})

    def test_cohort_rejects_a_global_context(self):
        with self.assertRaisesRegex(
            ValueError, "Select a calibrated cohort or a context level"
        ):
            suite.anta_benchmark(context_level=2, cohort="reproductions")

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
        contexts = {
            sample.id: sample.metadata.get("context_level", 0)
            for sample in task.dataset
        }
        self.assertEqual(
            contexts["card-regions"], suite.COHORTS["reproductions"]["card-regions"]
        )
        self.assertEqual(contexts["start-time-js"], 0)
