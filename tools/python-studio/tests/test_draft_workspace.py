"""Regression tests for context-aware, non-destructive lesson draft switching."""
from __future__ import annotations

import unittest

from cloud.draft_workspace import (
    context_identity,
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

    def test_answer_type_labels_match_website_question_type_union(self):
        expected = {
            "Very short answer question": "vsa",
            "Short answer question": "sa",
            "Long answer question": "la",
            "Conceptual question": "conceptual",
            "Numerical question": "numerical",
            "Derivation / proof": "derivation",
        }
        for label, qtype in expected.items():
            with self.subTest(label=label):
                self.assertEqual(question_type_for_label(label), qtype)

    def test_stream_is_part_of_the_lesson_identity(self):
        science = dict(self.context)
        management = dict(self.context, stream="management")
        self.assertNotEqual(context_identity(science), context_identity(management))


if __name__ == "__main__":
    unittest.main()
