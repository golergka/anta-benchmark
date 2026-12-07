"""Print the evidence needed to review a batch of Inspect samples."""

import argparse
import json
from pathlib import Path

from inspect_ai.log import read_eval_log

HERE = Path(__file__).resolve().parent


def failed_checks(grade):
    if "failure_explanations" in grade:
        return grade["failure_explanations"]
    behavior = grade.get("behaviorFailures")
    if behavior is None:
        behavior = []
        for name, checks in grade.get("steps", {}).items():
            results = checks.values() if isinstance(checks, dict) else (checks,)
            if not all(result is True for result in results):
                behavior.append(name)
    return list(
        dict.fromkeys(
            (*grade.get("useFailures", ()), *behavior, *grade.get("sourceFailures", ()))
        )
    )


def local_diagnostics(artifact):
    if not isinstance(artifact, str) or not artifact:
        return None
    try:
        path = (HERE / artifact / "grade.json").resolve()
        if path.parent.parent != (HERE / ".build" / "artifacts").resolve():
            return None
        return json.loads(path.read_text()).get("diagnostics")
    except (OSError, ValueError, RuntimeError, AttributeError):
        return None


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("logs", type=Path, nargs="+")
    args = parser.parse_args()
    for path in args.logs:
        log = read_eval_log(path)
        for sample in log.samples or []:
            metadata = sample.metadata
            grade = metadata.get("verification", {})
            result = (sample.scores or {}).get("benchmark_result")
            verdict = result.value if result else None
            if isinstance(verdict, dict):
                verdict = verdict.get("result")
            artifact = grade.get("artifact")
            if not artifact and metadata.get("worker"):
                captured = Path(".build", "artifacts", metadata["worker"])
                if (HERE / captured).is_dir():
                    artifact = str(captured)
            print(
                json.dumps(
                    {
                        "sample": sample.id,
                        "context": metadata.get("context_level", 0),
                        "epoch": sample.epoch,
                        "model": metadata.get("model")
                        or getattr(sample.output, "model", None),
                        "anta_commit": metadata.get("anta_commit"),
                        "log": path.name,
                        "log_status": log.status,
                        "result": verdict,
                        "error": sample.error.message if sample.error else None,
                        "behavior": grade.get("behaviorScore"),
                        "use": grade.get("use"),
                        "source": grade.get("sourceScore"),
                        "failed_checks": failed_checks(grade),
                        "diagnostics": grade.get("diagnostics")
                        or local_diagnostics(artifact),
                        "artifact": artifact,
                    }
                )
            )


if __name__ == "__main__":
    main()
