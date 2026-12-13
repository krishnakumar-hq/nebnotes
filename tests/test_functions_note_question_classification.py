import json
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
NOTE_PATH = ROOT / "shared/data/editor-content/universal-studio/school/notes/grade-10/g10-optmath/draft-5255e7b8e68d.note.json"
ARCHIVE_PATH = ROOT / "shared/data/editor-drafts/misclassified-question-bank-backup/draft-5255e7b8e68d.note.json"
QUESTION_DIR = ROOT / "shared/data/editor-content/universal-studio/school/questions/grade-10/g10-optmath"
NOTE_REGISTRY = ROOT / "shared/data/editorGeneratedStudioSchoolNotes.ts"
QUESTION_REGISTRY = ROOT / "shared/data/editorGeneratedStudioSchoolQuestions.ts"


class FunctionsContentClassificationTests(unittest.TestCase):
    def test_original_mixed_record_is_archived_for_recovery(self):
        self.assertTrue(ARCHIVE_PATH.is_file())
        archived = json.loads(ARCHIVE_PATH.read_text(encoding="utf-8"))
        self.assertEqual(archived.get("title"), "Chapter 1: Functions")
        self.assertIn("Question 1.", archived.get("lessonText", ""))

    def test_notes_record_now_contains_only_revision_summary(self):
        self.assertTrue(NOTE_PATH.is_file())
        note = json.loads(NOTE_PATH.read_text(encoding="utf-8"))
        self.assertEqual(note.get("chapterId"), "g10-optmath-c01")
        self.assertEqual(note.get("subjectId"), "g10-optmath")
        self.assertEqual(len(note.get("sections", [])), 1)
        content = note["sections"][0]["content"]
        self.assertIn("Important Revision Concepts", note.get("lessonText", ""))
        self.assertNotRegex(content, r"(?im)^#{1,6}\s*Question\s+\d+")
        self.assertNotIn("Complete Original Questions and Solutions", content)

    def test_all_original_questions_are_registered_separately(self):
        files = sorted(QUESTION_DIR.glob("draft-5255e7b8e68d-q*.json"))
        self.assertEqual(len(files), 38)
        rows = [json.loads(path.read_text(encoding="utf-8")) for path in files]
        self.assertEqual(len({row["id"] for row in rows}), 38)
        self.assertTrue(all(row.get("questionText") and row.get("finalAnswer") for row in rows))
        self.assertTrue(all(row.get("chapterId") == "g10-optmath-c01" for row in rows))
        q3_parts = [row.get("subQuestionNumber") for row in rows if row.get("questionNumber") == "3"]
        self.assertEqual(q3_parts, ["(a)", "(b)", "(c)", "(d)", "(e)", "(f)"])

    def test_shared_registries_reference_the_moved_records_once(self):
        notes = NOTE_REGISTRY.read_text(encoding="utf-8")
        questions = QUESTION_REGISTRY.read_text(encoding="utf-8")
        self.assertNotIn("draft-5255e7b8e68d.note.json", notes)
        self.assertEqual(questions.count("draft-5255e7b8e68d-q"), 76)


if __name__ == "__main__":
    unittest.main(verbosity=2)
