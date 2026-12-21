"""Tests for safe published MCQ registry validation and idempotent updates."""
from __future__ import annotations

import sys
import tempfile
import unittest
from pathlib import Path

STUDIO_DIR = Path(__file__).resolve().parents[1]
if str(STUDIO_DIR) not in sys.path:
    sys.path.insert(0, str(STUDIO_DIR))

from cloud.static_publisher import build_school_mcq_record, collect_static_media_paths, merge_published_mcq_registry, parse_optional_positive_question_number, partition_school_mcq_batch, stage_static_media_assets, validate_school_mcq_batch
from cloud.published_mcqs import split_csit_mcq_questions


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
    def test_optional_question_number_requires_positive_whole_number(self):
        self.assertIsNone(parse_optional_positive_question_number(""))
        self.assertIsNone(parse_optional_positive_question_number(None))
        self.assertEqual(parse_optional_positive_question_number("10"), 10)
        self.assertEqual(parse_optional_positive_question_number(" 003 "), 3)
        for invalid in ("0", "-1", "abc", "1.5"):
            with self.subTest(invalid=invalid):
                with self.assertRaisesRegex(ValueError, "positive integer"):
                    parse_optional_positive_question_number(invalid)

    def test_school_batch_is_sorted_by_source_question_number(self):
        rows = validate_school_mcq_batch([
            valid_school_mcq(id="q3", sourceQuestionNumber=3),
            valid_school_mcq(id="q1", sourceQuestionNumber=1),
            valid_school_mcq(id="q2", sourceQuestionNumber=2),
        ])
        self.assertEqual([row["id"] for row in rows], ["q1", "q2", "q3"])

    def test_school_batch_honours_persisted_editor_order_before_source_number(self):
        rows = validate_school_mcq_batch([
            valid_school_mcq(id="q3", sourceQuestionNumber=3, sortOrder=2),
            valid_school_mcq(id="q1", sourceQuestionNumber=1, sortOrder=3),
            valid_school_mcq(id="q2", sourceQuestionNumber=2, sortOrder=1),
        ])
        self.assertEqual([row["id"] for row in rows], ["q2", "q3", "q1"])

    def test_batch_media_assets_are_copied_into_publication_worktree(self):
        with tempfile.TemporaryDirectory() as temporary:
            source_repo = Path(temporary) / "source"
            target_worktree = Path(temporary) / "worktree"
            relative = Path("images/editor-content/mcqs/diagram.png")
            source = source_repo / "web" / "public" / relative
            source.parent.mkdir(parents=True, exist_ok=True)
            source.write_bytes(b"test-png")
            record = valid_school_mcq(
                questionText="Identify the structure. ![Diagram](/images/editor-content/mcqs/diagram.png)"
            )
            self.assertEqual(
                collect_static_media_paths(record),
                ["images/editor-content/mcqs/diagram.png"],
            )
            staged = stage_static_media_assets(source_repo, target_worktree, record)
            self.assertEqual(staged, ["web/public/images/editor-content/mcqs/diagram.png"])
            copied = target_worktree / "web" / "public" / relative
            self.assertEqual(copied.read_bytes(), b"test-png")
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

    def test_school_batch_requires_exactly_one_lesson_and_marks_records_published(self):
        first = valid_school_mcq(status="draft")
        second = valid_school_mcq(
            id="g12-physics-25-mcq-002",
            status="needs_review",
            questionText="Which wave type travels through a liquid?",
            correctOptionKey="B",
        )
        rows = validate_school_mcq_batch([first, second])
        self.assertEqual(len(rows), 2)
        self.assertEqual({row["status"] for row in rows}, {"published"})
        self.assertEqual({row["chapterId"] for row in rows}, {"g12-phy-c25"})
        self.assertEqual({row["subjectId"] for row in rows}, {"g12-sci-physics"})

    def test_school_batch_rejects_mixed_chapters(self):
        first = valid_school_mcq()
        second = valid_school_mcq(
            id="g12-physics-26-mcq-001",
            chapterId="g12-phy-c26",
        )
        with self.assertRaisesRegex(ValueError, "exactly one Grade, Stream, Subject and Chapter"):
            validate_school_mcq_batch([first, second])

    def test_school_batch_rejects_questions_flagged_for_review(self):
        record = valid_school_mcq(needsReview=True, reviewReasons=["Answer key needs confirmation"])
        with self.assertRaisesRegex(ValueError, "flagged for review"):
            validate_school_mcq_batch([record])

    def test_school_batch_skips_unchanged_questions_that_are_already_public(self):
        existing = valid_school_mcq()
        new_records, already_public = partition_school_mcq_batch(
            [existing],
            [valid_school_mcq(), valid_school_mcq(
                id="g12-physics-25-mcq-002",
                questionText="Which quantity remains constant for a photon in vacuum?",
            )],
        )
        self.assertEqual(len(new_records), 1)
        self.assertEqual(new_records[0]["id"], "g12-physics-25-mcq-002")
        self.assertEqual(len(already_public), 1)
        self.assertEqual(already_public[0]["id"], existing["id"])

    def test_school_batch_refuses_to_overwrite_a_changed_already_public_question(self):
        existing = valid_school_mcq()
        revised = valid_school_mcq(questionText="Revised question wording")
        with self.assertRaisesRegex(ValueError, "Use 'Publish this MCQ'"):
            partition_school_mcq_batch([existing], [revised])

    def test_school_batch_rejects_duplicate_question_ids(self):
        with self.assertRaisesRegex(ValueError, "Duplicate MCQ ID"):
            validate_school_mcq_batch([valid_school_mcq(), valid_school_mcq()])

    def test_invalid_registry_mode_is_rejected(self):
        with self.assertRaisesRegex(ValueError, "create or upsert"):
            merge_published_mcq_registry([], valid_school_mcq(), "update")

    def test_csit_mcq_is_extracted_and_long_answer_is_preserved(self):
        long_answer = {"question": "Explain pointer arithmetic in C.", "answer": "A pointer advances by the size of its type."}
        mcq = {
            "question": "Which operator accesses the value pointed to by a pointer?",
            "options": ["*", "&", "->", "%"],
            "correctIndex": 0,
            "answer": "The unary * operator dereferences a pointer.",
            "marks": 1,
            "topicTitle": "Pointers",
        }
        remaining, published = split_csit_mcq_questions(
            draft_id="csc115-unit-6",
            course={"id": "csc115", "courseCode": "CSC115", "semesterNumber": 1},
            unit={"id": "csc115-u6", "unitNumber": 6},
            questions=[long_answer, mcq],
        )
        self.assertEqual(remaining, [long_answer])
        self.assertEqual(len(published), 1)
        self.assertEqual(published[0]["programme"], "csit")
        self.assertEqual(published[0]["courseId"], "csc115")
        self.assertEqual(published[0]["unitId"], "csc115-u6")
        self.assertEqual(published[0]["correctOptionKey"], "A")
        self.assertEqual(published[0]["options"][0]["key"], "A")
        self.assertEqual(published[0]["mcqExplanation"], "The unary * operator dereferences a pointer.")

    def test_csit_mcq_without_explanation_cannot_be_published(self):
        with self.assertRaisesRegex(ValueError, "answer explanation"):
            split_csit_mcq_questions(
                draft_id="csc115-unit-6",
                course={"id": "csc115", "semesterNumber": 1},
                unit={"id": "csc115-u6", "unitNumber": 6},
                questions=[{
                    "question": "What is a pointer?",
                    "options": ["A", "B", "C", "D"],
                    "correctIndex": 0,
                }],
            )

    def test_csit_mcq_without_exact_course_unit_cannot_be_published(self):
        with self.assertRaisesRegex(ValueError, "verified course, unit and semester"):
            split_csit_mcq_questions(
                draft_id="orphan",
                course={"id": "", "semesterNumber": 0},
                unit={"id": ""},
                questions=[{
                    "question": "What is C?",
                    "options": ["A", "B", "C", "D"],
                    "correctIndex": 0,
                    "answer": "A language.",
                }],
            )

    def test_school_mcq_builder_rejects_empty_question_missing_option_and_invalid_key(self):
        with self.assertRaisesRegex(ValueError, "question statement"):
            build_school_mcq_record(
                mcq_id="m1",
                grade="12",
                subject_id="g12-sci-physics",
                chapter_id="g12-phy-c01",
                question_text="   ",
                options={"A": "1", "B": "2", "C": "3", "D": "4"},
                correct_key="A",
            )
        with self.assertRaisesRegex(ValueError, "Option C"):
            build_school_mcq_record(
                mcq_id="m1",
                grade="12",
                subject_id="g12-sci-physics",
                chapter_id="g12-phy-c01",
                question_text="What is $E = mc^2$?",
                options={"A": "1", "B": "2", "C": "", "D": "4"},
                correct_key="A",
            )
        with self.assertRaisesRegex(ValueError, "A, B, C, or D"):
            build_school_mcq_record(
                mcq_id="m1",
                grade="12",
                subject_id="g12-sci-physics",
                chapter_id="g12-phy-c01",
                question_text="What is $E = mc^2$?",
                options={"A": "1", "B": "2", "C": "3", "D": "4"},
                correct_key="E",
            )

    def test_csit_mcq_rejects_invalid_option_count_and_out_of_range_index(self):
        with self.assertRaisesRegex(ValueError, "exactly four options"):
            split_csit_mcq_questions(
                draft_id="csc115-unit-1",
                course={"id": "csc115", "semesterNumber": 1},
                unit={"id": "csc115-u1", "unitNumber": 1},
                questions=[{
                    "question": "Incomplete?",
                    "options": ["Only one", "Two"],
                    "correctIndex": 0,
                    "answer": "Needs 4 options.",
                }],
            )
        with self.assertRaisesRegex(ValueError, "0 to 3"):
            split_csit_mcq_questions(
                draft_id="csc115-unit-1",
                course={"id": "csc115", "semesterNumber": 1},
                unit={"id": "csc115-u1", "unitNumber": 1},
                questions=[{
                    "question": "Bad index?",
                    "options": ["A", "B", "C", "D"],
                    "correctIndex": 5,
                    "answer": "Out of range.",
                }],
            )


if __name__ == "__main__":
    unittest.main()
