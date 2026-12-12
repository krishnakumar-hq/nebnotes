from pathlib import Path
import unittest


ROOT = Path(__file__).resolve().parents[1]

# Each generated Studio registry must be imported and spread into its existing
# shared aggregator exactly once. Repeated publishes must never duplicate them.
REGISTRIES = {
    "shared/data/academicCalendar.ts": (
        "EDITOR_STUDIO_PLATFORM_CALENDAR",
        "./editorGeneratedStudioPlatformCalendar",
    ),
    "shared/data/assignments.ts": (
        "EDITOR_STUDIO_SCHOOL_ASSIGNMENTS",
        "./editorGeneratedStudioSchoolAssignments",
    ),
    "shared/data/importantQuestions.ts": (
        "EDITOR_STUDIO_SCHOOL_IMPORTANT_QUESTIONS",
        "./editorGeneratedStudioSchoolImportantQuestions",
    ),
    "shared/data/modelPapers.ts": (
        "EDITOR_STUDIO_SCHOOL_MODEL_PAPERS",
        "./editorGeneratedStudioSchoolModelPapers",
    ),
    "shared/data/notes.ts": (
        "EDITOR_STUDIO_SCHOOL_NOTES",
        "./editorGeneratedStudioSchoolNotes",
    ),
    "shared/data/notices.ts": (
        "EDITOR_STUDIO_PLATFORM_NOTICES",
        "./editorGeneratedStudioPlatformNotices",
    ),
    "shared/data/questions.ts": (
        "EDITOR_STUDIO_SCHOOL_QUESTIONS",
        "./editorGeneratedStudioSchoolQuestions",
    ),
    "shared/data/results.ts": (
        "EDITOR_STUDIO_PLATFORM_RESULTS",
        "./editorGeneratedStudioPlatformResults",
    ),
}


class GeneratedRegistryUniquenessTests(unittest.TestCase):
    def test_each_studio_registry_is_imported_and_registered_once(self):
        for relative, (symbol, module) in REGISTRIES.items():
            with self.subTest(file=relative, symbol=symbol):
                source = (ROOT / relative).read_text(encoding="utf-8")
                import_line = f"import {{ {symbol} }} from '{module}';"
                spread_line = f"  ...{symbol},"
                self.assertEqual(source.splitlines().count(import_line), 1,
                                 f"{relative} must import {symbol} exactly once")
                self.assertEqual(source.splitlines().count(spread_line), 1,
                                 f"{relative} must register {symbol} exactly once")

    def test_legacy_school_question_registry_is_not_duplicated(self):
        source = (ROOT / "shared/data/questions.ts").read_text(encoding="utf-8")
        import_line = "import { EDITOR_SCHOOL_QUESTIONS } from './editorGeneratedSchoolQuestions';"
        spread_line = "  ...EDITOR_SCHOOL_QUESTIONS,"
        self.assertEqual(source.splitlines().count(import_line), 1)
        self.assertEqual(source.splitlines().count(spread_line), 1)


if __name__ == "__main__":
    unittest.main(verbosity=2)
