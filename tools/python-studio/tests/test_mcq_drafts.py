"""Tests for safe, chapter-bound private MCQ draft creation."""
from __future__ import annotations

import sys
import unittest
from pathlib import Path
from types import SimpleNamespace

STUDIO_DIR = Path(__file__).resolve().parents[1]
if str(STUDIO_DIR) not in sys.path:
    sys.path.insert(0, str(STUDIO_DIR))

from cloud.mcq_drafts import build_private_mcq_draft


class PrivateMcqDraftTests(unittest.TestCase):
    def setUp(self):
        self.context = {
            "programme": "school",
            "grade": "12",
            "stream": "science",
            "subjectId": "physics",
            "chapterId": "physics-25",
            "label": "Grade 12 / Physics / Chapter 25",
        }

    def item(self, number):
        return SimpleNamespace(
            number=number,
            question_text=f"Question {number}: What is a wave?",
            options={"A": "Option A", "B": "Option B", "C": "Option C", "D": "Option D"},
            correct_key="B",
            explanation=f"Explanation for question {number}.",
            marks=1,
            needs_review=False,
            review_reasons=[],
        )

    def test_one_question_is_bound_to_the_exact_selected_lesson(self):
        draft = build_private_mcq_draft(self.item(1), self.context, record_id="mcq-physics-001")
        self.assertEqual(draft["contentType"], "school-mcq-draft")
        self.assertEqual(draft["status"], "draft")
        self.assertEqual(draft["context"]["grade"], "12")
        self.assertEqual(draft["context"]["stream"], "science")
        self.assertEqual(draft["context"]["subjectId"], "physics")
        self.assertEqual(draft["context"]["chapterId"], "physics-25")
        self.assertEqual(draft["record"]["correctOptionKey"], "B")
        self.assertEqual(draft["record"]["type"], "mcq")
        self.assertEqual(len(draft["record"]["options"]), 4)

    def test_twenty_two_questions_get_twenty_two_separate_ids_in_one_chapter(self):
        drafts = [
            build_private_mcq_draft(self.item(number), self.context, record_id=f"physics25-mcq-{number:03d}")
            for number in range(1, 23)
        ]
        self.assertEqual(len(drafts), 22)
        self.assertEqual(len({draft["id"] for draft in drafts}), 22)
        self.assertEqual(len({draft["record"]["id"] for draft in drafts}), 22)
        self.assertTrue(all(draft["context"]["chapterId"] == "physics-25" for draft in drafts))
        self.assertTrue(all(draft["context"]["subjectId"] == "physics" for draft in drafts))
        self.assertTrue(all(draft["contentType"] == "school-mcq-draft" for draft in drafts))

    def test_missing_answer_key_is_kept_as_review_draft_without_inventing_answer(self):
        item = self.item(2)
        item.correct_key = ""
        item.needs_review = True
        item.review_reasons = ["Missing answer key"]
        draft = build_private_mcq_draft(item, self.context, record_id="physics25-mcq-review")
        self.assertEqual(draft["record"]["status"], "needs_review")
        self.assertNotIn("correctOptionKey", draft["record"])
        self.assertEqual(draft["record"]["reviewReasons"], ["Missing answer key"])

    def test_selected_topic_is_preserved_in_private_mcq_record_and_context(self):
        context = dict(self.context, topicTitle="25.1 Earthquake", subtopicTitle="Magnitude scales")
        draft = build_private_mcq_draft(self.item(3), context, record_id="physics25-mcq-topic")
        self.assertEqual(draft["record"]["topicTitle"], "25.1 Earthquake")
        self.assertEqual(draft["context"]["topicTitle"], "25.1 Earthquake")
        self.assertEqual(draft["record"]["subtopicTitle"], "Magnitude scales")
        self.assertEqual(draft["context"]["subtopicTitle"], "Magnitude scales")

    def test_missing_lesson_identity_is_rejected(self):
        for bad in (
            {"programme": "school", "grade": "12", "subjectId": "physics"},
            {"programme": "csit", "courseId": "csc115", "unitId": "unit-1"},
            {"programme": "school", "grade": "12", "subjectId": "physics", "chapterId": ""},
        ):
            with self.subTest(context=bad):
                with self.assertRaises(ValueError):
                    build_private_mcq_draft(self.item(1), bad)

    def test_empty_question_text_is_rejected(self):
        item = self.item(1)
        item.question_text = "  "
        with self.assertRaisesRegex(ValueError, "question text"):
            build_private_mcq_draft(item, self.context)


if __name__ == "__main__":
    unittest.main()
