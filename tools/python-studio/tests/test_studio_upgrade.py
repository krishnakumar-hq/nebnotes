"""Comprehensive tests for the upgraded NEB Notes Python Studio modules."""
from __future__ import annotations

import json
import socket
import sys
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import tempfile
import unittest
import zipfile
from pathlib import Path

STUDIO_DIR = Path(__file__).resolve().parents[1]
REPO_ROOT = STUDIO_DIR.parents[1]
if str(STUDIO_DIR) not in sys.path:
    sys.path.insert(0, str(STUDIO_DIR))

from cloud.block_model import (
    BLOCK_TYPES,
    blocks_to_managed_payload,
    blocks_to_markdown,
    duplicate_block,
    is_local_file_path,
    markdown_to_blocks,
    move_block,
    new_block,
    reorder_block,
    stage_block_media,
    upload_staged_media_to_d1,
    validate_blocks_for_publish,
    validate_math_markdown,
)
from cloud.diagnostics import auto_repair_issues, run_full_diagnostics
from cloud.importers import compress_image_preserving_gif, import_docx, import_pdf, import_pptx
from cloud.lesson_workspace import find_lesson_draft, list_lesson_drafts, normalize_content_label, save_private_lesson_mcq_drafts
from cloud.manifest_client import load_local_manifest
from cloud.mcq_importer import parse_mcq_text
from cloud.preview_server import build_preview_server_env, build_preview_urls, find_available_loopback_port, find_existing_preview_port, preview_server_ready
from cloud.studio_updater import backup_studio_and_drafts, read_installed_version
from cloud.static_publisher import collect_static_media_paths, find_tsx_cli, stage_static_media_assets


