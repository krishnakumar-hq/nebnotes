from __future__ import annotations

import base64
import hashlib
import json
import sys
import tempfile
import unittest
import urllib.error
import zipfile
from io import BytesIO
from pathlib import Path
from unittest import mock

STUDIO_DIR = Path(__file__).resolve().parents[1]
if str(STUDIO_DIR) not in sys.path:
    sys.path.insert(0, str(STUDIO_DIR))

from cloud.admin_export import build_admin_import_instructions, build_admin_panel_payload, build_ordered_blocks_from_markdown
from cloud.github_auth import check_github_connection
from cloud.github_drafts import CloudDraftError, ConcurrentEditError, GitHubDraftStore
from cloud.media_client import D1MediaClient, MediaValidationError, validate_upload_candidate


class FakeGitHubContentsRepo:
    """In-memory GitHub Contents API simulator for real round-trip draft/revision testing."""

    def __init__(self):
        self.files: dict[str, tuple[str, str]] = {}  # path -> (sha, text)

    def api(self, method: str, path: str, payload: dict | None = None):
        rel = path.split("/contents/", 1)[1].split("?", 1)[0]
        if method == "GET":
            if rel in self.files:
                sha, text = self.files[rel]
                return 200, {"sha": sha, "content": base64.b64encode(text.encode("utf-8")).decode("ascii")}
            prefix = rel.rstrip("/") + "/"
            children = [
                {"name": k.split("/")[-1], "path": k, "sha": v[0]}
                for k, v in self.files.items()
                if k.startswith(prefix)
            ]
            if children:
                return 200, children
            raise CloudDraftError("GitHub API error (404): Not Found")
        if method == "PUT":
            assert payload is not None
            expected_sha = payload.get("sha")
            current = self.files.get(rel)
            if expected_sha and current and current[0] != expected_sha:
                raise ConcurrentEditError("Concurrent modification detected on cloud draft: SHA mismatch")
            text = base64.b64decode(payload["content"]).decode("utf-8")
            new_sha = hashlib.sha1(text.encode("utf-8")).hexdigest()
            self.files[rel] = (new_sha, text)
            return 200, {"content": {"sha": new_sha}}
        raise AssertionError(f"Unexpected method: {method}")


class CloudDraftStoreTests(unittest.TestCase):
    def test_refuses_master_branch(self):
        with self.assertRaises(CloudDraftError):
            GitHubDraftStore(token="tok", branch="master")

    def test_create_retrieve_search_archive_restore_and_revisions(self):
        fake = FakeGitHubContentsRepo()
        store = GitHubDraftStore(token="tok", branch="content-drafts")
        store._api = fake.api  # type: ignore[method-assign]

        res1 = store.create_or_save_draft({
            "id": "draft-phy-01",
            "contentType": "school-notes",
            "title": "Laws of Motion",
            "body": "First law.",
            "context": {"label": "Grade 11 / Physics"},
        })
        self.assertTrue(res1["savedRemotely"])
        self.assertEqual(res1["revision"], 1)

        res2 = store.create_or_save_draft({
            "id": "draft-phy-01",
            "contentType": "school-notes",
            "title": "Laws of Motion",
            "body": "First and second law.",
            "context": {"label": "Grade 11 / Physics"},
        }, expected_sha=res1["sha"])
        self.assertEqual(res2["revision"], 2)

        # Concurrent edit with stale SHA must raise ConcurrentEditError
        with self.assertRaises(ConcurrentEditError):
            store.create_or_save_draft({
                "id": "draft-phy-01",
                "contentType": "school-notes",
                "title": "Stale Edit",
                "body": "Conflict",
            }, expected_sha=res1["sha"])

        # Search
        found = store.list_drafts(query="Motion")
        self.assertEqual(len(found), 1)
        self.assertEqual(found[0]["id"], "draft-phy-01")

        # Archive & restore
        arch = store.archive_draft("draft-phy-01", expected_sha=res2["sha"])
        self.assertEqual(arch["draft"]["status"], "archived")
        self.assertEqual(store.list_drafts(query="Motion", include_archived=False), [])
        self.assertEqual(len(store.list_drafts(query="Motion", include_archived=True)), 1)
        restored = store.restore_draft("draft-phy-01", expected_sha=arch["sha"])
        self.assertEqual(restored["draft"]["status"], "draft")

        # Revisions
        revs = store.list_revisions("draft-phy-01")
        self.assertGreaterEqual(len(revs), 3)
        oldest_rev = revs[-1]["path"]
        rev_res = store.restore_revision("draft-phy-01", oldest_rev, expected_sha=restored["sha"])
        self.assertEqual(rev_res["draft"]["body"], "First law.")

    def test_interrupted_upload_recovery(self):
        fake = FakeGitHubContentsRepo()
        store = GitHubDraftStore(token="tok", branch="content-drafts")

        def failing_api(method, path, payload=None):
            if method == "PUT":
                raise CloudDraftError("Network error during GitHub operation: TimeoutError")
            return fake.api(method, path, payload)

        store._api = failing_api  # type: ignore[method-assign]
        with self.assertRaises(CloudDraftError):
            store.create_or_save_draft({"id": "draft-net-01", "title": "Offline test", "body": "Text"})
        self.assertIn("draft-net-01", store.pending_recoveries())

        store._api = fake.api  # type: ignore[method-assign]
        recovered = store.retry_interrupted_upload("draft-net-01")
        self.assertTrue(recovered["savedRemotely"])
        self.assertEqual(store.pending_recoveries(), [])


