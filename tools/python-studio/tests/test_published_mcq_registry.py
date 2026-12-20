"""Tests for safe published MCQ registry validation and idempotent updates."""
from __future__ import annotations

import sys
import unittest
from pathlib import Path

STUDIO_DIR = Path(__file__).resolve().parents[1]
if str(STUDIO_DIR) not in sys.path:
    sys.path.insert(0, str(STUDIO_DIR))

from cloud.static_publisher import merge_published_mcq_registry


def valid_school_mcq(**overrides):
    record = {
        "id": "g12-physics-25-mcq-001",
        "programme": "school",
        "grade": "12",
        "stream": "science",
        "subjectId": "g12-sci-physics",
        "chapterId": "g12-phy-c25",
        "type": "mcq",
        "status": "published",
        "questionText": "Which quantity is conserved in an isolated system?",
        "options": [
            {"key": "A", "text": "Momentum"},
            {"key": "B", "text": "Temperature"},
            {"key": "C", "text": "Volume"},
            {"key": "D", "text": "Pressure"},
        ],
        "correctOptionKey": "A",
        "mcqExplanation": "In an isolated system, total linear momentum is conserved.",
    }
    record.update(overrides)
    return record


class PublishedMcqRegistryTests(unittest.TestCase):
    def test_create_adds_lesson_bound_public_mcq(self):
        record = valid_school_mcq()
        rows = merge_published_mcq_registry([], record, "create")
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0]["id"], record["id"])
        self.assertEqual(rows[0]["chapterId"], "g12-phy-c25")
        self.assertEqual(rows[0]["correctOptionKey"], "A")

    def test_duplicate_create_is_rejected(self):
        record = valid_school_mcq()
        with self.assertRaisesRegex(ValueError, "already exists"):
            merge_published_mcq_registry([record], record, "create")

    def test_upsert_replaces_existing_question_without_duplicate(self):
        existing = valid_school_mcq(questionText="Old wording")
        revised = valid_school_mcq(questionText="Revised wording")
        rows = merge_published_mcq_registry([existing], revised, "upsert")
        self.assertEqual(len(rows), 1)
        self.assertEqual(rows[0]["questionText"], "Revised wording")

    def test_wrong_status_is_not_publishable(self):
        with self.assertRaisesRegex(ValueError, "Published status"):
            merge_published_mcq_registry([], valid_school_mcq(status="draft"), "create")

    def test_missing_curriculum_destination_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "Grade, Subject and Chapter"):
            merge_published_mcq_registry([], valid_school_mcq(chapterId=""), "create")

    def test_missing_explanation_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "explanation"):
            merge_published_mcq_registry([], valid_school_mcq(mcqExplanation=""), "create")

    def test_missing_option_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "exactly four"):
            merge_published_mcq_registry([], valid_school_mcq(options=[]), "create")

    def test_duplicate_option_keys_are_rejected(self):
        options = [
            {"key": "A", "text": "one"},
            {"key": "A", "text": "two"},
            {"key": "C", "text": "three"},
            {"key": "D", "text": "four"},
        ]
        with self.assertRaisesRegex(ValueError, "unique key"):
            merge_published_mcq_registry([], valid_school_mcq(options=options), "create")

    def test_csit_mcq_requires_exact_course_and_unit(self):
        record = valid_school_mcq(
            programme="csit",
            grade="",
            subjectId="",
            chapterId="",
            courseId="csc115",
            unitId="unit-6-arrays",
            semesterNumber=1,
        )
        rows = merge_published_mcq_registry([], record, "create")
        self.assertEqual(rows[0]["programme"], "csit")
        self.assertEqual(rows[0]["courseId"], "csc115")
        self.assertEqual(rows[0]["unitId"], "unit-6-arrays")

    def test_invalid_registry_mode_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "create or upsert"):
            merge_published_mcq_registry([], valid_school_mcq(), "update")


if __name__ == "__main__":
    unittest.main()
