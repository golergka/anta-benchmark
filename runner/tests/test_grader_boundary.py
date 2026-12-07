"""Exercise the shared grader's exception boundary in Chromium."""

import asyncio
import json
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory
from types import SimpleNamespace

from grading import SAMPLES, copy_browser_helpers, verify
from suite import benchmark_result
from workspace import docker, load_manifest, overlay_workspace, sample_workspace


class GraderBoundary(unittest.TestCase):
    def test_submission_failures_and_grader_defects(self):
        cases = (
            (
                "missing control inside a named check",
                """
                await check('Submit works', async () => {
                  await page.getByRole('button', { name: 'Missing test button' }).click({ timeout: 50 })
                  return true
                })
                return failures()
                """,
                None,
            ),
            (
                "missing control after a successful check",
                """
                await check('Initial state', async () => true)
                await page.getByRole('button', { name: 'Missing test button' }).click({ timeout: 50 })
                return failures()
                """,
                None,
            ),
            (
                "ambiguous required control",
                """
                await page.evaluate(() => {
                  document.body.insertAdjacentHTML('beforeend',
                    '<button>Duplicate test button</button><button>Duplicate test button</button>')
                })
                await check('Submit works', async () => {
                  await page.getByRole('button', { name: 'Duplicate test button' }).click({ timeout: 1500 })
                  return true
                })
                return failures()
                """,
                None,
            ),
            (
                "programming error inside a check",
                """
                await check('Broken check', async () => { throw new TypeError('grader defect') })
                return failures()
                """,
                "grader defect",
            ),
            (
                "invalid selector inside a check",
                """
                await check('Broken check', async () => {
                  await page.locator('css=[').click({ timeout: 50 })
                  return true
                })
                return failures()
                """,
                "selector",
            ),
            (
                "check without an explicit boolean",
                """
                await check('Broken check', async () => {})
                return failures()
                """,
                "boolean",
            ),
            (
                "navigation timeout inside a check",
                """
                await page.route('**/missing-response', () => {})
                await check('Survives navigation', async () => {
                  await navigate(() => page.goto(new URL('/missing-response', page.url()).href, { timeout: 50 }))
                  return true
                })
                return failures()
                """,
                "app navigation failed",
            ),
        )
        with sample_workspace(load_manifest()) as worker, TemporaryDirectory() as temp:
            grader_dir = docker("exec", worker, "mktemp", "-d").stdout.strip()
            copy_browser_helpers(worker, grader_dir)
            script = Path(temp) / "grade.mjs"
            for name, body, error in cases:
                with self.subTest(case=name):
                    script.write_text(
                        "import { navigate } from './browser/browser.mjs'\n"
                        f"export async function behavior({{ page, check, failures }}) {{ {body} }}\n"
                        "export async function use() { return [] }\n"
                    )
                    docker("cp", str(script), f"{worker}:{grader_dir}/grade.mjs")
                    result = docker(
                        "exec",
                        worker,
                        "node",
                        f"{grader_dir}/browser/grade-sample.mjs",
                        f"{grader_dir}/grade.mjs",
                        check=False,
                    )
                    if error:
                        self.assertNotEqual(result.returncode, 0, result.stdout)
                        self.assertIn(error, result.stderr.lower())
                    else:
                        self.assertEqual(result.returncode, 0, result.stderr)
                        grade = json.loads(result.stdout)
                        self.assertEqual(grade["behaviorScore"], 0)
                        self.assertIs(grade["behavior"], False)
                        control = (
                            "Duplicate test button"
                            if name.startswith("ambiguous")
                            else "Missing test button"
                        )
                        report = "\n".join(grade["behaviorFailures"])
                        label = (
                            "behavior checks"
                            if name == "missing control after a successful check"
                            else "Submit works"
                        )
                        self.assertIn(label, report)
                        diagnostics = json.dumps(grade["diagnostics"]["exceptions"])
                        if name.startswith("ambiguous"):
                            self.assertIn(
                                "more than one matching control", report, diagnostics
                            )
                        self.assertNotIn(control, report)
                        self.assertNotIn("Call log:", report)
                        self.assertIn(control, diagnostics)
                        self.assertIn("Call log:", diagnostics)

    def test_submitted_app_that_does_not_build_fails(self):
        with sample_workspace(load_manifest()) as worker, TemporaryDirectory() as temp:
            directory = docker("exec", worker, "mktemp", "-d").stdout.strip()
            copy_browser_helpers(worker, directory)
            source = Path(temp) / "App.tsx"
            source.write_text("export function App() { return <")
            docker("cp", str(source), f"{worker}:/workspace/src/App.tsx")
            script = Path(temp) / "grade.mjs"
            script.write_text(
                "export const environment = 'vite'\n"
                "export async function behavior() { return [] }\n"
                "export async function use() { return [] }\n"
            )
            docker("cp", str(script), f"{worker}:{directory}/grade.mjs")
            output = docker(
                "exec",
                worker,
                "node",
                f"{directory}/browser/grade-sample.mjs",
                f"{directory}/grade.mjs",
            ).stdout
            grade = json.loads(output)
            self.assertEqual(grade["behaviorScore"], 0)
            self.assertIs(grade["steps"]["The submitted app loads"], False)
            self.assertEqual(
                grade["behaviorFailures"], ["The submitted app did not build."]
            )
            diagnostics = json.dumps(grade["diagnostics"]["exceptions"])
            self.assertIn("Production build", diagnostics)
            self.assertIn("error", diagnostics.lower())

    def test_export_jobs_blocked_interaction_stays_out_of_reports(self):
        fixture = SAMPLES / "export-jobs" / "fixtures" / "pass"
        with sample_workspace(load_manifest()) as worker, TemporaryDirectory() as temp:
            overlay_workspace(worker, fixture)
            source = (fixture / "src" / "App.tsx").read_text()
            original = "<button>Actions for {name}</button>"
            self.assertIn(original, source)
            modified = source.replace(
                original,
                '<button disabled={name === "Sales report"}>Actions for {name}</button>',
            )
            app = Path(temp) / "App.tsx"
            app.write_text(modified)
            docker("cp", str(app), f"{worker}:/workspace/src/App.tsx")
            grade = verify(worker, "export-jobs", build_preview=False)
            score = asyncio.run(
                benchmark_result()(
                    SimpleNamespace(metadata={"verification": grade}), None
                )
            )
            html = (
                Path(__file__).resolve().parents[1]
                / grade["artifact"]
                / "source"
                / "index.html"
            ).read_text()
            self.assertEqual(score.value["use"], 0)
            for report in (score.explanation, html):
                self.assertIn(
                    "The grader could not start the Sales report export.", report
                )
                self.assertIn(
                    "It could not check the waiting indicator or byte progress.", report
                )
                self.assertNotIn("Call log:", report)
                self.assertNotIn("locator.click", report)
            diagnostics = json.dumps(grade["diagnostics"]["exceptions"])
            self.assertIn("Actions for Sales report", diagnostics)
            self.assertIn("Call log:", diagnostics)
            self.assertFalse(
                any(
                    "Usage report undo notification could not be checked" in f
                    for f in grade["useFailures"]
                )
            )