class MediaAndAdminExportTests(unittest.TestCase):
    def test_media_validation_for_supported_and_invalid_files(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            png = root / "ok.png"
            png.write_bytes(b"\x89PNG\r\n\x1a\n" + b"\x00" * 32)
            self.assertEqual(validate_upload_candidate(png)["kind"], "image")

            gif = root / "anim.gif"
            gif.write_bytes(b"GIF89a" + b"\x00" * 16)
            self.assertEqual(validate_upload_candidate(gif)["kind"], "image")

            pdf = root / "doc.pdf"
            pdf.write_bytes(b"%PDF-1.7\n%test")
            self.assertEqual(validate_upload_candidate(pdf)["kind"], "pdf")

            docx = root / "notes.docx"
            with zipfile.ZipFile(docx, "w") as zf:
                zf.writestr("word/document.xml", "<w:document/>")
            self.assertEqual(validate_upload_candidate(docx)["kind"], "document")

            pptx = root / "slides.pptx"
            with zipfile.ZipFile(pptx, "w") as zf:
                zf.writestr("ppt/presentation.xml", "<p:presentation/>")
            self.assertEqual(validate_upload_candidate(pptx)["kind"], "document")

            bad = root / "fake.png"
            bad.write_bytes(b"not-a-png")
            with self.assertRaises(MediaValidationError):
                validate_upload_candidate(bad)

    def test_d1_media_client_token_disconnect(self):
        client = D1MediaClient(id_token="secret-token")
        self.assertTrue(client.connected)
        client.disconnect()
        self.assertFalse(client.connected)
        with self.assertRaises(PermissionError):
            client.list_media()

    def test_ordered_blocks_and_admin_panel_payload(self):
        body = "Intro text.\n\n![Diagram](/api/media/school/u1/abc-diag.png)\n\nMiddle text.\n\n@[pdf](/api/media/school/u1/def-notes.pdf|Notes PDF)\n\nClosing."
        att_map = {
            "/api/media/school/u1/abc-diag.png": {"storageKey": "school/u1/abc-diag.png", "url": "/api/media/school/u1/abc-diag.png", "kind": "image", "label": "Diagram"},
            "/api/media/school/u1/def-notes.pdf": {"storageKey": "school/u1/def-notes.pdf", "url": "/api/media/school/u1/def-notes.pdf", "kind": "pdf", "label": "Notes PDF"},
        }
        blocks, atts = build_ordered_blocks_from_markdown(body, att_map)
        self.assertEqual([b["type"] for b in blocks], ["text", "media", "text", "media", "text"])
        self.assertEqual(len(atts), 2)

        bundle = build_admin_panel_payload({
            "id": "draft-123",
            "contentType": "school-notes",
            "title": "Wave Optics",
            "summary": "Summary",
            "body": body,
            "context": {"programme": "school", "chapterId": "g12-phy-c05"},
        }, att_map)
        p = bundle["payload"]
        self.assertEqual(p["contentType"], "note")
        self.assertEqual(p["destinationType"], "chapter")
        self.assertEqual(p["destinationId"], "g12-phy-c05")
        self.assertEqual(len(p["blocks"]), 5)
        self.assertEqual(p["status"], "draft")
        self.assertIn("Ordered Blocks: 5", build_admin_import_instructions(bundle))


if __name__ == "__main__":
    unittest.main(verbosity=2)
