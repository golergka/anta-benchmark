"""Check that calibration output preserves current and historical failure reasons."""

import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from calibration_results import failed_checks, local_diagnostics


class CalibrationResultsTest(unittest.TestCase):
    def test_reports_use_and_source_failures_without_behavior_failures(self):
        use = "The menu does not use Anta."
        source = "The app does not load Anta's bundle."
        grade = {
            "useFailures": [use],
            "behaviorFailures": [],
            "sourceFailures": [source],
        }
        self.assertEqual(failed_checks(grade), [use, source])

    def test_reports_failed_steps_for_historical_grades(self):
        self.assertEqual(
            failed_checks({"steps": {"Open menu": True, "Move focus": {"Bob": False}}}),
            ["Move focus"],
        )

    def test_prefers_recorded_failure_explanations(self):
        self.assertEqual(
            failed_checks(
                {
                    "steps": {"Open menu": False},
                    "failure_explanations": ["Reported reason"],
                }
            ),
            ["Reported reason"],
        )

    def test_reads_diagnostics_from_local_sample_artifact(self):
        with tempfile.TemporaryDirectory() as temporary:
            root = Path(temporary)
            local = Path(".build/artifacts/worker")
            directory = root / local
            directory.mkdir(parents=True)
            diagnostics = {"exceptions": [{"message": "Raw timeout"}]}
            (directory / "grade.json").write_text(
                json.dumps({"diagnostics": diagnostics})
            )
            with patch("calibration_results.HERE", root):
                self.assertEqual(local_diagnostics(str(local)), diagnostics)
                self.assertIsNone(local_diagnostics(str(local / "..")))
