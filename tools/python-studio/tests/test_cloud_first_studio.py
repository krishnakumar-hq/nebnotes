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
from cloud.media_client import D1MediaClient, MediaApiError, MediaValidationError, validate_upload_candidate
from cloud.static_publisher import apply_static_record_patch, build_school_mcq_record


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
    def test_refuses_master_branch_and_defaults_to_python_studio_drafts(self):
        store = GitHubDraftStore(token="tok")
        self.assertEqual(store.branch, "python-studio-drafts")
        with self.assertRaises(CloudDraftError):
            GitHubDraftStore(token="tok", branch="master")

    def test_github_cloud_drafts_reject_public_repository(self):
        repo_resp = mock.MagicMock()
        repo_resp.__enter__.return_value.read.return_value = json.dumps({
            "private": False,
            "permissions": {"pull": True, "push": True},
        }).encode("utf-8")
        user_resp = mock.MagicMock()
        user_resp.__enter__.return_value.read.return_value = b'{"login":"krishnakumar-hq"}'
        with mock.patch("cloud.github_auth.urllib.request.urlopen", side_effect=[repo_resp, user_resp]):
            sess = check_github_connection("krishnakumar-hq/nebnotes", token_override="tok")
        self.assertFalse(sess.connected)
        self.assertFalse(sess.can_push)
        self.assertIn("repository is public", sess.error)
        self.assertIn("publicly readable", sess.error)

    def test_github_auth_requires_push_permission(self):
        repo_resp = mock.MagicMock()
        repo_resp.__enter__.return_value.read.return_value = json.dumps({
            "private": True,
            "permissions": {"pull": True, "push": False},
        }).encode("utf-8")
        user_resp = mock.MagicMock()
        user_resp.__enter__.return_value.read.return_value = b'{"login":"krishnakumar-hq"}'
        with mock.patch("cloud.github_auth.urllib.request.urlopen", side_effect=[repo_resp, user_resp]):
            sess = check_github_connection("krishnakumar-hq/nebnotes", token_override="tok")
        self.assertFalse(sess.connected)
        self.assertFalse(sess.can_push)
        self.assertIn("permissions.push=false", sess.error)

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


