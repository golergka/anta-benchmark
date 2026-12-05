"""Check that Anta artifacts and session choices reach the Coloph publisher."""

import hashlib
import shutil
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock, patch

from coloph_agent_inspect.publishing import PublicationArtifacts
from inspect_ai.event import ScoreEvent
from inspect_ai.log import (
    EvalConfig,
    EvalDataset,
    EvalLog,
    EvalSample,
    EvalSpec,
    read_eval_log,
    write_eval_log,
)
from inspect_ai.scorer import Score

from publishing import publish, refresh_index
from publishing.artifacts import stage_app_artifacts

PREVIEW = "http://localhost/app/"
SOURCE = "http://localhost/source/"
ORIGIN = "https://benchmark.example"
SESSION = b'{"original":"session"}\n'


class PublishingTest(unittest.TestCase):
    def test_publishes_anta_artifacts_and_can_exclude_sessions(self):
        with tempfile.TemporaryDirectory() as directory:
            runner = Path(directory)
            worker = runner / ".build/artifacts/worker"
            for folder, content in (
                ("dist", "Built app"),
                ("source", "Source browser"),
            ):
                output = worker / folder
                output.mkdir(parents=True)
                (output / "index.html").write_text(content)

            session = runner / "agent-runs/trial-demo/session.jsonl"
            session.parent.mkdir(parents=True)
            session.write_bytes(SESSION)
            sample = EvalSample(
                id="demo",
                epoch=1,
                input="Build a demo.",
                target="",
                metadata={
                    "record_directory": "trial-demo",
                    "artifacts": {"session": "session.jsonl"},
                    "verification": {
                        "artifact": ".build/artifacts/worker",
                        "preview_url": PREVIEW,
                        "source_url": SOURCE,
                    },
                },
                scores={"result": Score(value="C", explanation=PREVIEW)},
                events=[ScoreEvent(score=Score(value="C", explanation=SOURCE))],
            )
            log = runner / "example.eval"
            write_eval_log(self.evaluation([sample]), log)
            api = self.space(runner / "space")
            with patch("publishing.RUNNER", runner):
                with_session = publish(log, api, "owner/space")
                without_session = publish(
                    log, api, "owner/space", include_sessions=False
                )

            original = log.read_bytes()
            normal_id = hashlib.sha256(original).hexdigest()
            excluded_id = hashlib.sha256(
                original + b"\0exclude-codex-sessions"
            ).hexdigest()
            self.assertEqual(with_session, f"{ORIGIN}/runs/{normal_id}/index.html")
            self.assertEqual(without_session, f"{ORIGIN}/runs/{excluded_id}/index.html")

            for run_id in (normal_id, excluded_id):
                with self.subTest(run_id=run_id):
                    bundle = runner / "space/runs" / run_id
                    base_url = f"{ORIGIN}/runs/{run_id}"
                    self.assertEqual(
                        (bundle / "apps/worker/index.html").read_text(), "Built app"
                    )
                    self.assertEqual(
                        (bundle / "sources/worker/index.html").read_text(),
                        "Source browser",
                    )
                    self.assertTrue((bundle / "coloph-space-viewer.js").is_file())
                    self.assertTrue((bundle / "anta-inspect-viewer.js").is_file())
                    (published_sample,) = read_eval_log(
                        bundle / "logs/run.eval"
                    ).samples
                    verification = published_sample.metadata["verification"]
                    preview_url = f"{base_url}/apps/worker/index.html"
                    source_url = f"{base_url}/sources/worker/index.html"
                    self.assertEqual(verification["preview_url"], preview_url)
                    self.assertEqual(verification["source_url"], source_url)
                    self.assertIn(
                        preview_url, published_sample.scores["result"].explanation
                    )
                    self.assertIn(
                        source_url, published_sample.events[0].score.explanation
                    )
                    staged_session = bundle / "sessions/trial-demo/session.jsonl"
                    if run_id == normal_id:
                        session_url = f"{base_url}/sessions/trial-demo/session.jsonl"
                        self.assertEqual(staged_session.read_bytes(), SESSION)
                        self.assertEqual(
                            published_sample.metadata["codex_session_url"], session_url
                        )
                        self.assertIn(
                            session_url, published_sample.scores["result"].explanation
                        )
                        self.assertIn(
                            session_url, published_sample.events[0].score.explanation
                        )
                    else:
                        self.assertFalse(staged_session.exists())
                        self.assertNotIn("codex_session_url", published_sample.metadata)

    def test_publishes_old_json_logs_and_refreshes_the_anta_index(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            log = root / "example.json"
            write_eval_log(self.evaluation([]), log)
            api = self.space(root / "space")
            url = publish(log, api, "owner/space")
            self.assertTrue(url.endswith("/index.html"))
            self.assertEqual(refresh_index(api, "owner/space"), f"{ORIGIN}/index.html")
            operations = api.create_commit.call_args.kwargs["operations"]
            paths = {operation.path_in_repo for operation in operations}
            self.assertIn("coloph-space-viewer.js", paths)
            self.assertIn("anta-inspect-viewer.js", paths)
            self.assertIn("score-headlines.json", paths)

    def test_rejects_a_symlink_in_worker_output(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            artifacts = root / ".build/artifacts"
            app = artifacts / "worker/dist"
            app.mkdir(parents=True)
            (app / "index.html").write_text("App")
            (app / "external.txt").symlink_to(root / "host-file")
            sample = EvalSample(
                id="demo",
                epoch=1,
                input="Build a demo.",
                target="",
                metadata={
                    "verification": {
                        "artifact": ".build/artifacts/worker",
                        "preview_url": PREVIEW,
                    }
                },
            )
            with self.assertRaisesRegex(ValueError, "Refusing to publish a symlink"):
                stage_app_artifacts(
                    sample, artifacts, PublicationArtifacts(root / "staging", ORIGIN)
                )

    @staticmethod
    def evaluation(samples):
        return EvalLog(
            status="success",
            eval=EvalSpec(
                eval_id="demo",
                run_id="demo",
                created="2026-01-01T00:00:00Z",
                task="sample",
                dataset=EvalDataset(name="sample", samples=len(samples)),
                model="mockllm/model",
                config=EvalConfig(),
            ),
            samples=samples,
        )

    @staticmethod
    def space(root):
        api = Mock()
        api.space_info.return_value = SimpleNamespace(
            sdk="static", host=ORIGIN, private=False, sha="revision"
        )
        api.upload_folder.side_effect = lambda **options: shutil.copytree(
            options["folder_path"], root / options["path_in_repo"]
        )
        api.list_repo_files.side_effect = lambda *args, **kwargs: [
            path.relative_to(root).as_posix() for path in root.rglob("*.eval")
        ]
        api.hf_hub_download.side_effect = lambda space_id, path, **options: str(
            root / path
        )
        return api


if __name__ == "__main__":
    unittest.main()
