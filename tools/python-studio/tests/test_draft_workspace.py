"""Regression tests for context-aware, non-destructive lesson draft switching."""
from __future__ import annotations

import sys
import unittest
from pathlib import Path

STUDIO_DIR = Path(__file__).resolve().parents[1]
if str(STUDIO_DIR) not in sys.path:
    sys.path.insert(0, str(STUDIO_DIR))

from cloud.draft_workspace import (
    MCQ_CONTENT_LABEL,
    VISIBLE_CONTENT_LABELS,
    context_identity,
    contexts_match_for_lesson,
    display_content_label_for_draft,
    draft_has_authored_content,
    draft_matches_workspace,
    find_matching_workspace_draft,
    question_type_for_label,
)


class LessonDraftWorkspaceTests(unittest.TestCase):
    def setUp(self):
        self.context = {
            "programme": "school",
            "grade": "12",
            "stream": "science",
            "subjectId": "physics",
            "chapterId": "physics-25",
            "chapterTitle": "Recent Trends in Physics",
        }

    def draft(self, label, *, kind=None, updated="2026-12-20T10:00:00Z", context=None, fields=None, draft_id=None):
        return {
            "id": draft_id or f"draft-{label}",
            "contentType": kind or ("school-question" if "answer" in label.lower() else "school-notes"),
            "contentLabel": label,
            "updatedAt": updated,
            "context": dict(context or self.context),
            "fields": dict(fields or {}),
            "title": label,
            "body": "Saved content",
        }

    def test_mcq_is_a_visible_lesson_content_type_not_a_draft_only_option(self):
        self.assertIn(MCQ_CONTENT_LABEL, VISIBLE_CONTENT_LABELS)
        self.assertNotIn("MCQ — draft only (answer-key security gate)", VISIBLE_CONTENT_LABELS)
        self.assertEqual(MCQ_CONTENT_LABEL, "Multiple-choice question (MCQ)")

    def test_mcq_and_notes_share_the_exact_same_lesson_identity(self):
        mcq = self.draft(MCQ_CONTENT_LABEL, kind="school-mcq-draft")
        notes = self.draft("Chapter notes", kind="school-notes")
        self.assertTrue(contexts_match_for_lesson(mcq["context"], notes["context"]))
        self.assertIs(
            find_matching_workspace_draft(
                [mcq, notes],
                content_type="school-mcq-draft",
                content_label=MCQ_CONTENT_LABEL,
                context=self.context,
            ),
            mcq,
        )

    def test_switching_content_types_restores_separate_items_for_same_chapter(self):
        notes = self.draft("Chapter notes", kind="school-notes")
        short_answer = self.draft("Short answer question", fields={"type": "sa"})
        long_answer = self.draft("Long answer question", fields={"type": "la"})
        drafts = [notes, short_answer, long_answer]

        self.assertIs(
            find_matching_workspace_draft(
                drafts,
                content_type="school-notes",
                content_label="Chapter notes",
                context=self.context,
            ),
            notes,
        )
        self.assertIs(
            find_matching_workspace_draft(
                drafts,
                content_type="school-question",
                content_label="Short answer question",
                context=self.context,
            ),
            short_answer,
        )
        self.assertIs(
            find_matching_workspace_draft(
                drafts,
                content_type="school-question",
                content_label="Long answer question",
                context=self.context,
            ),
            long_answer,
        )

    def test_chapter_change_does_not_restore_another_chapters_draft(self):
        old = self.draft("Chapter notes", kind="school-notes")
        next_context = dict(self.context, chapterId="physics-26", chapterTitle="Another chapter")
        self.assertFalse(
            draft_matches_workspace(
                old,
                content_type="school-notes",
                content_label="Chapter notes",
                context=next_context,
            )
        )
        self.assertIsNone(
            find_matching_workspace_draft(
                [old],
                content_type="school-notes",
                content_label="Chapter notes",
                context=next_context,
            )
        )

    def test_latest_of_multiple_question_items_is_restored_without_merging(self):
        first = self.draft(
            "Short answer question",
            fields={"type": "sa"},
            updated="2026-12-20T09:00:00Z",
            draft_id="question-one",
        )
        second = self.draft(
            "Short answer question",
            fields={"type": "sa"},
            updated="2026-12-20T11:00:00Z",
            draft_id="question-two",
        )
        selected = find_matching_workspace_draft(
            [first, second],
            content_type="school-question",
            content_label="Short answer question",
            context=self.context,
        )
        self.assertEqual(selected["id"], "question-two")
        self.assertEqual(first["body"], "Saved content")
        self.assertEqual(second["body"], "Saved content")

    def test_legacy_short_long_answer_draft_maps_to_its_saved_subtype(self):
        legacy = self.draft(
            "Short / long answer",
            kind="school-question",
            fields={"type": "la"},
        )
        self.assertTrue(
            draft_matches_workspace(
                legacy,
                content_type="school-question",
                content_label="Long answer question",
                context=self.context,
            )
        )
        self.assertFalse(
            draft_matches_workspace(
                legacy,
                content_type="school-question",
                content_label="Short answer question",
                context=self.context,
            )
        )

    def test_legacy_numerical_derivation_draft_maps_by_saved_question_type(self):
        legacy = self.draft(
            "Numerical / derivation",
            kind="school-numerical",
            fields={"type": "derivation"},
        )
        self.assertTrue(
            draft_matches_workspace(
                legacy,
                content_type="school-numerical",
                content_label="Derivation / proof",
                context=self.context,
            )
        )
        self.assertFalse(
            draft_matches_workspace(
                legacy,
                content_type="school-numerical",
                content_label="Numerical question",
                context=self.context,
            )
        )

    def test_legacy_generic_labels_restore_the_saved_specific_question_type(self):
        long_answer = {"contentLabel": "Short / long answer", "fields": {"type": "la"}}
        short_answer = {"contentLabel": "Short / long answer", "fields": {"type": "sa"}}
        derivation = {"contentLabel": "Numerical / derivation", "fields": {"type": "derivation"}}
        numerical = {"contentLabel": "Numerical / derivation", "fields": {"type": "numerical"}}
        self.assertEqual(display_content_label_for_draft(long_answer), "Long answer question")
        self.assertEqual(display_content_label_for_draft(short_answer), "Short answer question")
        self.assertEqual(display_content_label_for_draft(derivation), "Derivation / proof")
        self.assertEqual(display_content_label_for_draft(numerical), "Numerical question")

    def test_answer_type_labels_match_website_question_type_union(self):
        expected = {
            "Very short answer question": "vsa",
            "Vocabulary question": "vocabulary",
            "Short answer question": "sa",
            "Long answer question": "la",
            "Conceptual question": "conceptual",
            "Numerical question": "numerical",
            "Derivation / proof": "derivation",
        }
        for label, qtype in expected.items():
            with self.subTest(label=label):
                self.assertEqual(question_type_for_label(label), qtype)

    def test_legacy_context_without_stream_still_matches_exact_lesson(self):
        legacy = dict(self.context)
        legacy.pop("stream")
        current = dict(self.context, stream="science")
        legacy_draft = self.draft("Chapter notes", kind="school-notes", context=legacy)
        self.assertEqual(context_identity(legacy), context_identity(current))
        self.assertTrue(contexts_match_for_lesson(legacy, current))
        self.assertTrue(
            draft_matches_workspace(
                legacy_draft,
                content_type="school-notes",
                content_label="Chapter notes",
                context=current,
            )
        )
        self.assertFalse(
            contexts_match_for_lesson(
                dict(self.context, stream="science"),
                dict(self.context, stream="management"),
            )
        )
        self.assertFalse(
            contexts_match_for_lesson(legacy, dict(current, chapterId="physics-26"))
        )

    def test_topic_and_subtopic_remain_metadata_within_the_same_chapter(self):
        first_topic = dict(self.context, topicTitle="25.1 Earthquake", subtopicTitle="Magnitude scales")
        other_topic = dict(self.context, topicTitle="25.2 Seismology", subtopicTitle="Seismic waves")
        saved = self.draft("Chapter notes", kind="school-notes", context=first_topic)
        self.assertTrue(contexts_match_for_lesson(first_topic, other_topic))
        self.assertTrue(
            draft_matches_workspace(
                saved,
                content_type="school-notes",
                content_label="Chapter notes",
                context=other_topic,
            )
        )

    def test_blank_default_chapter_form_is_not_saved_as_an_authored_draft(self):
        blank = {
            "title": "Recent Trends in Physics",
            "summary": "",
            "question": "",
            "body": "",
            "context": {
                "programme": "school",
                "grade": "12",
                "subjectId": "physics",
                "chapterId": "physics-25",
                "chapterTitle": "Recent Trends in Physics",
            },
            "fields": {
                "definitions": [],
                "formulas": [],
                "stepByStepExamples": [],
                "quickRevisionPoints": [],
                "commonMistakesToAvoid": [],
                "keyGlossary": [],
                "sourceReferences": [],
            },
        }
        self.assertFalse(draft_has_authored_content(blank))

    def test_authored_notes_and_question_answer_are_preserved(self):
        notes = {
            "title": "Recent Trends in Physics",
            "body": "# Chapter 25\\n\\n## Earthquake\\nNotes...",
            "context": self.context,
            "fields": {"definitions": [], "formulas": []},
        }
        question = {
            "title": "",
            "question": "Define Richter magnitude.",
            "body": "Richter magnitude measures...",
            "context": self.context,
            "fields": {"type": "sa", "marks": 2, "difficulty": "medium"},
        }
        self.assertTrue(draft_has_authored_content(notes))
        self.assertTrue(draft_has_authored_content(question))

    def test_empty_edit_does_not_qualify_to_overwrite_a_saved_draft(self):
        empty_existing = {"title": "", "question": "", "body": "", "fields": {}}
        self.assertFalse(draft_has_authored_content(empty_existing))



if __name__ == "__main__":
    unittest.main()
