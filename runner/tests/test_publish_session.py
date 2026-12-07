"""Check that Anta artifacts and session choices reach the Coloph publisher."""

import hashlib
import json
import shutil
import tempfile
import unittest
from pathlib import Path
from types import SimpleNamespace
from unittest.mock import Mock, patch
from zipfile import ZipFile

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
            self.assertEqual(
                with_session, f"{ORIGIN}/index.html#/tasks/{normal_id}.eval"
            )
            self.assertEqual(
                without_session, f"{ORIGIN}/index.html#/tasks/{excluded_id}.eval"
            )

            for run_id in (normal_id, excluded_id):
                with self.subTest(run_id=run_id):
                    space = runner / "space"
                    storage = runner / "storage"
                    archive_path = storage / "runs" / run_id / "artifacts.zip"
                    link_base = f"{ORIGIN}/artifact.html#{run_id}"
                    session_member = "sessions/trial-demo/session.jsonl"
                    with ZipFile(archive_path) as archive:
                        self.assertEqual(
                            archive.read("apps/worker/index.html"), b"Built app"
                        )
                        self.assertEqual(
                            archive.read("sources/worker/index.html"), b"Source browser"
                        )
                        if run_id == normal_id:
                            self.assertEqual(archive.read(session_member), SESSION)
                        else:
                            self.assertNotIn(session_member, archive.namelist())

                    (published_sample,) = read_eval_log(
                        storage / f"logs/{run_id}.eval"
                    ).samples
                    verification = published_sample.metadata["verification"]
                    preview_url = f"{link_base}/apps/worker/index.html"
                    source_url = f"{link_base}/sources/worker/index.html"
                    self.assertEqual(verification["preview_url"], preview_url)
                    self.assertEqual(verification["source_url"], source_url)
                    self.assertIn(
                        preview_url, published_sample.scores["result"].explanation
                    )
                    self.assertIn(
                        source_url, published_sample.events[0].score.explanation
                    )
                    if run_id == normal_id:
                        session_url = f"{link_base}/{session_member}"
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
                        self.assertNotIn("codex_session_url", published_sample.metadata)

            self.assertTrue((space / "coloph-space-viewer.js").is_file())
            self.assertTrue((space / "anta-inspect-viewer.js").is_file())
            self.assertEqual(
                set((storage / "runs").rglob("*.*")),
                {
                    storage / "runs" / normal_id / "artifacts.zip",
                    storage / "runs" / excluded_id / "artifacts.zip",
                },
            )

    def test_publishes_old_json_logs_and_refreshes_the_anta_index(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            log = root / "example.json"
            write_eval_log(self.evaluation([]), log)
            api = self.space(root / "space")
            url = publish(log, api, "owner/space")
            self.assertIn("/index.html#/tasks/", url)
            self.assertEqual(refresh_index(api, "owner/space"), f"{ORIGIN}/index.html")
            operations = api.create_commit.call_args.kwargs["operations"]
            paths = {operation.path_in_repo for operation in operations}
            self.assertIn("coloph-space-viewer.js", paths)
            self.assertIn("anta-inspect-viewer.js", paths)
            self.assertIn("score-headlines.json", paths)

    def test_refresh_displays_the_recorded_codex_model_for_legacy_logs(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            space = root / "space"
            api = self.space(space)
            log_dir = root / "storage" / "logs"
            log_dir.mkdir(parents=True)
            cases = (
                ("mockllm/model", "gpt-5.6-terra", "codex/gpt-5.6-terra"),
                ("mockllm/model", None, "mockllm/model"),
                ("codex/gpt-5.6-luna", "gpt-5.6-luna", "codex/gpt-5.6-luna"),
            )
            expected = {}
            for index, (saved_model, agent_model, display_model) in enumerate(cases):
                log = self.evaluation([])
                log.eval.eval_id = f"eval-{index}"
                log.eval.model = saved_model
                if agent_model:
                    log.eval.task_args = {"agent_model": agent_model}
                filename = f"{index:064x}.eval"
                write_eval_log(log, log_dir / filename)
                expected[filename] = display_model

            refresh_index(api, "owner/space")

            listing = json.loads((space / "logs/listing.json").read_text())
            self.assertEqual(
                {filename: entry["model"] for filename, entry in listing.items()},
                expected,
            )
            legacy = read_eval_log(log_dir / f"{0:064x}.eval", header_only=True)
            self.assertEqual(legacy.eval.model, "mockllm/model")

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
                    sample,
                    artifacts,
                    PublicationArtifacts(root / "staging", ORIGIN, "a" * 64),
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

        api.dataset_info.return_value = SimpleNamespace(
            private=False, sha="data-revision"
        )
        storage = root.parent / "storage"

        def commit(*, operations, repo_type, **options):
            target = storage if repo_type == "dataset" else root
            for operation in operations:
                destination = target / operation.path_in_repo
                destination.parent.mkdir(parents=True, exist_ok=True)
                shutil.copyfile(operation.path_or_fileobj, destination)

        api.create_commit.side_effect = commit
        api.list_repo_files.side_effect = lambda *args, **kwargs: [
            path.relative_to(storage).as_posix() for path in storage.rglob("*.eval")
        ]
        api.hf_hub_download.side_effect = lambda space_id, path, **options: str(
            storage / path
        )
        return api


if __name__ == "__main__":
    unittest.main()
