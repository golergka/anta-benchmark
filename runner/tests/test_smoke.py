"""Check that the smoke verifier uses the regular sample callback contract."""

from subprocess import CompletedProcess
from unittest import TestCase
from unittest.mock import patch

from smoke import verify


class SmokeVerification(TestCase):
    def test_verifies_a_submission_with_the_sample_callback_arguments(self):
        markup = "<a-button><a-button-label>Anta smoke</a-button-label></a-button>"
        with patch("smoke.docker", return_value=CompletedProcess([], 0, markup, "")):
            grade = verify("worker", "anta-package-smoke", {})

        self.assertTrue(grade["passed"])
        self.assertEqual(grade["explanation"], markup)
