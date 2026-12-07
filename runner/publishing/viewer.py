"""Add Anta run labels, score labels, and sample topics to Inspect's viewer."""

import json
import shutil
from pathlib import Path

from inspect_ai.log import read_eval_log, read_eval_log_sample_summaries

from sample_attribution import SAMPLE_ATTRIBUTION


def prepare_viewer(viewer: Path) -> None:
    index = viewer / "index.html"
    html = index.read_text()
    shutil.copyfile(
        Path(__file__).parent / "assets" / "anta-inspect-viewer.js",
        viewer / "anta-inspect-viewer.js",
    )
    index.write_text(
        html.replace(
            "</head>", '<script src="./anta-inspect-viewer.js"></script>\n</head>', 1
        )
    )

    # Inspect's task listing contains the metric name (e.g. "mean"), without
    # the score key. Use the actual headline to label old and new runs.
    logs = viewer / "logs"
    listing_path = logs / "listing.json"
    listing = json.loads(listing_path.read_text())
    names = {}
    scores = {}
    failure_classes = {}
    for filename, entry in listing.items():
        header = read_eval_log(logs / filename, header_only=True)
        if entry["model"] == "mockllm/model":
            # Older runners recorded the Codex model as a task argument.
            agent_model = (header.eval.task_args or {}).get("agent_model")
            if isinstance(agent_model, str) and agent_model.strip():
                entry["model"] = f"codex/{agent_model.strip()}"
        run_name = (header.eval.metadata or {}).get("run_name")
        if isinstance(run_name, str) and run_name.strip():
            names[filename] = run_name
        if header.eval.task != "anta_benchmark":
            continue
        groups = {}
        for sample in read_eval_log_sample_summaries(logs / filename):
            classes = sample.metadata.get("failure_classes")
            if classes is None:
                classes = SAMPLE_ATTRIBUTION.get(sample.id, {}).get(
                    "failure_classes", []
                )
            for failure_class in classes:
                groups.setdefault(failure_class, []).append([sample.id, sample.epoch])
        if groups:
            failure_classes[filename] = {
                key: sorted(groups[key]) for key in sorted(groups)
            }
        if not entry.get("primary_metric"):
            continue
        results = header.results
        if (
            results
            and results.headline
            and results.headline.scorer == "benchmark_result"
        ):
            label = {"behavior": "Behavior", "result": "Full pass"}.get(
                results.headline.score
            )
            if label:
                scores[filename] = {
                    "label": label,
                    "value": entry["primary_metric"]["value"],
                }
    listing_path.write_text(json.dumps(listing, indent=2))
    (viewer / "run-names.json").write_text(json.dumps(names))
    (viewer / "score-headlines.json").write_text(json.dumps(scores))
    (viewer / "sample-topics.json").write_text(json.dumps(failure_classes))