class LessonWorkspaceTests(unittest.TestCase):
    def test_switching_material_types_restores_separate_drafts_for_same_lesson(self):
        context = {
            "programme": "school",
            "grade": "12",
            "stream": "science",
            "subjectId": "g12-sci-physics",
            "chapterId": "g12-phy-c25",
            "topicTitle": "Earthquake",
            "subtopicTitle": "Magnitude scales",
        }
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            records = [
                {
                    "id": "notes-25",
                    "contentType": "school-notes",
                    "contentLabel": "Chapter notes",
                    "context": context,
                    "title": "Chapter 25",
                    "body": "Full chapter notes with $M_L$.",
                    "updatedAt": "2026-12-20T10:00:00Z",
                },
                {
                    "id": "short-25",
                    "contentType": "school-question",
                    "contentLabel": "Short-answer question",
                    "context": context,
                    "title": "Short answer",
                    "question": "Define magnitude.",
                    "body": "Magnitude measures earthquake size.",
                    "fields": {"type": "sa"},
                    "updatedAt": "2026-12-20T10:01:00Z",
                },
                {
                    "id": "long-25",
                    "contentType": "school-question",
                    "contentLabel": "Long-answer question",
                    "context": context,
                    "title": "Long answer",
                    "question": "Explain magnitude scales.",
                    "body": "Detailed comparison.",
                    "fields": {"type": "la"},
                    "updatedAt": "2026-12-20T10:02:00Z",
                },
            ]
            for record in records:
                (root / (record["id"] + ".json")).write_text(
                    json.dumps(record), encoding="utf-8"
                )

            self.assertEqual(
                find_lesson_draft(root, content_type="school-notes",
                                  content_label="Chapter notes", context=context)["id"],
                "notes-25",
            )
            self.assertEqual(
                find_lesson_draft(root, content_type="school-question",
                                  content_label="Short-answer question", context=context)["id"],
                "short-25",
            )
            self.assertEqual(
                find_lesson_draft(root, content_type="school-question",
                                  content_label="Long-answer question", context=context)["id"],
                "long-25",
            )
            self.assertEqual(len(list_lesson_drafts(root, context)), 3)

    def test_lesson_draft_lookup_does_not_mix_different_topic_or_chapter(self):
        context = {"programme": "school", "grade": "12", "subjectId": "physics",
                   "chapterId": "chapter-25", "topicTitle": "Earthquake"}
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            record = {
                "id": "notes-25", "contentType": "school-notes",
                "contentLabel": "Chapter notes", "context": context,
                "title": "Earthquake", "body": "Notes"
            }
            (root / "notes-25.json").write_text(json.dumps(record), encoding="utf-8")
            self.assertIsNone(find_lesson_draft(
                root, content_type="school-notes", content_label="Chapter notes",
                context={**context, "topicTitle": "Seismic waves"}
            ))
            self.assertIsNone(find_lesson_draft(
                root, content_type="school-notes", content_label="Chapter notes",
                context={**context, "chapterId": "chapter-24"}
            ))

    def test_imported_mcq_batch_is_saved_as_separate_private_drafts_for_one_lesson(self):
        context = {
            "programme": "school",
            "grade": "12",
            "stream": "science",
            "subjectId": "g12-sci-physics",
            "chapterId": "g12-phy-c25",
            "topicTitle": "Earthquake",
            "subtopicTitle": "Magnitude scales",
            "label": "Grade 12 / Physics / Chapter 25",
        }
        parsed = [
            {
                "number": index,
                "question_text": f"What is magnitude item {index}?",
                "options": {"A": "A", "B": "B", "C": "C", "D": "D"},
                "correct_key": "B",
                "explanation": "A checked explanation.",
                "marks": 1,
                "needs_review": False,
                "review_reasons": [],
            }
            for index in range(1, 23)
        ]
        parsed.append({
            "number": 23,
            "question_text": "Which option needs review?",
            "options": {"A": "One", "B": "", "C": "Three", "D": "Four"},
            "correct_key": "",
            "explanation": "",
            "marks": 1,
            "needs_review": True,
            "review_reasons": ["Missing option(s): B", "Answer key is missing or ambiguous"],
        })
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            saved = save_private_lesson_mcq_drafts(root, parsed, context)
            self.assertEqual(len(saved), 23)
            self.assertEqual(len(list_lesson_drafts(root, context)), 23)
            self.assertTrue(all(item["contentType"] == "school-mcq-draft" for item in saved))
            self.assertTrue(all(item["context"]["chapterId"] == "g12-phy-c25" for item in saved))
            self.assertTrue(all(item["context"]["topicTitle"] == "Earthquake" for item in saved))
            self.assertEqual(saved[-1]["status"], "needs_review")
            self.assertEqual(saved[-1]["fields"]["correctOptionKey"], "")
            self.assertTrue(saved[-1]["fields"]["needsReview"])
            self.assertFalse(any(item["contentType"] != "school-mcq-draft" for item in saved))

    def test_private_mcq_batch_rejects_missing_lesson_destination(self):
        with tempfile.TemporaryDirectory() as temp:
            with self.assertRaisesRegex(ValueError, "valid Grade, subject and chapter"):
                save_private_lesson_mcq_drafts(
                    Path(temp),
                    [{"question_text": "Question", "options": {"A": "1", "B": "2", "C": "3", "D": "4"}, "correct_key": "A"}],
                    {"programme": "school", "grade": "12"},
                )

    def test_private_mcq_draft_update_reuses_same_id_without_duplicate_file(self):
        context = {
            "programme": "school", "grade": "12", "stream": "science",
            "subjectId": "g12-sci-physics", "chapterId": "g12-phy-c25",
            "topicTitle": "Earthquake",
        }
        item = {
            "question_text": "What does magnitude measure?",
            "options": {"A": "Distance", "B": "Size", "C": "Depth", "D": "Time"},
            "correct_key": "B",
            "explanation": "Magnitude is a measure of earthquake size.",
            "marks": 1,
        }
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            first = save_private_lesson_mcq_drafts(root, [item], context)[0]
            second = save_private_lesson_mcq_drafts(
                root, [{**item, "explanation": "Updated explanation."}], context,
                draft_ids=[first["id"]],
            )[0]
            files = list(root.glob("draft-mcq-*.json"))
            self.assertEqual(first["id"], second["id"])
            self.assertEqual(len(files), 1)
            stored = json.loads(files[0].read_text(encoding="utf-8"))
            self.assertEqual(stored["fields"]["mcqExplanation"], "Updated explanation.")

    def test_mcq_material_uses_clear_private_draft_label(self):
        mcq = {"contentType": "school-mcq-draft", "contentLabel": "MCQ — draft only (answer-key security gate)"}
        self.assertEqual(normalize_content_label(mcq), "Multiple-choice question (private draft)")

    def test_legacy_short_long_label_is_mapped_using_saved_question_type(self):
        short = {"contentLabel": "Short / long answer", "fields": {"type": "sa"}}
        long = {"contentLabel": "Short / long answer", "fields": {"type": "la"}}
        self.assertEqual(normalize_content_label(short), "Short-answer question")
        self.assertEqual(normalize_content_label(long), "Long-answer question")


