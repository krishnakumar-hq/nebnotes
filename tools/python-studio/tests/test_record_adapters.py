from __future__ import annotations

import json
import sys
import unittest
from pathlib import Path

STUDIO_DIR = Path(__file__).resolve().parents[1]
if str(STUDIO_DIR) not in sys.path:
    sys.path.insert(0, str(STUDIO_DIR))

from cloud.record_adapters import (
    SourceRecordAdapter,
    decode_d1_bachelor_row,
    decode_d1_calendar_row,
    decode_d1_site_content_row,
)


class RecordAdapterTests(unittest.TestCase):
    def test_school_d1_snake_case_json_fields_are_decoded(self):
        row = {
            "id": "school-note-1",
            "content_type": "note",
            "destination_type": "chapter",
            "destination_id": "g12-phy-c01",
            "title": "Motion",
            "summary": "Summary",
            "body": "Text",
            "status": "published",
            "version": 3,
            "metadata_json": json.dumps({"topic": "Kinematics"}),
            "attachments_json": json.dumps([{"url": "/a.pdf"}]),
            "blocks_json": json.dumps([{"type": "text", "text": "Text"}]),
        }
        decoded = decode_d1_site_content_row(row)
        self.assertEqual(decoded["metadata"]["topic"], "Kinematics")
        self.assertEqual(decoded["attachments"][0]["url"], "/a.pdf")
        self.assertEqual(decoded["blocks"][0]["type"], "text")
        self.assertEqual(decoded["version"], 3)

    def test_bachelor_row_preserves_nested_questions_attachments_and_blocks(self):
        row = {
            "id": "csit-resource-1",
            "programme_id": "csit",
            "curriculum_profile_id": "csit-2079-grading",
            "semester_number": 1,
            "course_id": "csit-2079-csc116",
            "unit_id": "csc116-unit-1",
            "unit_number": 1,
            "resource_type": "notes",
            "title": "Number Systems",
            "content": "Binary",
            "questions_json": json.dumps([{"id": "q1", "options": ["0", "1"], "correctIndex": 1}]),
            "attachments_json": json.dumps([{"url": "/handout.pdf"}]),
            "blocks_json": json.dumps([{"type": "text", "text": "Intro"}, {"type": "media"}]),
            "version": 4,
            "status": "published",
            "source": "cloudflare-d1",
        }
        decoded = decode_d1_bachelor_row(row)
        adapter = SourceRecordAdapter.from_fetched(
            {"id": decoded["id"], "contentType": "csit:notes", "source": "cloudflare-d1"},
            decoded,
        )
        payload = adapter.build_bachelor_payload(title="Updated Number Systems", content="Updated text")
        self.assertEqual(payload["title"], "Updated Number Systems")
        self.assertEqual(payload["questions"], row_questions := json.loads(row["questions_json"]))
        self.assertEqual(payload["attachments"], json.loads(row["attachments_json"]))
        self.assertEqual(payload["blocks"], json.loads(row["blocks_json"]))
        self.assertEqual(payload["version"], 4)
        self.assertEqual(row_questions[0]["correctIndex"], 1)

    def test_calendar_adapter_preserves_fields_and_version(self):
        row = {
            "id": "event-1",
            "title": "Board examination",
            "nepali_title": "परीक्षा",
            "description": "Description",
            "category": "Board Examinations",
            "date_iso": "2026-12-22",
            "end_date_iso": "2026-12-23",
            "date_bs": "२०८३",
            "applicable_grade": "Grade 12",
            "scope": "Nationwide",
            "official_source": "NEB",
            "source_url": "https://neb.gov.np",
            "last_verified_date": "2026-12-18",
            "verification_status": "official",
            "status": "published",
            "version": 2,
        }
        decoded = decode_d1_calendar_row(row)
        adapter = SourceRecordAdapter.from_fetched(
            {"id": "event-1", "contentType": "calendar", "source": "cloudflare-d1"},
            decoded,
        )
        payload = adapter.build_calendar_payload({"title": "Updated exam"})
        self.assertEqual(payload["title"], "Updated exam")
        self.assertEqual(payload["nepaliTitle"], "परीक्षा")
        self.assertEqual(payload["endDateIso"], "2026-12-23")
        self.assertEqual(payload["sourceUrl"], "https://neb.gov.np")
        self.assertEqual(payload["version"], 2)

    def test_static_record_snapshot_and_update_preserve_unrelated_fields(self):
        original = {
            "id": "static-note-1",
            "title": "Old title",
            "summary": "Summary",
            "lessonText": "Old body",
            "sections": [{"heading": "Formulae", "content": "E=mc^2"}],
            "definitions": [{"term": "Force", "definition": "Mass times acceleration"}],
        }
        adapter = SourceRecordAdapter.from_fetched(
            {"id": "static-note-1", "contentType": "note", "source": "static", "sourcePath": "shared/data/editor-content/note.json"},
            original,
        )
        adapter.working_record["sections"][0]["content"] = "mutated working copy"
        updated = adapter.build_static_record_update(title="New title", body="New body")
        self.assertEqual(adapter.original_snapshot["sections"][0]["content"], "E=mc^2")
        self.assertEqual(updated["title"], "New title")
        self.assertEqual(updated["lessonText"], "New body")
        self.assertEqual(updated["definitions"][0]["term"], "Force")
        self.assertEqual(updated["sections"][0]["content"], "E=mc^2")

    def test_save_routes_are_source_aware(self):
        school = SourceRecordAdapter.from_fetched(
            {"id": "d1-school-1", "contentType": "note", "source": "cloudflare-d1"},
            {"id": "d1-school-1", "contentType": "note", "destinationType": "chapter", "destinationId": "g12-phy-c01"},
        )
        calendar = SourceRecordAdapter.from_fetched(
            {"id": "calendar-1", "contentType": "calendar", "source": "cloudflare-d1"},
            {"id": "calendar-1", "dateIso": "2026-12-22", "verificationStatus": "official"},
        )
        static = SourceRecordAdapter.from_fetched(
            {"id": "static-1", "contentType": "note", "source": "static"},
            {"id": "static-1", "title": "Legacy"},
        )
        self.assertEqual(school.save_route, "site-content")
        self.assertEqual(calendar.save_route, "calendar-events")
        self.assertEqual(static.save_route, "static-pr")

    def test_static_and_legacy_csit_records_never_route_to_d1(self):
        record = {
            "id": "csit-static-1",
            "programmeId": "csit",
            "curriculumProfileId": "csit-2079-grading",
            "semesterNumber": 1,
            "courseId": "csit-2079-csc116",
            "unitId": "csc116-unit-1",
            "unitNumber": 1,
            "resourceType": "notes",
            "title": "Static Number Systems",
            "content": "Binary and hexadecimal",
            "questions": [{"id": "q1"}],
            "attachments": [{"url": "/handout.pdf"}],
            "blocks": [{"type": "text", "text": "Preserve"}],
        }
        static = SourceRecordAdapter.from_fetched(
            {"id": record["id"], "contentType": "csit:notes", "source": "static"},
            record,
        )
        server_static = SourceRecordAdapter.from_fetched(
            {"id": record["id"], "contentType": "csit:notes", "source": "server-static"},
            record,
        )
        legacy = SourceRecordAdapter.from_fetched(
            {"id": record["id"], "contentType": "csit:notes", "source": "legacy-firestore"},
            record,
        )
        self.assertEqual(static.save_route, "static-pr")
        self.assertEqual(server_static.save_route, "static-pr")
        self.assertEqual(legacy.save_route, "read-only")
        self.assertEqual(static.display_text(), record["content"])
        updated = static.build_static_record_update(title="Updated", body="Updated content")
        self.assertEqual(updated["content"], "Updated content")
        self.assertEqual(updated["questions"], record["questions"])
        self.assertEqual(updated["attachments"], record["attachments"])
        self.assertEqual(updated["blocks"], record["blocks"])
        with self.assertRaisesRegex(ValueError, "refusing a D1 write"):
            static.build_bachelor_payload(title="Should not write")

    def test_static_notice_and_result_records_keep_structured_fields_for_pr_updates(self):
        notice = {
            "id": "notice-static-1",
            "slug": "exam-schedule",
            "title": "Old examination schedule",
            "summary": "Original notice summary",
            "details": "Original notice details",
            "category": "NEB Notices",
            "audience": "students",
            "publishedAtBS": "२०८३",
            "publishedAtAD": "December 2026",
            "publishedAtISO": "2026-12-19T00:00:00+05:45",
            "image": "/notices/exam.png",
            "source": "NEB",
            "sourceUrl": "https://neb.gov.np",
            "attachmentUrl": "/documents/exam.pdf",
            "pinned": True,
            "status": "active",
        }
        notice_adapter = SourceRecordAdapter.from_fetched(
            {"id": notice["id"], "contentType": "notice", "source": "static"},
            notice,
        )
        self.assertEqual(notice_adapter.save_route, "static-pr")
        self.assertEqual(notice_adapter.display_text(), notice["details"])
        notice_update = notice_adapter.build_static_record_update(
            title="Updated schedule",
            summary="Updated summary",
            body="Updated notice details",
        )
        self.assertEqual(notice_update["title"], "Updated schedule")
        self.assertEqual(notice_update["details"], "Updated notice details")
        self.assertEqual(notice_update["image"], notice["image"])
        self.assertEqual(notice_update["sourceUrl"], notice["sourceUrl"])
        self.assertEqual(notice_update["attachmentUrl"], notice["attachmentUrl"])
        self.assertEqual(notice_update["pinned"], True)

        result = {
            "id": "result-static-1",
            "title": "NEB Grade 12 Results",
            "grade": "12",
            "publicationStatus": "Scheduled Window",
            "officialPortals": [{"name": "NEB", "url": "https://neb.gov.np", "isOfficialGov": True}],
            "smsInstructions": [{"provider": "NTC", "shortcode": "1600"}],
            "instructions": ["Check the official portal."],
            "summary": "Result information",
            "gradingSystemSummary": "Original grading guide",
            "recheckingInfo": {"feePerSubjectNPR": 500, "procedure": "Apply through NEB."},
        }
        result_adapter = SourceRecordAdapter.from_fetched(
            {"id": result["id"], "contentType": "result", "source": "static"},
            result,
        )
        self.assertEqual(result_adapter.save_route, "static-pr")
        self.assertEqual(result_adapter.display_text(), result["gradingSystemSummary"])
        result_update = result_adapter.build_static_record_update(
            title="Updated results",
            summary="Updated result information",
            body="Updated grading guide",
        )
        self.assertEqual(result_update["gradingSystemSummary"], "Updated grading guide")
        self.assertEqual(result_update["officialPortals"], result["officialPortals"])
        self.assertEqual(result_update["smsInstructions"], result["smsInstructions"])
        self.assertEqual(result_update["instructions"], result["instructions"])
        self.assertEqual(result_update["recheckingInfo"], result["recheckingInfo"])

    def test_structured_question_body_edits_are_blocked_without_corrupting_steps(self):
        original = {
            "id": "question-structured-1",
            "title": "Explain acceleration",
            "summary": "A structured question",
            "questionText": "Define acceleration.",
            "intermediateSteps": ["Definition", "Explain change in velocity"],
            "finalAnswer": "Rate of change of velocity.",
            "options": [],
            "sourceReferences": [{"name": "CDC"}],
        }
        adapter = SourceRecordAdapter.from_fetched(
            {"id": original["id"], "contentType": "question", "source": "static"},
            original,
        )
        unchanged = adapter.build_static_record_update(
            title="Updated title",
            summary="Updated summary",
            body=adapter.display_text(),
        )
        self.assertEqual(unchanged["title"], "Updated title")
        self.assertEqual(unchanged["intermediateSteps"], original["intermediateSteps"])
        self.assertEqual(unchanged["finalAnswer"], original["finalAnswer"])
        with self.assertRaisesRegex(ValueError, "structured fields"):
            adapter.build_static_record_update(
                title="Updated title",
                body="A new answer that does not preserve separate steps",
            )

    def test_cloudflare_d1_csit_record_remains_writable(self):
        record = {
            "id": "csit-d1-1",
            "programmeId": "csit",
            "curriculumProfileId": "csit-2079-grading",
            "semesterNumber": 1,
            "courseId": "csit-2079-csc116",
            "resourceType": "notes",
            "title": "D1 record",
            "content": "Text",
            "questions": [{"id": "q1"}],
            "attachments": [],
            "blocks": [],
            "version": 2,
            "status": "published",
            "source": "cloudflare-d1",
        }
        adapter = SourceRecordAdapter.from_fetched(
            {"id": record["id"], "contentType": "csit:notes", "source": "cloudflare-d1"},
            record,
        )
        self.assertEqual(adapter.save_route, "bachelor-resources")
        self.assertEqual(adapter.build_bachelor_payload(title="Updated")["version"], 2)


if __name__ == "__main__":
    unittest.main(verbosity=2)
