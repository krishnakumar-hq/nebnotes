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
            self.assertEqual(report.blocks[0]["type"], "docx")
            extracted = [
                block for block in report.blocks
                if block.get("type") in {"heading", "paragraph"}
            ]
            self.assertEqual(extracted[0]["type"], "heading")
            self.assertEqual(extracted[0]["text"], "Legacy heading")
            self.assertEqual(extracted[1]["text"], "Extracted paragraph")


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
            (media / "figure.gif").write_bytes(b"GIF89a" + bytes((1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 59)))
            url = "/images/notes/12/physics/chapter-25/figure.gif"
            self._write_draft(draft_root, "draft-one", f"![Diagram]({url})")
            self._write_draft(draft_root, "draft-two", f"Reused image: ![Diagram]({url})")
            (draft_root / "recovery.json").write_text(
                json.dumps({"temporary": "recovery snapshot"}), encoding="utf-8"
            )
            output = base / "complete-backup.zip"
            predictable_temp = base / "complete-backup.zip.tmp"
            predictable_temp.write_text("do not overwrite this file", encoding="utf-8")

            result = export_draft_library_backup(draft_root, public_root, output)

            self.assertEqual(
                predictable_temp.read_text(encoding="utf-8"),
                "do not overwrite this file",
            )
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
                    b"GIF89a" + bytes((1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 59)),
                )

    def test_backup_includes_powerpoint_slide_assets(self):
        with tempfile.TemporaryDirectory() as temp:
            base = Path(temp)
            draft_root = base / "drafts"
            public_root = base / "public"
            document_dir = public_root / "documents" / "editor-content"
            document_dir.mkdir(parents=True)
            source = document_dir / "lecture.pptx"
            with zipfile.ZipFile(source, "w") as archive:
                archive.writestr("[Content_Types].xml", "<Types />")
                archive.writestr("ppt/presentation.xml", "<presentation />")
            self._write_draft(
                draft_root,
                "draft-with-slides",
                "@[slides](/documents/editor-content/lecture.pptx|Lecture slides)",
            )
            result = export_draft_library_backup(draft_root, public_root, base / "slides.zip")
            self.assertEqual(result["assets"], 1)
            with zipfile.ZipFile(base / "slides.zip", "r") as archive:
                manifest = json.loads(archive.read("manifest.json").decode("utf-8"))
            self.assertEqual(manifest["assets"][0]["kind"], "slides")

    def test_structured_only_model_paper_and_metadata_are_preserved(self):
        with tempfile.TemporaryDirectory() as temp:
            base = Path(temp)
            draft_root = base / "drafts"
            draft_root.mkdir()
            public_root = base / "public"
            public_root.mkdir()
            draft = {
                "schemaVersion": 1,
                "id": "model-paper-structured",
                "contentType": "school-model-paper",
                "contentLabel": "Model question paper",
                "title": "Chapter 25",
                "summary": "",
                "question": "",
                "body": "",
                "fields": {"sections": [{"title": "Section A", "questions": [{"question": "Define a wave."}]}]},
                "fieldsText": r'{"sections":[invalid legacy editor text',
                "context": {
                    "programme": "school",
                    "grade": "12",
                    "subjectId": "g12-sci-physics",
                    "chapterId": "g12-phy-c25",
                    "chapterTitle": "Chapter 25",
                },
                "dateInput": "2083-09-12",
                "dateSystem": "BS",
                "status": "draft",
                "createdAt": "2026-01-01T00:00:00Z",
                "updatedAt": "2026-01-02T00:00:00Z",
            }
            (draft_root / "model-paper.json").write_text(json.dumps(draft), encoding="utf-8")
            output = base / "model-paper.zip"

            result = export_draft_library_backup(draft_root, public_root, output)

            self.assertEqual(result["drafts"], 1)
            with zipfile.ZipFile(output, "r") as archive:
                manifest = json.loads(archive.read("manifest.json").decode("utf-8"))
            record = manifest["records"][0]
            self.assertEqual(record["fields"], draft["fields"])
            self.assertEqual(record["fieldsText"], draft["fieldsText"])
            self.assertEqual(record["dateInput"], "2083-09-12")
            self.assertEqual(record["dateSystem"], "BS")
            self.assertEqual(record["contentLabel"], "Model question paper")

    def test_backup_destination_must_be_outside_draft_library(self):
        with tempfile.TemporaryDirectory() as temp:
            base = Path(temp)
            draft_root = base / "drafts"
            public_root = base / "public"
            public_root.mkdir()
            self._write_draft(draft_root, "draft-safe", "Private lesson notes.")
            original = (draft_root / "draft-safe.json").read_text(encoding="utf-8")
            with self.assertRaises(ValueError):
                export_draft_library_backup(draft_root, public_root, draft_root / "backup.zip")
            self.assertEqual(
                (draft_root / "draft-safe.json").read_text(encoding="utf-8"),
                original,
            )
            with self.assertRaises(ValueError):
                export_draft_library_backup(draft_root, public_root, base / "backup.json")

    def test_backup_rejects_traversal_in_referenced_media_path(self):
        with tempfile.TemporaryDirectory() as temp:
            base = Path(temp)
            draft_root = base / "drafts"
            public_root = base / "public"
            public_root.mkdir()
            self._write_draft(
                draft_root,
                "draft-traversal",
                "![Outside](/images/notes/../outside.gif)",
            )
            with self.assertRaises(ValueError):
                export_draft_library_backup(draft_root, public_root, base / "backup.zip")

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
