from __future__ import annotations

import json
import sys
import tempfile
import unittest
import zipfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from cloud.draft_backup import export_draft_library_backup
from cloud.importers import (
    import_docx,
    import_legacy_html,
    import_legacy_text,
    validate_openxml_archive,
)


class LegacyConversionTests(unittest.TestCase):
    def test_html_conversion_discards_active_content_and_keeps_readable_blocks(self):
        with tempfile.TemporaryDirectory() as temp:
            source = Path(temp) / "old-lesson.html"
            source.write_text(
                """<!doctype html>
                <html><body>
                <h1>Computer Networks</h1>
                <p>Safe text <strong>with emphasis</strong>.</p>
                <ul><li>First item</li><li>Second item</li></ul>
                <table><tr><th>Term</th><th>Meaning</th></tr>
                <tr><td>LAN</td><td>Local area network</td></tr></table>
                <script>window.stealCredentials()</script>
                <style>body { display:none }</style>
                <iframe src="https://example.invalid"></iframe>
                <form><input value="secret"><button>submit</button></form>
                </body></html>""",
                encoding="utf-8",
            )
            report = import_legacy_html(source)

            self.assertTrue(report.ok)
            self.assertTrue(report.text_extracted)
            self.assertEqual(report.kind, "legacy-html")
            self.assertGreaterEqual(len(report.blocks), 4)
            visible = json.dumps(report.blocks, ensure_ascii=False)
            self.assertIn("Computer Networks", visible)
            self.assertIn("First item", visible)
            self.assertIn("Local area network", visible)
            self.assertNotIn("stealCredentials", visible)
            self.assertNotIn("display:none", visible)
            self.assertNotIn("example.invalid", visible)
            self.assertNotIn("secret", visible)

    def test_plain_text_conversion_preserves_paragraphs(self):
        with tempfile.TemporaryDirectory() as temp:
            source = Path(temp) / "old-notes.txt"
            source.write_text("First paragraph.\n\nSecond paragraph.", encoding="utf-8")
            report = import_legacy_text(source)
            self.assertTrue(report.ok)
            self.assertEqual(len(report.blocks), 2)
            self.assertEqual(report.blocks[0]["text"], "First paragraph.")
            self.assertEqual(report.blocks[1]["text"], "Second paragraph.")

    def test_openxml_archive_rejects_traversal(self):
        with tempfile.TemporaryDirectory() as temp:
            source = Path(temp) / "unsafe.docx"
            with zipfile.ZipFile(source, "w") as archive:
                archive.writestr("[Content_Types].xml", "<Types />")
                archive.writestr("../outside.xml", "<bad />")
            with self.assertRaises(ValueError):
                validate_openxml_archive(source)

    def test_docx_extraction_returns_inert_text(self):
        with tempfile.TemporaryDirectory() as temp:
            source = Path(temp) / "legacy.docx"
            xml = (
                '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                '<w:body><w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr>'
                '<w:r><w:t>Legacy heading</w:t></w:r></w:p>'
                '<w:p><w:r><w:t>Extracted paragraph</w:t></w:r></w:p>'
                '</w:body></w:document>'
            )
            with zipfile.ZipFile(source, "w") as archive:
                archive.writestr("[Content_Types].xml", "<Types />")
                archive.writestr("word/document.xml", xml)
            report = import_docx(source)
            self.assertTrue(report.ok, report.summary_text())
            self.assertTrue(report.text_extracted)
            self.assertEqual(report.blocks[0]["type"], "heading")
            self.assertEqual(report.blocks[0]["text"], "Legacy heading")
            self.assertEqual(report.blocks[1]["text"], "Extracted paragraph")


class DraftLibraryBackupTests(unittest.TestCase):
    def _write_draft(self, root: Path, draft_id: str, body: str):
        root.mkdir(parents=True, exist_ok=True)
        draft = {
            "schemaVersion": 2,
            "id": draft_id,
            "contentType": "school-notes",
            "title": draft_id,
            "summary": "",
            "question": "",
            "body": body,
            "fields": {},
            "context": {
                "programme": "school",
                "grade": "12",
                "subjectId": "g12-sci-physics",
                "chapterId": "g12-phy-c25",
            },
            "status": "draft",
        }
        (root / (draft_id + ".json")).write_text(
            json.dumps(draft, ensure_ascii=False), encoding="utf-8"
        )

    def test_full_backup_contains_multiple_drafts_and_deduplicated_media(self):
        with tempfile.TemporaryDirectory() as temp:
            base = Path(temp)
            draft_root = base / "drafts"
            public_root = base / "public"
            media = public_root / "images" / "notes" / "12" / "physics" / "chapter-25"
            media.mkdir(parents=True)
            (media / "figure.png").write_bytes(b"PNG-test-data")
            url = "/images/notes/12/physics/chapter-25/figure.png"
            self._write_draft(draft_root, "draft-one", f"![Diagram]({url})")
            self._write_draft(draft_root, "draft-two", f"Reused image: ![Diagram]({url})")
            (draft_root / "recovery.json").write_text(
                json.dumps({"temporary": "recovery snapshot"}), encoding="utf-8"
            )
            output = base / "complete-backup.zip"

            result = export_draft_library_backup(draft_root, public_root, output)
            self.assertEqual(result["drafts"], 2)
            self.assertEqual(result["assets"], 1)
            with zipfile.ZipFile(output, "r") as archive:
                self.assertIsNone(archive.testzip())
                manifest = json.loads(archive.read("manifest.json").decode("utf-8"))
                self.assertEqual(len(manifest["records"]), 2)
                self.assertEqual(len(manifest["assets"]), 1)
                self.assertIn("{{asset:asset-0001}}", manifest["records"][0]["body"])
                self.assertIn("{{asset:asset-0001}}", manifest["records"][1]["body"])
                self.assertEqual(
                    archive.read(manifest["assets"][0]["file"]),
                    b"PNG-test-data",
                )

    def test_backup_fails_when_referenced_media_is_missing(self):
        with tempfile.TemporaryDirectory() as temp:
            base = Path(temp)
            draft_root = base / "drafts"
            public_root = base / "public"
            public_root.mkdir()
            self._write_draft(
                draft_root,
                "draft-missing-media",
                "![Missing](/images/notes/12/physics/chapter-25/missing.png)",
            )
            output = base / "backup.zip"
            with self.assertRaises(ValueError):
                export_draft_library_backup(draft_root, public_root, output)
            self.assertFalse(output.exists())


if __name__ == "__main__":
    unittest.main()
