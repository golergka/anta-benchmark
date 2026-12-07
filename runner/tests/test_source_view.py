"""Check that the static source report renders the recorded grade and app files."""

import tempfile
import unittest
from pathlib import Path

from source_view import write_source_view


class SourceViewTest(unittest.TestCase):
    def test_renders_an_authored_blocked_check(self):
        explanation = (
            "Duplicate activation could not be checked because focus did not move."
        )
        grade = {
            "use": True,
            "behaviorScore": 0,
            "steps": {"Focus item": False, "Activate item": False},
            "diagnostics": {"blockedChecks": {"Activate item": "Focus item"}},
            "failure_explanations": [explanation],
        }
        with tempfile.TemporaryDirectory() as temp:
            write_source_view(Path(temp), {}, [], grade=grade)
            page = (Path(temp) / "index.html").read_text()
            self.assertIn("Activate item</td><td>Blocked", page)
            self.assertIn(explanation, page)

    def test_highlights_source_without_executing_html(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp)
            write_source_view(
                output,
                {
                    "src/App.tsx": 'const html = "<script>alert(1)</script>"\n',
                    "src/style.css": "body { color: red }\n",
                },
                ["src/large.ts"],
            )
            page = (output / "index.html").read_text()
            self.assertIn('href="#file-0">src/App.tsx', page)
            self.assertIn('href="#file-1">src/style.css', page)
            self.assertIn('class="highlight"', page)
            self.assertNotIn("<script>alert(1)</script>", page)
            self.assertIn("src/large.ts", page)

    def test_context_and_failed_checks_are_readable(self):
        document = (
            "# Sample\n\n[Prompt](#prompt)\n\n## Prompt\n\nBuild a tab strip.\n\n"
            "### Alternate prompt\n\nUse this only in a separate run.\n\n"
            "## Scoring\n\n- **Use.** Use Anta Tabs.\n\n[Fixture](../runner/tests/fixtures/a)\n"
        )
        grade = {
            "use": False,
            "behaviorScore": 0.5,
            "steps": {
                "initial": {"text": False, "selection": True},
                "click B": {"error": "not found"},
            },
            "checkLabels": {
                "initial": {
                    "text": "initial: only One must be visible.",
                    "selection": "Select A.",
                }
            },
            "sourceScore": 0,
            "failure_explanations": [
                "initial: only One must be visible.",
                "Anta Tabs were not detected.",
                "The trigger was not replaced.",
                "Could not click B.",
            ],
            "diagnostics": {"visibleEventEcho": True},
            "browserErrors": ["Runtime error"],
            "preview_error": "Vite stderr from the preview build",
        }
        with tempfile.TemporaryDirectory() as temp:
            write_source_view(
                Path(temp),
                {},
                [],
                sample_document=document,
                agent_prompt="Build a tab strip.\n\n<script>bad</script>",
                grade=grade,
                document_base="https://example.com/repo/prompts/",
            )
            page = (Path(temp) / "index.html").read_text()
            self.assertIn("<summary>Sample document</summary>", page)
            self.assertIn('<h3 id="prompt">Prompt given to the agent</h3>', page)
            self.assertEqual(page.count("Build a tab strip."), 1)
            self.assertNotIn("Use this only in a separate run.", page)
            self.assertIn("<h2>Scoring</h2>", page)
            self.assertIn("<summary>Grader result · Failed</summary>", page)
            self.assertIn("Behavior: 50% · Anta use: failed · Source: 0%", page)
            for failure in grade["failure_explanations"]:
                self.assertIn(f"<li>{failure}</li>", page)
            self.assertNotIn("Required Anta usage", page)
            self.assertNotIn("Behavior check failed:", page)
            self.assertIn("<summary>Individual checks</summary>", page)
            self.assertIn("<td>Failed</td>", page)
            self.assertIn("<td>Passed</td>", page)
            self.assertIn("click B</td><td>Could not check", page)
            self.assertIn("The interactive preview could not be built.", page)
            self.assertNotIn("not found", page)
            self.assertNotIn("Runtime error", page)
            self.assertNotIn("Vite stderr", page)
            self.assertNotIn("Full grader data", page)
            self.assertNotIn("<script>bad</script>", page)
            self.assertIn(
                'href="https://example.com/repo/runner/tests/fixtures/a"', page
            )

    def test_sample_prompt_remains_available_without_a_recorded_prompt(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp)
            write_source_view(
                output, {}, [], sample_document="## Prompt\n\nBuild a tab strip."
            )
            page = (output / "index.html").read_text()
            self.assertIn('<h2 id="prompt">Prompt</h2>', page)
            self.assertEqual(page.count("Build a tab strip."), 1)

    def test_old_record_keeps_failed_score_without_inventing_an_explanation(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp)
            write_source_view(output, {}, [], grade={"use": False, "behaviorScore": 1})
            page = (output / "index.html").read_text()
            self.assertIn("<summary>Grader result · Failed</summary>", page)
            self.assertNotIn("All applicable checks passed", page)

    def test_passing_use_score_is_visible(self):
        with tempfile.TemporaryDirectory() as temp:
            output = Path(temp)
            write_source_view(
                output,
                {},
                [],
                grade={"use": True, "behaviorScore": 1, "steps": {"visible": True}},
            )
            self.assertIn(
                "Behavior: 100% · Anta use: passed", (output / "index.html").read_text()
            )

    def test_changed_files_are_separate_from_unchanged_files(self):
        with tempfile.TemporaryDirectory() as temp:
            write_source_view(
                Path(temp),
                {"src/App.tsx": "changed", "tsconfig.json": "unchanged"},
                [],
                changed_files=["src/App.tsx"],
                removed_files=["src/old.ts"],
            )
            page = (Path(temp) / "index.html").read_text()
            self.assertIn('aria-label="Agent-changed files"', page)
            self.assertIn("Other project files (1)", page)
            self.assertLess(
                page.index("Other project files (1)"),
                page.index("<h2>tsconfig.json</h2>"),
            )
            self.assertIn("<li>src/old.ts</li>", page)


if __name__ == "__main__":
    unittest.main()
