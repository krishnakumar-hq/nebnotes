from __future__ import annotations

import json
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path
from unittest.mock import patch

STUDIO_DIR = Path(__file__).resolve().parents[1]
if str(STUDIO_DIR) not in sys.path:
    sys.path.insert(0, str(STUDIO_DIR))

import export_python_studio_drafts as exporter


class DraftExporterTests(unittest.TestCase):
    def test_discovers_localappdata_and_repository_drafts(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            repo = root / "repo"
            local = root / "local"
            (repo / "tools" / "python-studio" / "drafts").mkdir(parents=True)
            expected = local / "NEBNotesNepal" / "ContentStudio" / "Drafts"
            expected.mkdir(parents=True)
            roots = exporter.discover_draft_roots(
                repo, {"LOCALAPPDATA": str(local), "USERPROFILE": temp}
            )
            self.assertIn(expected.resolve(), roots)
            self.assertIn((repo / "tools" / "python-studio" / "drafts").resolve(), roots)

    def test_exports_local_cloud_and_manifest_in_one_zip(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            repo = root / "repo"
            drafts = repo / "tools" / "python-studio" / "drafts"
            drafts.mkdir(parents=True)
            (drafts / "lesson.json").write_text(
                json.dumps({
                    "title": "Grade 12 Physics",
                    "contentType": "school-notes",
                    "status": "draft",
                    "context": {"programme": "school", "grade": "12"},
                }),
                encoding="utf-8",
            )
            cloud = {
                "cloud_drafts/content-studio/drafts/remote.json":
                    b'{"title":"Cloud draft"}'
            }
            output = root / "out" / "drafts.zip"
            # Keep this test independent of drafts on the developer's real machine.
            # export_drafts() discovers LOCALAPPDATA and USERPROFILE by default.
            with patch.dict(
                "os.environ",
                {
                    "LOCALAPPDATA": str(root / "isolated-localappdata"),
                    "USERPROFILE": str(root / "isolated-userprofile"),
                    "NEBNOTES_STUDIO_DRAFTS_DIR": "",
                },
                clear=True,
            ):
                result = exporter.export_drafts(
                    output, repo, cloud_data=(cloud, [])
                )
            self.assertEqual(result["local"], 1)
            self.assertEqual(result["cloud"], 1)
            with zipfile.ZipFile(output) as archive:
                names = set(archive.namelist())
                self.assertIn("README.txt", names)
                self.assertIn("manifest.json", names)
                self.assertIn("cloud_drafts/content-studio/drafts/remote.json", names)
                manifest = json.loads(archive.read("manifest.json"))
                self.assertFalse(manifest["privacy"]["published"])

    def test_bad_json_recovery_file_is_kept(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            draft = root / "drafts"
            draft.mkdir()
            (draft / "recovery.json").write_text("{broken", encoding="utf-8")
            files, summary, warnings = exporter.collect_local_drafts([draft])
            self.assertIn("local_drafts/location_1/recovery.json", files)
            self.assertEqual(len(summary), 1)
            self.assertFalse(summary[0]["validJson"])
            self.assertEqual(warnings, [])


if __name__ == "__main__":
    unittest.main()