class PreviewServerTests(unittest.TestCase):
    def test_existing_preview_server_detection_accepts_only_next_loopback_message(self):
        output = """
Another next dev server is already running.

You can access the existing server at http://127.0.0.1:61384,
or run taskkill /PID 17800 /F to stop it and start a new one.
"""
        self.assertEqual(find_existing_preview_port(output), 61384)
        self.assertIsNone(
            find_existing_preview_port("You can access the existing server at http://localhost:61384")
        )
        self.assertIsNone(
            find_existing_preview_port("You can access the existing server at http://127.0.0.1:70000")
        )
        self.assertIsNone(find_existing_preview_port("No existing server was reported."))

    def test_preview_urls_use_ipv4_loopback_and_validate_preview_id(self):
        page, draft = build_preview_urls(43127, "a" * 32)
        self.assertEqual(page, "http://127.0.0.1:43127/editor-preview?id=" + ("a" * 32))
        self.assertEqual(draft, "http://127.0.0.1:43127/__editor-preview/" + ("a" * 32) + ".json")
        with self.assertRaises(ValueError):
            build_preview_urls(3000, "invalid")
        with self.assertRaises(ValueError):
            build_preview_urls(70000, "a" * 32)

    def test_preview_server_environment_isolated_from_normal_next_build_directory(self):
        environment = build_preview_server_env({"PATH": "test-path", "NODE_ENV": "development"})
        self.assertEqual(environment["NEBNOTES_PYTHON_STUDIO_PREVIEW"], "1")
        self.assertEqual(environment["PATH"], "test-path")
        self.assertEqual(environment["NODE_ENV"], "development")

    def test_preview_port_is_available_on_loopback(self):
        port = find_available_loopback_port()
        self.assertGreaterEqual(port, 1)
        self.assertLessEqual(port, 65535)
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as listener:
            listener.bind(("127.0.0.1", port))

    def test_preview_ready_requires_real_page_and_matching_draft_json(self):
        preview_id = "b" * 32
        payload = json.dumps({"id": preview_id, "title": "Preview fixture"}).encode("utf-8")

        class Handler(BaseHTTPRequestHandler):
            def do_GET(self):
                if self.path == "/editor-preview?id=" + preview_id:
                    body = b"<!doctype html><html><body><div id='__next'>ready</div></body></html>"
                    self.send_response(200)
                    self.send_header("Content-Type", "text/html; charset=utf-8")
                elif self.path == "/__editor-preview/" + preview_id + ".json":
                    body = payload
                    self.send_response(200)
                    self.send_header("Content-Type", "application/json")
                else:
                    body = b"not found"
                    self.send_response(404)
                    self.send_header("Content-Type", "text/plain")
                self.end_headers()
                self.wfile.write(body)

            def log_message(self, _format, *_args):
                return

        server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        thread = threading.Thread(target=server.serve_forever, daemon=True)
        thread.start()
        try:
            page, draft = build_preview_urls(server.server_port, preview_id)
            self.assertTrue(preview_server_ready(page, draft, preview_id))
            self.assertFalse(preview_server_ready(page, draft, "c" * 32))
            self.assertFalse(preview_server_ready(page, draft + ".missing", preview_id))
        finally:
            server.shutdown()
            server.server_close()
            thread.join(timeout=2)


    def test_parser_accepts_common_question_option_and_answer_key_formats(self):
        source = """
Q1: Which force changes the direction of motion?
Option A: Friction
(B) Normal reaction
C. Gravity
D) Magnetism
Answer Key: (C).
Explanation: Gravity can change the direction of motion.

Question 2: Which wave is longitudinal?
(A) Sound
B) Light
C: Radio
D. X-ray
Correct answer is (A).
"""
        parsed = parse_mcq_text(source)
        self.assertEqual(len(parsed), 2)
        self.assertFalse(parsed[0].needs_review)
        self.assertEqual(parsed[0].options, {
            "A": "Friction", "B": "Normal reaction", "C": "Gravity", "D": "Magnetism"
        })
        self.assertEqual(parsed[0].correct_key, "C")
        self.assertFalse(parsed[1].needs_review)
        self.assertEqual(parsed[1].correct_key, "A")
        self.assertEqual(parsed[1].options["A"], "Sound")

    def test_parser_flags_conflicting_answer_keys_without_overwriting_first(self):
        source = "1. Choose the correct value.\nA) One\nB) Two\nC) Three\nD) Four\nAnswer: B\nCorrect answer: C"
        parsed = parse_mcq_text(source)
        self.assertEqual(len(parsed), 1)
        self.assertTrue(parsed[0].needs_review)
        self.assertEqual(parsed[0].correct_key, "B")
        self.assertIn("Multiple conflicting answer keys found", parsed[0].review_reasons)

    def test_tsx_lookup_finds_workspace_hoisted_cli_and_legacy_fallback(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            root_cli = root / "node_modules" / "tsx" / "dist" / "cli.mjs"
            root_cli.parent.mkdir(parents=True)
            root_cli.write_text("// root-hoisted tsx", encoding="utf-8")
            web_cli = root / "web" / "node_modules" / "tsx" / "dist" / "cli.mjs"
            web_cli.parent.mkdir(parents=True)
            web_cli.write_text("// legacy web-local tsx", encoding="utf-8")
            self.assertEqual(find_tsx_cli(root), root_cli)
            root_cli.unlink()
            self.assertEqual(find_tsx_cli(root), web_cli)

    def test_legacy_universal_studio_launcher_forwards_to_canonical_app(self):
        launcher = REPO_ROOT / "scripts" / "Launch_NEbNotes_Universal_Content_Studio.bat"
        source = launcher.read_text(encoding="utf-8")
        self.assertIn("RUN_PYTHON_STUDIO.bat", source)
        self.assertNotIn("nebnotes_universal_content_studio.py", source)

class OrderedBlockModelTests(unittest.TestCase):
    def test_static_record_media_assets_are_copied_into_clean_pr_worktree(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            source_repo = root / "source"
            worktree = root / "worktree"
            image_rel = "images/editor-content/lesson-figure.png"
            pdf_rel = "documents/editor-content/lesson-handout.pdf"
            for rel, payload in ((image_rel, b"PNG fixture"), (pdf_rel, b"PDF fixture")):
                source = source_repo / "web" / "public" / rel
                source.parent.mkdir(parents=True, exist_ok=True)
                source.write_bytes(payload)

            record = {
                "id": "static-record-1",
                "body": f"![Figure](/{image_rel})\\n\\n@[pdf](/{pdf_rel}|Handout)",
                "fields": {"posterUrl": f"/{image_rel}"},
            }
            refs = collect_static_media_paths(record)
            self.assertEqual(refs, sorted([image_rel, pdf_rel]))
            self.assertEqual(
                collect_static_media_paths({"link": "https://example.edu/images/external.png"}),
                [],
            )

            staged = stage_static_media_assets(source_repo, worktree, record)
            self.assertEqual(staged, sorted(["web/public/" + image_rel, "web/public/" + pdf_rel]))
            self.assertEqual((worktree / "web" / "public" / image_rel).read_bytes(), b"PNG fixture")
            self.assertEqual((worktree / "web" / "public" / pdf_rel).read_bytes(), b"PDF fixture")

    def test_static_media_staging_rejects_missing_or_traversal_paths(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            with self.assertRaises(FileNotFoundError):
                stage_static_media_assets(root / "source", root / "worktree", {
                    "body": "![missing](/images/editor-content/missing.png)",
                })
            with self.assertRaises(ValueError):
                collect_static_media_paths({"body": "![unsafe](/images/../../outside.txt)"})

    def test_all_15_block_types_serialize_and_preserve_order(self):
        self.assertEqual(len(BLOCK_TYPES), 15)
        blocks = [
            new_block("heading", level=2, text="25.1 Earthquake"),
            new_block("paragraph", text="Seismic waves travel through Earth."),
            new_block("equation", latex=r"v = f \lambda", caption="Wave speed"),
            new_block("list", ordered=True, items=["Primary waves", "Secondary waves"]),
            new_block("table", headers=["Wave", "Speed"], rows=[["P-wave", "Fast"], ["S-wave", "Medium"]]),
            new_block("image", src="/images/editor-content/wave.png", caption="Wave diagram", alt="Seismic wave"),
            new_block("diagram", diagramCode="graph LR; A-->B", caption="Flow"),
            new_block("pdf", src="/api/media/notes.pdf", title="Lecture PDF"),
            new_block("pptx", src="/api/media/slides.pptx", title="Slides"),
            new_block("docx", src="/api/media/worksheet.docx", title="Worksheet"),
            new_block("audio", src="/api/media/audio.mp3", title="Audio Summary"),
            new_block("video", src="https://youtu.be/dQw4w9WgXcQ", title="Video Lesson"),
            new_block("link", url="https://neb.gov.np", title="NEB Portal", description="Official site"),
            new_block("code", language="python", code="print('NEB')"),
            new_block("callout", variant="important", title="Exam Tip", text="Always include SI units."),
        ]
        md = blocks_to_markdown(blocks)
        self.assertIn("## 25.1 Earthquake", md)
        self.assertIn("$$\nv = f \\lambda\n$$", md)
        self.assertIn("| Wave | Speed |", md)
        self.assertIn("![Seismic wave](/images/editor-content/wave.png)", md)
        self.assertIn("@[pdf](/api/media/notes.pdf|Lecture PDF)", md)
        self.assertIn("@[slides](/api/media/slides.pptx|Slides)", md)
        self.assertIn("@[docx](/api/media/worksheet.docx|Worksheet)", md)
        self.assertIn("@[audio](/api/media/audio.mp3|Audio Summary)", md)
        self.assertIn("@[video](https://youtu.be/dQw4w9WgXcQ|Video Lesson)", md)
        self.assertIn("```python\nprint('NEB')\n```", md)

        # Ordering operations
        moved, idx = move_block(blocks, 0, 1)
        self.assertEqual(idx, 1)
        self.assertEqual(moved[1]["type"], "heading")

        reordered = reorder_block(blocks, 0, 3)
        self.assertEqual(reordered[3]["type"], "heading")

        duped, didx = duplicate_block(blocks, 0)
        self.assertEqual(didx, 1)
        self.assertEqual(len(duped), len(blocks) + 1)
        self.assertNotEqual(duped[0]["id"], duped[1]["id"])

    def test_markdown_round_trip_and_managed_payload(self):
        sample_md = "## Heading\n\nParagraph text.\n\n$$\nE = mc^2\n$$\n\n![Figure](/images/editor-content/fig.png)\n\n@[pdf](/api/media/n.pdf|Notes)"
        parsed = markdown_to_blocks(sample_md)
        types = [b["type"] for b in parsed]
        self.assertEqual(types, ["heading", "paragraph", "equation", "image", "pdf"])

        body, mblocks, matts = blocks_to_managed_payload(parsed)
        self.assertIn("E = mc^2", body)
        self.assertEqual(len(matts), 2)
        self.assertEqual([b["type"] for b in mblocks], ["text", "attachment", "attachment"])

    def test_markdown_heading_emphasis_normalizes_in_visual_block_round_trip(self):
        source = (
            "# **Chapter 25: Recent Trends in Physics**\n\n"
            "## **25.1 Earthquake**\n\n"
            "### **25.1.1 Introduction**\n\n"
            "**1. Focus or Hypocentre**\n\n"
            "The **focus** is the point where an earthquake originates."
        )
        parsed = markdown_to_blocks(source)
        headings = [
            (block["level"], block["text"])
            for block in parsed
            if block["type"] == "heading"
        ]
        self.assertEqual(
            headings,
            [
                (1, "Chapter 25: Recent Trends in Physics"),
                (2, "25.1 Earthquake"),
                (3, "25.1.1 Introduction"),
                (4, "1. Focus or Hypocentre"),
            ],
        )

        canonical = blocks_to_markdown(parsed)
        self.assertIn("# Chapter 25: Recent Trends in Physics", canonical)
        self.assertIn("## 25.1 Earthquake", canonical)
        self.assertIn("### 25.1.1 Introduction", canonical)
        self.assertIn("#### 1. Focus or Hypocentre", canonical)
        self.assertNotIn("**Chapter 25", canonical)
        self.assertNotIn("**25.1 Earthquake", canonical)
        self.assertNotIn("**1. Focus", canonical)
        self.assertIn("The **focus** is the point", canonical)

        reparsed = markdown_to_blocks(canonical)
        reparsed_headings = [
            (block["level"], block["text"])
            for block in reparsed
            if block["type"] == "heading"
        ]
        self.assertEqual(reparsed_headings, headings)

    def test_math_preflight_rejects_broken_latex_and_accepts_valid_inline_and_display_math(self):
        valid = (
            "Heading with inline math $M_L$ and $m_b$.\n\n"
            "$$\n"
            r"\frac{A_2}{A_1}=10^{M_2-M_1}" + "\n"
            "$$\n\n"
            r"$1\,\text{nm}=10^{-9}\,\text{m}$"
        )
        self.assertEqual(validate_math_markdown(valid), [])

        invalid = (
            "Amplitude ratio:\n\n"
            "$$" + "\\" + "\n"
            r"\frac=10^" + "\\" + "\n$$\n\n"
            "$$\n"
            r"\boxed=100}" + "\n"
            r"\=10^3" + "\n$$"
        )
        issues = validate_math_markdown(invalid)
        self.assertTrue(any("extra backslash" in issue or "single backslash" in issue for issue in issues), issues)
        self.assertTrue(any(r"\frac" in issue and "braced argument" in issue for issue in issues), issues)
        self.assertTrue(any(r"\boxed" in issue and "braced argument" in issue for issue in issues), issues)
        self.assertTrue(any("unmatched closing brace" in issue for issue in issues), issues)
        self.assertTrue(any(r"\=" in issue for issue in issues), issues)

        parsed = markdown_to_blocks(invalid)
        publish_issues = validate_blocks_for_publish(parsed)
        self.assertTrue(any(issue.startswith("Math formatting:") for issue in publish_issues), publish_issues)

    def test_bold_outline_headings_nest_beneath_their_parent_and_keep_answer_labels_as_text(self):
        source = (
            "## **25.1 Earthquake**\n\n"
            "#### **Important Magnitude Scales**\n\n"
            "**1. Richter Magnitude ($M_L$)**\n\n"
            "**Answer:**\n\n"
            "The local magnitude scale uses recorded seismic waves."
        )
        parsed = markdown_to_blocks(source)
        headings = [(item["level"], item["text"]) for item in parsed if item["type"] == "heading"]
        self.assertEqual(
            headings,
            [
                (2, "25.1 Earthquake"),
                (4, "Important Magnitude Scales"),
                (5, "1. Richter Magnitude ($M_L$)"),
            ],
        )
        canonical = blocks_to_markdown(parsed)
        self.assertIn("**Answer:**", canonical)
        self.assertNotIn("##### Answer:", canonical)

    def test_windows_or_local_paths_are_blocked_until_staged_and_uploaded(self):
        local_blocks = [
            new_block("pdf", src=r"C:\Users\teacher\notes.pdf", title="Notes"),
            new_block("image", src=r"C:\Users\teacher\fig.png", caption="Figure"),
        ]
        self.assertTrue(is_local_file_path(r"C:\Users\teacher\notes.pdf"))
        errs = validate_blocks_for_publish(local_blocks)
        self.assertEqual(len(errs), 2)
        with self.assertRaises(ValueError):
            blocks_to_managed_payload(local_blocks)

    def test_stage_block_media_and_d1_upload_preserve_order_and_never_leak_local_paths(self):
        from PIL import Image
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            src_dir = root / "teacher_files"
            src_dir.mkdir()
            pdf_file = src_dir / "lecture.pdf"
            pdf_file.write_bytes(b"%PDF-1.4\n%fake")
            gif_file = src_dir / "anim.gif"
            f1 = Image.new("RGB", (8, 8), (255, 0, 0))
            f2 = Image.new("RGB", (8, 8), (0, 0, 255))
            f1.save(gif_file, save_all=True, append_images=[f2], duration=100, loop=0)

            blocks = [
                new_block("heading", level=2, text="Chapter 1"),
                new_block("pdf", src=str(pdf_file), title="Lecture"),
                new_block("image", src=str(gif_file), caption="Animated", alt="Animated"),
            ]
            staged = stage_block_media(blocks, repo_root=root, target_mode="github")
            self.assertEqual([b["type"] for b in staged], ["heading", "pdf", "image"])
            self.assertTrue(staged[1]["src"].startswith("/documents/editor-content/"))
            self.assertTrue(staged[2]["src"].startswith("/images/editor-content/"))
            self.assertEqual(validate_blocks_for_publish(staged), [])
            # Original files preserved
            self.assertTrue(pdf_file.is_file())
            self.assertTrue(gif_file.is_file())

            # Verify D1 upload path conversion
            class FakeMediaClient:
                connected = True
                def upload_media(self, path: Path):
                    key = f"school/1234567890/{'a' * 36}-{path.name}"
                    return {
                        "attachment": {
                            "url": f"/api/media/{key}",
                            "storageKey": key,
                            "contentType": "application/pdf" if path.suffix == ".pdf" else "image/gif",
                            "size": path.stat().st_size,
                        },
                        "uploadedRemotely": True,
                    }

            d1_staged = stage_block_media(
                blocks, repo_root=root, target_mode="d1", media_client=FakeMediaClient(), scope="school"
            )
            self.assertTrue(all(b["src"].startswith("/api/media/school/1234567890/") for b in d1_staged if b["type"] in {"pdf", "image"}))
            self.assertEqual(validate_blocks_for_publish(d1_staged), [])

            md = blocks_to_markdown(staged)
            d1_md, d1_atts = upload_staged_media_to_d1(md, repo_root=root, media_client=FakeMediaClient(), scope="school")
            self.assertIn("/api/media/school/1234567890/", d1_md)
            self.assertNotIn("C:\\", d1_md)
            self.assertEqual(len(d1_atts), 2)
            self.assertTrue(all(a["storageKey"].startswith("school/1234567890/") for a in d1_atts))
            self.assertTrue(all(a["url"].startswith("/api/media/school/1234567890/") for a in d1_atts))


class ImporterTests(unittest.TestCase):
    def test_docx_import_extracts_headings_paragraphs_tables_and_images(self):
        with tempfile.TemporaryDirectory() as tmp:
            tdir = Path(tmp)
            docx_path = tdir / "sample.docx"
            doc_xml = (
                '<?xml version="1.0" encoding="UTF-8"?>'
                '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                '<w:body>'
                '<w:p><w:pPr><w:pStyle w:val="Heading1"/></w:pPr><w:r><w:t>Unit 1: Mechanics</w:t></w:r></w:p>'
                '<w:p><w:r><w:t>Force equals mass times acceleration.</w:t></w:r></w:p>'
                '<w:tbl><w:tr><w:tc><w:p><w:r><w:t>Quantity</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>Unit</w:t></w:r></w:p></w:tc></w:tr>'
                '<w:tr><w:tc><w:p><w:r><w:t>Force</w:t></w:r></w:p></w:tc><w:tc><w:p><w:r><w:t>Newton</w:t></w:r></w:p></w:tc></w:tr></w:tbl>'
                '</w:body></w:document>'
            )
            with zipfile.ZipFile(docx_path, "w") as zf:
                zf.writestr("[Content_Types].xml", "<Types/>")
                zf.writestr("word/document.xml", doc_xml)
                zf.writestr("word/media/image1.png", b"\x89PNG\r\n\x1a\nfake")

            report = import_docx(docx_path, media_out_dir=tdir / "out")
            self.assertTrue(report.ok)
            self.assertTrue(report.text_extracted)
            self.assertEqual(report.images_extracted, 1)
            self.assertTrue(report.original_preserved)
            types = [b["type"] for b in report.blocks]
            self.assertIn("docx", types)
            self.assertIn("heading", types)
            self.assertIn("paragraph", types)
            self.assertIn("table", types)
            self.assertIn("image", types)

    def test_pptx_import_preserves_slide_order_and_images(self):
        with tempfile.TemporaryDirectory() as tmp:
            tdir = Path(tmp)
            pptx_path = tdir / "deck.pptx"
            slide1 = '<p:sld xmlns:p="urn:p" xmlns:a="urn:a"><p:cSld><p:spTree><p:sp><p:txBody><a:p><a:r><a:t>Slide One Title</a:t></a:r></a:p><a:p><a:r><a:t>Point A</a:t></a:r></a:p></p:txBody></p:sp></p:spTree></p:cSld></p:sld>'
            slide2 = '<p:sld xmlns:p="urn:p" xmlns:a="urn:a"><p:cSld><p:spTree><p:sp><p:txBody><a:p><a:r><a:t>Slide Two Title</a:t></a:r></a:p></p:txBody></p:sp></p:spTree></p:cSld></p:sld>'
            with zipfile.ZipFile(pptx_path, "w") as zf:
                zf.writestr("[Content_Types].xml", "<Types/>")
                zf.writestr("ppt/slides/slide1.xml", slide1)
                zf.writestr("ppt/slides/slide2.xml", slide2)
                zf.writestr("ppt/media/img1.jpg", b"\xff\xd8\xff\xe0fake")

            report = import_pptx(pptx_path, media_out_dir=tdir / "out")
            self.assertTrue(report.ok)
            self.assertEqual(report.total_units, 2)
            self.assertTrue(report.text_extracted)
            self.assertEqual(report.images_extracted, 1)
            headings = [b["text"] for b in report.blocks if b["type"] == "heading"]
            self.assertEqual(headings, ["Slide 1: Slide One Title", "Slide 2: Slide Two Title"])

    def test_pdf_import_rejects_invalid_signature_and_handles_minimal_pdf(self):
        with tempfile.TemporaryDirectory() as tmp:
            bad = Path(tmp) / "fake.pdf"
            bad.write_text("not a pdf", encoding="utf-8")
            rep_bad = import_pdf(bad)
            self.assertFalse(rep_bad.ok)

            minimal_pdf = Path(tmp) / "blank.pdf"
            # Minimal valid PDF with 1 empty page
            from pypdf import PdfWriter
            writer = PdfWriter()
            writer.add_blank_page(width=200, height=200)
            with minimal_pdf.open("wb") as fh:
                writer.write(fh)
            rep_blank = import_pdf(minimal_pdf)
            self.assertTrue(rep_blank.ok)
            self.assertTrue(rep_blank.original_preserved)
            self.assertEqual(rep_blank.empty_units, [1])
            self.assertTrue(rep_blank.needs_ocr)

    def test_animated_gif_is_preserved_untouched(self):
        from PIL import Image
        with tempfile.TemporaryDirectory() as tmp:
            src = Path(tmp) / "anim.gif"
            dest = Path(tmp) / "out.gif"
            f1 = Image.new("RGB", (10, 10), (255, 0, 0))
            f2 = Image.new("RGB", (10, 10), (0, 255, 0))
            f1.save(src, save_all=True, append_images=[f2], duration=100, loop=0)
            res = compress_image_preserving_gif(src, dest)
            self.assertTrue(res["animated"])
            self.assertTrue(res["preserved_original"])
            self.assertEqual(src.read_bytes(), dest.read_bytes())


class McqImporterTests(unittest.TestCase):
    def test_deterministic_mcq_parsing_and_missing_key_flagging(self):
        text = """
1. What is the SI unit of force?
A) Joule
B) Newton
C) Watt
D) Pascal
Answer: B
Explanation: Force = mass * acceleration, measured in Newtons.

2. Which wave is longitudinal?
A) Light wave
B) Radio wave
C) Sound wave
D) X-ray
"""
        parsed = parse_mcq_text(text)
        self.assertEqual(len(parsed), 2)
        self.assertFalse(parsed[0].needs_review)
        self.assertEqual(parsed[0].correct_key, "B")
        self.assertIn("Newtons", parsed[0].explanation)
        self.assertTrue(parsed[1].needs_review)
        self.assertEqual(parsed[1].correct_key, "")


class ManifestDiagnosticsUpdaterTests(unittest.TestCase):
    def test_manifest_loaded_and_diagnostics_and_backup_run(self):
        manifest = load_local_manifest(REPO_ROOT)
        self.assertIsNotNone(manifest)
        self.assertGreater(len(manifest["subjects"]), 50)
        self.assertGreater(len(manifest["chapters"]), 300)
        self.assertEqual(read_installed_version(STUDIO_DIR), "2.3.0")

        with tempfile.TemporaryDirectory() as tmp:
            draft_dir = Path(tmp) / "drafts"
            draft_dir.mkdir()
            (draft_dir / "bad.json").write_text("{broken", encoding="utf-8")
            rep = run_full_diagnostics(
                repo=REPO_ROOT,
                studio_dir=STUDIO_DIR,
                draft_root=draft_dir,
                website_url="https://nebnotes.pages.dev",
                admin_connected=False,
                github_connected=False,
            )
            self.assertTrue(any(c.key == "website_manifest" and c.ok for c in rep.checks))
            self.assertTrue(any(c.key == "local_drafts" and not c.ok for c in rep.checks))

            actions = auto_repair_issues(REPO_ROOT, STUDIO_DIR, draft_dir)
            self.assertTrue(any("quarantine" in a.lower() for a in actions))
            bdir = backup_studio_and_drafts(STUDIO_DIR, draft_dir)
            self.assertTrue(bdir.is_dir())


if __name__ == "__main__":
    unittest.main()
