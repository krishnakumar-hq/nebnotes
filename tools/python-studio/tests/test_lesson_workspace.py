"""Regression coverage for lesson-scoped MCQ batch authoring."""
from __future__ import annotations

import sys
import tempfile
import unittest
from pathlib import Path

STUDIO_DIR = Path(__file__).resolve().parents[1]
if str(STUDIO_DIR) not in sys.path:
    sys.path.insert(0, str(STUDIO_DIR))

from cloud.lesson_workspace import (
    find_lesson_draft,
    list_lesson_drafts,
    save_private_lesson_mcq_drafts,
)


class LessonWorkspaceMcqBatchTests(unittest.TestCase):
    def setUp(self):
        self.context = {
            "programme": "school",
            "grade": "12",
            "stream": "science",
            "subjectId": "physics",
            "subjectName": "Physics",
            "chapterId": "physics-25",
            "chapterTitle": "Recent Trends in Physics",
            "topicTitle": "25.1 Earthquake",
            "subtopicTitle": "Magnitude scales",
            "label": "Grade 12 / Physics / Recent Trends in Physics / 25.1 Earthquake",
        }

    def item(self, number: int) -> dict:
        return {
            "number": number,
            "question_text": f"Question {number}: Which statement about magnitude is correct?",
            "options": {
                "A": "First option",
                "B": "Second option",
                "C": "Third option",
                "D": "Fourth option",
            },
            "correct_key": "B",
            "explanation": f"Explanation for question {number}.",
            "marks": 1,
            "needs_review": False,
            "review_reasons": [],
            "curriculum_ref": "CDC-12-PHY-25",
        }

    def test_twenty_two_mcqs_are_saved_as_separate_items_in_the_exact_selected_lesson(self):
        with tempfile.TemporaryDirectory() as temp:
            root = Path(temp)
            items = [self.item(number) for number in range(1, 23)]
            saved = save_private_lesson_mcq_drafts(root, items, self.context)

            self.assertEqual(len(saved), 22)
            self.assertEqual(len({item["id"] for item in saved}), 22)
            self.assertEqual(len(list(root.glob("draft-mcq-*.json"))), 22)
            self.assertTrue(all(item["contentType"] == "school-mcq-draft" for item in saved))
            self.assertTrue(all(item["context"]["grade"] == "12" for item in saved))
            self.assertTrue(all(item["context"]["stream"] == "science" for item in saved))
            self.assertTrue(all(item["context"]["subjectId"] == "physics" for item in saved))
            self.assertTrue(all(item["context"]["chapterId"] == "physics-25" for item in saved))
            self.assertTrue(all(item["context"]["topicTitle"] == "25.1 Earthquake" for item in saved))
            self.assertTrue(all(item["fields"]["correctOptionKey"] == "B" for item in saved))

            lesson_items = list_lesson_drafts(root, self.context)
            self.assertEqual(len(lesson_items), 22)
            latest = find_lesson_draft(
                root,
                content_type="school-mcq-draft",
                content_label="Multiple-choice question (private draft)",
                context=self.context,
            )
            self.assertIsNotNone(latest)
            self.assertEqual(latest["context"]["chapterId"], "physics-25")

            other_chapter = dict(self.context, chapterId="physics-26")
            self.assertEqual(list_lesson_drafts(root, other_chapter), [])

            other_topic = dict(self.context, topicTitle="25.2 Seismology")
            self.assertEqual(list_lesson_drafts(root, other_topic), [])


if __name__ == "__main__":
    unittest.main(verbosity=2)