class StaticPublisherTests(unittest.TestCase):
    def test_static_ast_patch_uses_tooling_checkout_for_clean_worktree(self):
        tooling_repo = Path(__file__).resolve().parents[3]
        with tempfile.TemporaryDirectory() as tmp:
            clean_worktree = Path(tmp)
            target_dir = clean_worktree / "shared" / "data"
            target_dir.mkdir(parents=True)
            source = target_dir / "records.ts"
            source.write_text(
                'export const RECORDS = [{ id: "record-1", title: "Before" }];' + chr(10),
                encoding="utf-8",
            )
            result = apply_static_record_patch(
                clean_worktree,
                "shared/data/records.ts",
                {"id": "record-1", "title": "After"},
                mode="update",
                tooling_repo=tooling_repo,
            )
            self.assertTrue(result["ok"])
            self.assertIn("shared/data/records.ts", result["modifiedPaths"])
            self.assertIn('"title": "After"', source.read_text(encoding="utf-8"))

    def test_json_backed_mcq_patch_also_regenerates_and_verifies_answer_key_map(self):
        with tempfile.TemporaryDirectory() as repo_tmp, tempfile.TemporaryDirectory() as tooling_tmp:
            repo = Path(repo_tmp)
            tooling = Path(tooling_tmp)
            record_path = repo / "shared/data/editor-content/mcq.json"
            record_path.parent.mkdir(parents=True)
            (repo / "scripts").mkdir(parents=True)
            (repo / "scripts/generate-mcq-answer-key.ts").write_text("// fixture", encoding="utf-8")
            tsx = tooling / "node_modules/tsx/dist/cli.mjs"
            tsx.parent.mkdir(parents=True)
            tsx.write_text("// workspace-hoisted tsx", encoding="utf-8")
            map_file = repo / "shared/data/mcqAnswerKeyMap.ts"
            record = {"id": "json-mcq-01", "type": "mcq", "correctOptionKey": "B"}

            def fake_generator(args, **kwargs):
                self.assertEqual(Path(args[2]), repo / "scripts/generate-mcq-answer-key.ts")
                map_file.write_text(
                    'export const MCQ_ANSWER_KEY_MAP = {\n  "json-mcq-01": ["b"]\n};\n',
                    encoding="utf-8",
                )
                return mock.MagicMock(returncode=0, stdout="", stderr="")

            with mock.patch("cloud.static_publisher.subprocess.run", side_effect=fake_generator):
                result = apply_static_record_patch(
                    repo,
                    "shared/data/editor-content/mcq.json",
                    record,
                    mode="update",
                    tooling_repo=tooling,
                )

            self.assertIn("shared/data/editor-content/mcq.json", result["modifiedPaths"])
            self.assertIn("shared/data/mcqAnswerKeyMap.ts", result["modifiedPaths"])
            self.assertEqual(json.loads(record_path.read_text(encoding="utf-8"))["id"], "json-mcq-01")

    def test_existing_mcq_keeps_unrelated_intermediate_steps(self):
        existing = {
            "id": "g12-phy-c01-mcq-001",
            "chapterId": "g12-phy-c01",
            "subjectId": "g12-sci-physics",
            "grade": "12",
            "type": "mcq",
            "questionText": "Which quantity is a vector?",
            "marks": 1,
            "difficulty": "medium",
            "intermediateSteps": ["Existing teacher note", "Existing reasoning step"],
            "finalAnswer": "Option B: Velocity",
            "options": [
                {"key": "A", "text": "Speed"},
                {"key": "B", "text": "Velocity"},
                {"key": "C", "text": "Mass"},
                {"key": "D", "text": "Time"},
            ],
            "correctOptionKey": "B",
            "mcqExplanation": "Original explanation",
            "sourceReferences": [{"name": "CDC", "url": "https://example.edu"}],
            "status": "published",
        }
        updated = build_school_mcq_record(
            mcq_id=existing["id"],
            grade="12",
            subject_id="g12-sci-physics",
            chapter_id="g12-phy-c01",
            question_text=existing["questionText"],
            options={"A": "Speed", "B": "Velocity", "C": "Mass", "D": "Time"},
            correct_key="B",
            explanation="Updated MCQ explanation",
            existing_record=existing,
        )
        self.assertEqual(updated["intermediateSteps"], existing["intermediateSteps"])
        self.assertEqual(updated["mcqExplanation"], "Updated MCQ explanation")
        self.assertEqual(updated["sourceReferences"], existing["sourceReferences"])
        self.assertEqual(updated["correctOptionKey"], "B")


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

    def test_d1_media_client_chunked_upload_abort_and_json_delete(self):
        client = D1MediaClient(id_token="secret-token")
        self.assertTrue(client.connected)

        with tempfile.TemporaryDirectory() as tmp:
            png = Path(tmp) / "diagram.png"
            png.write_bytes(b"\x89PNG\r\n\x1a\n" + b"A" * 100)
            calls: list[tuple[str, str, dict, bytes | None]] = []

            def fake_req(method, path, body=None, extra_headers=None, timeout=30):
                hdrs = extra_headers or {}
                calls.append((method, path, hdrs, body))
                action = hdrs.get("x-media-action")
                if action == "init":
                    return {"sessionId": "sess-1", "storageKey": "school/u1/abc-diagram.png", "chunkSizeBytes": 60, "expectedChunks": 2, "quota": {}}
                if action == "chunk":
                    return {"idempotent": False, "chunkIndex": int(hdrs["x-chunk-index"]), "byteLength": len(body or b""), "sha256": hdrs["x-chunk-sha256"]}
                if action == "finalize":
                    return {"attachment": {"storageKey": "school/u1/abc-diagram.png", "url": "/api/media/school/u1/abc-diagram.png", "kind": "image", "size": 108}, "quota": {}}
                if method == "DELETE":
                    return {"success": True, "quota": {}}
                raise AssertionError(f"Unexpected call: {method} {path} {hdrs}")

            client._request_json = fake_req  # type: ignore[method-assign]
            res = client.upload_media(png)
            self.assertTrue(res["uploadedRemotely"])
            self.assertEqual([c[2].get("x-media-action") for c in calls], ["init", "chunk", "chunk", "finalize"])
            self.assertEqual(calls[1][2]["x-chunk-index"], "0")
            self.assertEqual(calls[2][2]["x-chunk-index"], "1")

            del_res = client.delete_media("school/u1/abc-diagram.png")
            self.assertTrue(del_res["success"])
            self.assertEqual(calls[-1][0], "DELETE")
            self.assertEqual(json.loads((calls[-1][3] or b"{}").decode("utf-8")), {"storageKey": "school/u1/abc-diagram.png"})

            # Test abort on chunk failure
            abort_calls: list[str] = []
            def failing_chunk(method, path, body=None, extra_headers=None, timeout=30):
                action = (extra_headers or {}).get("x-media-action", "")
                if action == "init":
                    return {"sessionId": "sess-fail", "storageKey": "k", "chunkSizeBytes": 60, "expectedChunks": 2}
                if action == "chunk":
                    raise MediaApiError("Bad chunk", status=400, code="BAD_CHUNK")
                if action == "abort":
                    abort_calls.append(json.loads((body or b"{}").decode("utf-8"))["sessionId"])
                    return {"aborted": True}
                raise AssertionError(action)

            client._request_json = failing_chunk  # type: ignore[method-assign]
            with self.assertRaises(MediaApiError):
                client.upload_media(png)
            self.assertEqual(abort_calls, ["sess-fail"])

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
