from __future__ import annotations

import sys
import unittest
from pathlib import Path

STUDIO_DIR = Path(__file__).resolve().parents[1]
if str(STUDIO_DIR) not in sys.path:
    sys.path.insert(0, str(STUDIO_DIR))

from cloud.qa_importer import build_school_qa_drafts, parse_qa_text


CONTEXT = {
    "programme": "school",
    "grade": "12",
    "stream": "science",
    "subjectId": "g12-sci-physics",
    "subjectName": "Physics",
    "chapterId": "g12-phy-c25",
    "chapterTitle": "Periodic Motion",
    "topicTitle": "Simple Harmonic Motion",
    "label": "Grade 12 · Physics · Periodic Motion",
}


class PasteQuestionAnswerTests(unittest.TestCase):
    def test_parses_numbered_questions_and_multiline_latex_answers(self):
        source = r"""Question 1: Define simple harmonic motion.
Answer:
Simple harmonic motion is periodic motion where acceleration is proportional
to displacement and directed towards the mean position.

$$a=-\omega^2x$$

Question 2: State the time period of a simple pendulum.
Solution:
For small oscillations, the time period is
$$T=2\pi\sqrt{\frac{l}{g}}$$
"""
        records = parse_qa_text(source)
        self.assertEqual(len(records), 2)
        self.assertEqual(records[0]["number"], "1")
        self.assertIn(r"$$a=-\omega^2x$$", records[0]["answer"])
        self.assertEqual(records[1]["question"], "State the time period of a simple pendulum.")
        self.assertIn(r"\frac{l}{g}", records[1]["answer"])

    def test_parses_q_labels_markdown_headings_and_solution_alias(self):
        source = """## **Q1.** What is amplitude?
**Answer:** Maximum displacement from the mean position.

### Question 2
Explain frequency.
**Solution:**
Number of oscillations per unit time.
"""
        records = parse_qa_text(source)
        self.assertEqual(len(records), 2)
        self.assertEqual(records[0]["question"], "What is amplitude?")
        self.assertEqual(records[1]["question"], "Explain frequency.")
        self.assertIn("Number of oscillations", records[1]["answer"])

    def test_parses_plain_numbered_items_only_after_blank_answer_separator(self):
        source = """1. Define periodic motion.
Ans: Motion that repeats after equal intervals.

2. Define time period.
Ans: Time required for one complete oscillation.
"""
        records = parse_qa_text(source)
        self.assertEqual([item["number"] for item in records], ["1", "2"])
        self.assertEqual(len(records), 2)

    def test_rejects_missing_answer_without_creating_partial_record(self):
        with self.assertRaisesRegex(ValueError, "no Answer"):
            parse_qa_text("Q1: Define frequency.\n\nQ2: Define amplitude.\nAnswer: Maximum displacement.")

    def test_rejects_answer_without_a_question(self):
        with self.assertRaisesRegex(ValueError, "Could not identify a question"):
            parse_qa_text("Answer: It repeats at equal intervals.")

    def test_rejects_empty_input_and_enforces_batch_limit(self):
        with self.assertRaisesRegex(ValueError, "Paste your questions"):
            parse_qa_text("  ")
        with self.assertRaisesRegex(ValueError, "more than 1"):
            parse_qa_text(
                "Q1: First question?\nAnswer: First answer.\n\nQ2: Second question?\nAnswer: Second answer.",
                max_items=1,
            )

    def test_builds_one_independent_short_or_long_draft_per_pair(self):
        items = [
            {"number": "1", "question": "Define period.", "answer": "Time for one oscillation."},
            {"number": "2", "question": "Explain amplitude.", "answer": "Maximum displacement."},
        ]
        drafts = build_school_qa_drafts(
            items,
            CONTEXT,
            content_label="Long answer question",
            content_type="school-question",
            base_fields={"type": "la", "marks": 8, "difficulty": "medium", "sourceReferences": []},
        )
        self.assertEqual(len(drafts), 2)
        self.assertNotEqual(drafts[0]["id"], drafts[1]["id"])
        self.assertEqual(drafts[0]["fields"]["type"], "la")
        self.assertEqual(drafts[0]["fields"]["marks"], 8)
        self.assertEqual(drafts[0]["fields"]["finalAnswer"], "Time for one oscillation.")
        self.assertEqual(drafts[1]["fields"]["questionNumber"], "2")
        self.assertEqual(drafts[0]["context"]["chapterId"], CONTEXT["chapterId"])

    def test_builds_numerical_drafts_with_the_registered_numerical_type(self):
        items = [{"number": "1", "question": "Find the frequency.", "answer": "Given...\n\n$$f=1/T$$"}]
        drafts = build_school_qa_drafts(
            items,
            CONTEXT,
            content_label="Numerical question",
            content_type="school-numerical",
            base_fields={"type": "numerical", "marks": 5},
        )
        self.assertEqual(drafts[0]["fields"]["type"], "numerical")
        self.assertEqual(drafts[0]["fields"]["finalAnswer"], items[0]["answer"])

    def test_refuses_mcq_and_non_school_contexts(self):
        item = [{"question": "Q?", "answer": "A."}]
        with self.assertRaisesRegex(ValueError, "separate MCQ manager"):
            build_school_qa_drafts(
                item, CONTEXT, content_label="MCQ", content_type="school-mcq-draft"
            )
        with self.assertRaisesRegex(ValueError, "valid School Grade"):
            build_school_qa_drafts(
                item, {"programme": "csit"}, content_label="Long answer question",
                content_type="school-question"
            )

    def test_same_content_produces_stable_draft_ids(self):
        item = [{"number": "1", "question": "Define amplitude.", "answer": "Maximum displacement."}]
        first = build_school_qa_drafts(
            item, CONTEXT, content_label="Short answer question",
            content_type="school-question", base_fields={"type": "sa"}
        )
        second = build_school_qa_drafts(
            item, CONTEXT, content_label="Short answer question",
            content_type="school-question", base_fields={"type": "sa"}
        )
        self.assertEqual(first[0]["id"], second[0]["id"])


    def test_q_marker_requires_a_boundary_and_answer_may_begin_with_letter_a(self):
        source = """Q1: Explain the restoring force.
Answer:
A restoring force acts towards the equilibrium position.

Question 2: Define amplitude.
Answer:
Maximum displacement from the mean position.
"""
        records = parse_qa_text(source)
        self.assertEqual(len(records), 2)
        self.assertTrue(records[0]["answer"].startswith("A restoring force"))
        self.assertEqual(records[1]["question"], "Define amplitude.")

    def test_markdown_emphasis_in_question_and_answer_is_preserved(self):
        source = """## **Question 1:** Explain oscillation.
Answer:
**Oscillation** is repeated motion about an equilibrium position.

Question 2: Give its symbol.
Answer:
The symbol is *T*.
"""
        records = parse_qa_text(source)
        self.assertEqual(records[0]["question"], "Explain oscillation.")
        self.assertIn("**Oscillation**", records[0]["answer"])
        self.assertIn("*T*", records[1]["answer"])

    def test_explicit_question_labels_preserve_numbered_answer_steps(self):
        source = """Question 1: Explain the derivation.
Answer:
1. Start with the definition.

2. Substitute the known values.

Question 2: State the final result.
Answer:
The final result follows.
"""
        records = parse_qa_text(source)
        self.assertEqual(len(records), 2)
        self.assertIn("1. Start with the definition.", records[0]["answer"])
        self.assertIn("2. Substitute the known values.", records[0]["answer"])
        self.assertEqual(records[1]["question"], "State the final result.")

    def test_questionnaire_is_not_misread_as_a_question_label(self):
        with self.assertRaisesRegex(ValueError, "Could not identify a question"):
            parse_qa_text("Questionnaire notes: periodic motion")


if __name__ == "__main__":
    unittest.main()
