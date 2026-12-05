"""Check that calibration output preserves current and historical failure reasons."""

import unittest

from calibration_results import failed_checks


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
