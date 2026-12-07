"""Check the grade contract without submitting an app."""

import subprocess
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

from grading import validate_outcome


class GradeContractTest(unittest.TestCase):
    def test_browser_grader_contract(self):
        subprocess.run(
            ["node", "--test", str(Path(__file__).with_name("test_grade_checks.mjs"))],
            check=True,
        )

    def test_sample_lint_allows_cleanup_and_rejects_exception_handlers(self):
        repo = Path(__file__).resolve().parents[2]
        with TemporaryDirectory() as tmp:
            root = Path(tmp)
            (root / "node_modules").symlink_to(
                repo / "node_modules", target_is_directory=True
            )
            checker = root / "runner" / "check-grader-style.mjs"
            checker.parent.mkdir()
            checker.write_bytes((repo / "runner" / checker.name).read_bytes())
            grader = root / "samples" / "fixture" / "grader.mjs"
            grader.parent.mkdir(parents=True)
            grader.write_text("try { run() } finally { cleanup() }")
            subprocess.run(["node", str(checker)], check=True)
            grader.write_text(
                "try { run() } catch {}\n"
                "run().catch(fallback)\n"
                "run().then(done, fallback)\n"
            )
            bad = subprocess.run(["node", str(checker)], capture_output=True, text=True)
            self.assertEqual(bad.returncode, 1)
            self.assertEqual(bad.stderr.count("Use a runner helper"), 3)

    def test_requires_use_and_behavior(self):
        good = {
            "use": False,
            "useFailures": ["The menu is missing."],
            "behaviorScore": 1,
            "behaviorFailures": [],
            "steps": {"visible": True},
        }
        validate_outcome(good)
        with self.assertRaises(ValueError):
            validate_outcome([])
        for change in (
            {"use": None},
            {"use": 1},
            {"behaviorScore": None},
            {"behaviorScore": float("nan")},
            {"behaviorScore": 1.1},
            {"behaviorFailures": None},
            {"behaviorFailures": ["unexpected failure"]},
            {"steps": {}},
            {"steps": {"label": "not a check"}},
            {"steps": {"valid": True, "app loads": {"error": "raw traceback"}}},
            {"useFailures": []},
            {"useFailures": [""]},
            {"use": True},
        ):
            with self.subTest(change=change), self.assertRaises(ValueError):
                validate_outcome({**good, **change})
        validate_outcome(
            {
                **good,
                "sourceScore": 0,
                "sourceFailures": ["The trigger was not replaced."],
            }
        )
        for change in (
            {"sourceScore": 0, "sourceFailures": []},
            {"sourceScore": 0, "sourceFailures": [""]},
            {"sourceScore": float("nan"), "sourceFailures": []},
            {"sourceScore": -1, "sourceFailures": ["Out of range"]},
        ):
            with self.subTest(change=change), self.assertRaises(ValueError):
                validate_outcome({**good, **change})


if __name__ == "__main__":
    unittest.main()
