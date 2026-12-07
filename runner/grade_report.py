"""Project internal grading results into the report shown in Inspect and source views."""

REPORT_FIELDS = (
    "artifact",
    "behavior",
    "behaviorFailures",
    "behaviorScore",
    "checkLabels",
    "changed_files",
    "explanation",
    "failure_explanations",
    "passed",
    "removed_files",
    "sourceFailures",
    "sourceScore",
    "source_url",
    "use",
    "useFailures",
    "preview_url",
)


def reader_grade(grade):
    report = {key: grade[key] for key in REPORT_FIELDS if key in grade}
    if notice := grade.get("preview_error"):
        report["preview_error"] = (
            "The app preview contains symbolic links."
            if notice == "The app preview contains symbolic links."
            else "The interactive preview could not be built."
        )
    if "steps" in grade:
        report["steps"] = {
            name: {
                key: value if type(value) is bool else None
                for key, value in step.items()
            }
            if isinstance(step, dict)
            else step
            if type(step) is bool
            else None
            for name, step in grade["steps"].items()
        }
    blocked = grade.get("blocked_checks") or grade.get("diagnostics", {}).get(
        "blockedChecks"
    )
    if isinstance(blocked, dict):
        checks = report.get("steps", {})
        report["blocked_checks"] = {
            check: prerequisite
            for check, prerequisite in blocked.items()
            if check in checks
            and isinstance(prerequisite, str)
            and prerequisite in checks
        }
    return report


def explain_grade(grade, *, passed):
    report = reader_grade(grade)
    display = list(report.get("failure_explanations", []))
    if passed:
        display.append("All applicable checks passed.")
    if url := report.get("preview_url"):
        display.append(f"[Open interactive app]({url})")
    elif notice := report.get("preview_error"):
        display.append(notice)
    if url := report.get("source_url"):
        display.append(f"[Browse submitted source]({url})")
    return "\n\n".join(display)
