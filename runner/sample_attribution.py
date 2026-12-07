"""Failure classes and Anta setup policy by benchmark sample."""

import json
from pathlib import Path

SAMPLES = Path(__file__).resolve().parent.parent / "samples"
SAMPLE_ATTRIBUTION = json.loads(
    (SAMPLES / "failure-classes.json").read_text(encoding="utf-8")
)


INSTALL_COHORTS = frozenset({"full", "onboarding"})


def is_onboarding_sample(sample_id: str) -> bool:
    return sample_id.startswith("onboarding-")


def uses_companions(sample_id: str) -> bool:
    return SAMPLE_ATTRIBUTION.get(sample_id, {}).get("companions", False)


def setup_mode(sample_id: str) -> str:
    sample = SAMPLE_ATTRIBUTION.get(sample_id)
    if sample is None:
        return "agent-managed"
    if "setup" in sample:
        return sample["setup"]
    if "onboarding" in sample["failure_classes"]:
        return "agent-managed"
    return "preconfigured"
