from __future__ import annotations

import unittest

from cloud.mcq_importer import apply_mcq_answer_key_text, parse_mcq_text


class McqAnswerSheetImporterTests(unittest.TestCase):
    def setUp(self):
        self.question_source = """Question 1: Which value is correct?
A) First option
B) Second option
C) Third option
D) Fourth option

Question 2: Which statement is correct?
A) Alpha
B) Beta
C) Gamma
D) Delta
"""

    def test_questions_and_options_can_be_parsed_without_answer_key(self):
        items = parse_mcq_text(self.question_source)
        self.assertEqual(len(items), 2)
        self.assertEqual(items[0].options["B"], "Second option")
        self.assertEqual(items[0].correct_key, "")
        self.assertTrue(items[0].needs_review)

    def test_separate_answer_sheet_matches_by_question_number_and_adds_explanations(self):
        items = parse_mcq_text(self.question_source)
        answer_source = """Answer Key:
1. B
2. D

Explanations:
1. The second option is supported by the given condition.
   This is the continuation of the explanation.
2. The fourth option is correct because of the stated rule.
"""
        apply_mcq_answer_key_text(items, answer_source)
        self.assertEqual(items[0].correct_key, "B")
        self.assertEqual(items[1].correct_key, "D")
        self.assertIn("continuation of the explanation", items[0].explanation)
        self.assertFalse(items[0].needs_review)
        self.assertFalse(items[1].needs_review)

    def test_answer_key_without_explanations_is_allowed_but_unmatched_number_is_rejected(self):
        items = parse_mcq_text(self.question_source)
        apply_mcq_answer_key_text(items, "Answer Key:\nQ1: C\nQ2: A")
        self.assertEqual(items[0].correct_key, "C")
        self.assertFalse(items[0].needs_review)
        with self.assertRaisesRegex(ValueError, "not in the question/options paste"):
            apply_mcq_answer_key_text(items, "Answer Key:\n3. A")

    def test_missing_option_stays_flagged_after_answer_sheet(self):
        items = parse_mcq_text(
            "Question 1: Incomplete?\nA) One\nB) Two\nC) Three"
        )
        apply_mcq_answer_key_text(items, "Answer Key:\n1. B")
        self.assertTrue(items[0].needs_review)
        self.assertIn("Missing option(s): D", items[0].review_reasons)

    def test_conflicting_duplicate_keys_are_rejected(self):
        items = parse_mcq_text(self.question_source)
        with self.assertRaisesRegex(ValueError, "Conflicting answer keys"):
            apply_mcq_answer_key_text(items, "Answer Key:\n1. B\nQ1: C")


if __name__ == "__main__":
    unittest.main()
