import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
NOTES_ROOT = ROOT / "shared/data/editor-content/universal-studio/school/notes"
QUESTIONS_ROOT = ROOT / "shared/data/editor-content/universal-studio/school/questions"


class SchoolNoteQuestionSeparationTests(unittest.TestCase):
    def test_universal_studio_notes_do_not_contain_bulk_solved_question_sets(self):
        for path in sorted(NOTES_ROOT.rglob("*.note.json")) if NOTES_ROOT.exists() else []:
            with self.subTest(path=path.relative_to(ROOT).as_posix()):
                record = json.loads(path.read_text(encoding="utf-8"))
                body = str(record.get("lessonText", ""))
                headings = re.findall(r"(?im)^#{2,6}\\s+.*(?:question|प्रश्न)\\s+\\d+", body)
                self.assertLess(
                    len(headings), 4,
                    "Bulk question sets belong in the Questions registry, not Chapter Notes.",
                )
                self.assertNotRegex(
                    body,
                    r"(?i)complete original questions and solutions|question bank|solved exercises",
                    "Question-bank pack detected inside a chapter-note record.",
                )

    def test_universal_studio_question_ids_are_unique(self):
        seen = {}
        for path in sorted(QUESTIONS_ROOT.rglob("*.json")) if QUESTIONS_ROOT.exists() else []:
            record = json.loads(path.read_text(encoding="utf-8"))
            rid = record.get("id")
            self.assertTrue(rid, f"Missing question id: {path}")
            self.assertNotIn(rid, seen, f"Duplicate question id {rid}: {seen.get(rid)} and {path}")
            seen[rid] = path

    def test_g10_functions_exercise_is_stored_as_individual_questions(self):
        folder = QUESTIONS_ROOT / "grade-10/g10-optmath"
        records = [json.loads(path.read_text(encoding="utf-8"))
                   for path in sorted(folder.glob("g10-optmath-functions-ex1-1-q*.json"))]
        self.assertEqual(len(records), 38)
        self.assertEqual(records[0]["questionNumber"], "1")
        self.assertEqual(records[3]["questionNumber"], "3")
        self.assertEqual(records[3]["subQuestionNumber"], "(a)")
        self.assertEqual(records[-1]["questionNumber"], "4")
        self.assertEqual(records[-1]["topicTitle"], "Domain and Range")


if __name__ == "__main__":
    unittest.main(verbosity=2)
