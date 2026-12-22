from __future__ import annotations

import unittest

from cloud.chapter_package_importer import (
    build_school_chapter_package_drafts,
    parse_school_chapter_package_text,
)


CONTEXT = {
    "programme": "school",
    "grade": "10",
    "stream": "science",
    "subjectId": "g10-sci-ict",
    "subjectName": "ICT",
    "chapterId": "g10-ict-c01",
    "chapterTitle": "Scientific Study",
    "label": "Grade 10 · Science · ICT · Scientific Study",
}


class SchoolChapterPackageImporterTests(unittest.TestCase):
    def test_splits_notes_short_long_numericals_and_important_questions(self):
        raw = r"""# Chapter Notes
## Introduction
Scientific study uses observation and evidence.

# Very Short Answer Questions
Question 1: Define observation.
Answer: A systematic way of noticing facts.

# Short Questions and Answers
Question 1: Explain a scientific method.
Answer:
A method based on evidence.

# Long Questions and Answers
Question 1: Describe the steps of scientific study.
Solution:
1. Identify a problem.
2. Collect evidence.

# Numericals / Derivations
Question 1: Calculate the value using the given formula.
Solution:
Given $v=10$ and $t=2$.
$$d=vt=20$$

# Important Questions
Question 1: Why is evidence important?
Answer: Evidence supports conclusions.
"""
        package = parse_school_chapter_package_text(raw)
        self.assertIn("Scientific study uses observation", package["notes"])
        self.assertNotIn("Define observation", package["notes"])
        self.assertEqual(package["counts"], {
            "vsa": 1, "short": 1, "long": 1, "numerical": 1, "important": 1
        })
        self.assertEqual(package["total_questions"], 5)
        self.assertIn(r"$$d=vt=20$$", package["question_groups"]["numerical"][0]["answer"])

    def test_builds_one_notes_record_and_individual_typed_question_records(self):
        package = parse_school_chapter_package_text(
            """# Chapter Notes
Chapter theory.

# Short Answer Questions
Question 1: Explain one point.
Answer: Complete answer.

# Numericals
Question 1: Find the value.
Solution: $x=2$.
"""
        )
        drafts = build_school_chapter_package_drafts(package, CONTEXT, summary="Chapter summary")
        notes = [item for item in drafts if item["contentType"] == "school-notes"]
        questions = [item for item in drafts if item["contentType"] in {"school-question", "school-numerical"}]
        self.assertEqual(len(notes), 1)
        self.assertEqual(notes[0]["body"], "Chapter theory.")
        self.assertEqual(len(questions), 2)
        self.assertEqual(
            {item["fields"]["type"] for item in questions},
            {"sa", "numerical"},
        )
        self.assertEqual({item["context"]["chapterId"] for item in drafts}, {CONTEXT["chapterId"]})
        self.assertTrue(all(item.get("chapterPackage") for item in drafts))

    def test_supports_notes_only_and_question_only_packages(self):
        notes_only = parse_school_chapter_package_text("# Chapter Notes\nOnly theory.")
        self.assertEqual(notes_only["total_questions"], 0)
        self.assertEqual(len(build_school_chapter_package_drafts(notes_only, CONTEXT)), 1)

        questions_only = parse_school_chapter_package_text(
            "# Long Answer Questions\nQuestion 1: Explain.\nAnswer: Full answer."
        )
        self.assertEqual(questions_only["total_questions"], 1)
        self.assertEqual(
            build_school_chapter_package_drafts(questions_only, CONTEXT)[0]["fields"]["type"],
            "la",
        )

    def test_rejects_question_answer_pairs_without_a_section_heading(self):
        with self.assertRaisesRegex(ValueError, "inside the Chapter Notes section"):
            parse_school_chapter_package_text(
                "Question 1: Define a term.\nAnswer: The definition."
            )

    def test_mixed_numerical_and_derivation_heading_routes_by_question_wording(self):
        package = parse_school_chapter_package_text(
            """# Numericals / Derivations
Question 1: Calculate speed when distance is 20 m and time is 4 s.
Solution: $v=20/4=5$ m/s.

Question 2: Derive the expression for final velocity.
Solution: Starting from acceleration, derive the required formula.
"""
        )
        self.assertEqual(len(package["question_groups"]["numerical"]), 1)
        self.assertEqual(len(package["question_groups"]["derivation"]), 1)
        drafts = build_school_chapter_package_drafts(package, CONTEXT)
        types = [item["fields"]["type"] for item in drafts]
        self.assertCountEqual(types, ["numerical", "derivation"])

    def test_identical_question_text_in_different_sections_gets_distinct_ids(self):
        package = parse_school_chapter_package_text(
            """# Short Answer Questions
Question 1: Explain one concept.
Answer: The same model answer.

# Long Answer Questions
Question 1: Explain one concept.
Answer: The same model answer.
"""
        )
        drafts = build_school_chapter_package_drafts(package, CONTEXT)
        self.assertEqual(len(drafts), 2)
        self.assertEqual(len({item["id"] for item in drafts}), 2)
        self.assertCountEqual([item["fields"]["type"] for item in drafts], ["sa", "la"])

    def test_rejects_unheaded_question_only_source_instead_of_turning_it_into_notes(self):
        with self.assertRaisesRegex(ValueError, "Question records were found"):
            parse_school_chapter_package_text(
                "Question 1: Define a term.\nQuestion 2: Explain the concept."
            )

    def test_rejects_question_section_without_a_complete_answer(self):
        with self.assertRaisesRegex(ValueError, "Answer"):
            parse_school_chapter_package_text(
                "# Short Questions\nQuestion 1: Explain this."
            )


    def test_rejects_unrecognised_question_heading_after_explicit_notes(self):
        with self.assertRaisesRegex(ValueError, "Unrecognised question-section heading"):
            parse_school_chapter_package_text(
                """# Chapter Notes
Chapter theory.

# Short Question Answers
Question 1: Explain the concept.
Answer: Full model answer.
"""
            )

    def test_rejects_question_pairs_inside_notes_even_when_notes_heading_exists(self):
        with self.assertRaisesRegex(ValueError, "inside the Chapter Notes section"):
            parse_school_chapter_package_text(
                """# Chapter Notes
Chapter theory.
Question 1: Explain the concept.
Answer: Full model answer.
"""
            )

    def test_question_lines_without_terminal_punctuation_are_not_mistaken_for_headings(self):
        package = parse_school_chapter_package_text(
            """# Short Answer Questions
Question 1: Explain the concept
Answer: Full model answer
"""
        )
        self.assertEqual(package["counts"], {"short": 1})
        self.assertEqual(package["question_groups"]["short"][0]["question"], "Explain the concept")

    def test_recognises_common_pdf_heading_variants(self):
        package = parse_school_chapter_package_text(
            """# Chapter Notes
Theory.

Very Short Questions and Answers
Question 1: Define a term.
Answer: The definition.

Numerical Questions and Answers
Question 1: Calculate the result.
Solution: $x=4$.
"""
        )
        self.assertEqual(package["counts"], {"vsa": 1, "numerical": 1})

    def test_recognises_short_and_long_answer_pdf_headings(self):
        package = parse_school_chapter_package_text(
            """# Chapter Notes
Theory.

Short Answers
Question 1: Explain the concept
Answer: Full model answer

Long Answers
Question 1: Describe the process
Answer: Detailed answer
"""
        )
        self.assertEqual(package["counts"], {"short": 1, "long": 1})

    def test_recognises_unmarked_full_answer_bank_heading_variants(self):
        package = parse_school_chapter_package_text(
            """Chapter Notes
Theory.

Short Answer Questions and Answers
Question 1: Explain the concept.
Answer: The complete model answer.

Long Answer Questions and Answers
Question 1: Describe the process.
Answer: The full detailed answer.
"""
        )
        self.assertEqual(package["counts"], {"short": 1, "long": 1})

    def test_rejects_q_dot_number_and_numbered_qa_inside_notes(self):
        for question_text in (
            "Q.1 Define a term.\nAnswer: A definition.",
            "1. Define a term.\nAnswer: A definition.",
        ):
            with self.subTest(question_text=question_text):
                with self.assertRaisesRegex(ValueError, "inside the Chapter Notes section"):
                    parse_school_chapter_package_text("# Chapter Notes\nTheory.\n" + question_text)

    def test_rejects_non_school_context(self):
        package = parse_school_chapter_package_text("# Chapter Notes\nTheory.")
        with self.assertRaisesRegex(ValueError, "valid School Grade"):
            build_school_chapter_package_drafts(package, {"programme": "csit"})


if __name__ == "__main__":
    unittest.main()
