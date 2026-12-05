"""Exercise the shared grader's exception boundary in Chromium."""

import json
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

from grading import copy_browser_helpers
from workspace import docker, load_manifest, sample_workspace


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
                  await page.getByRole('button', { name: 'Duplicate test button' }).click({ timeout: 50 })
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
                        self.assertIn(control, "\n".join(grade["behaviorFailures"]))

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
            self.assertIn("error", grade["steps"]["app loads"])
