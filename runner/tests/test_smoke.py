"""Check that the smoke verifier uses the regular sample callback contract."""

from subprocess import CompletedProcess
from unittest import TestCase
from unittest.mock import patch

from smoke import verify


class SmokeVerification(TestCase):
    def test_verifies_a_submission_with_the_normal_sample_context(self):
        markup = "<a-button><a-button-label>Anta smoke</a-button-label></a-button>"
        with patch("smoke.docker", return_value=CompletedProcess([], 0, markup, "")):
            grade = verify(
                "worker", "anta-package-smoke", "prompt", {}, context_level=0
            )

        self.assertTrue(grade["passed"])
        self.assertIn("printed the Anta button", grade["explanation"])
        self.assertEqual(grade["diagnostics"]["stdout"], markup)

    def test_failed_script_output_stays_in_diagnostics(self):
        with patch(
            "smoke.docker", return_value=CompletedProcess([], 1, "", "Raw SSR error")
        ):
            grade = verify("worker")
        self.assertFalse(grade["passed"])
        self.assertIn("must print an Anta button", grade["explanation"])
        self.assertNotIn("Raw SSR error", grade["explanation"])
        self.assertEqual(grade["diagnostics"]["stderr"], "Raw SSR error")
