"""Check that source capture excludes worker links, caches, and oversized files."""

import os
import unittest
from pathlib import Path
from tempfile import TemporaryDirectory

from grading import snapshot_path
from worker.capture_source import MAX_FILE_BYTES, capture


class SourceCaptureTest(unittest.TestCase):
    def test_captures_only_ordinary_submission_files(self):
        with TemporaryDirectory() as temp:
            root = Path(temp)
            workspace = root / "workspace"
            workspace.mkdir()
            (workspace / "App.tsx").write_text("/* Application */", encoding="utf-8")
            (workspace / "package-lock.json").write_text("{}", encoding="utf-8")
            (workspace / "app.ts").symlink_to(workspace / "App.tsx")
            (workspace / "node_modules").mkdir()
            (workspace / "node_modules" / "dependency.js").touch()
            (workspace / "oversized.md").write_bytes(b"m" * (MAX_FILE_BYTES + 1))
            (workspace / "binary.js").write_bytes(b"\xff")
            (root / "outside").mkdir()
            (root / "outside" / "unrelated.md").touch()
            (workspace / "linked").symlink_to(root / "outside")
            os.mkfifo(workspace / "pipe.ts")

            result = capture(workspace)
            self.assertEqual(result["files"], {"App.tsx": "/* Application */"})
            self.assertCountEqual(
                result["omitted"], ["app.ts", "oversized.md", "binary.js", "pipe.ts"]
            )
            self.assertIn(
                "package-lock.json", capture(workspace, include_lockfile=True)["files"]
            )

    def test_worker_paths_must_stay_in_the_artifact(self):
        self.assertEqual(snapshot_path("src/App.tsx").as_posix(), "src/App.tsx")
        for name in ("/absolute", "../outside", "src/../outside", "src//App.tsx", ""):
            with self.subTest(name=name), self.assertRaises(ValueError):
                snapshot_path(name)
