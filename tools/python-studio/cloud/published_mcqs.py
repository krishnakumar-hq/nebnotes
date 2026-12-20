"""Conversion helpers for CSIT MCQs into the server-graded published registry."""
from __future__ import annotations

import re
from typing import Any


def split_csit_mcq_questions(
    *,
    draft_id: str,
    course: dict[str, Any],
    unit: dict[str, Any],
    questions: list[Any],
) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    """Keep descriptive/long-answer questions in CSIT resources and extract MCQs safely."""
    remaining: list[dict[str, Any]] = []
    published: list[dict[str, Any]] = []
    course_id = str(course.get("id") or "").strip()
    unit_id = str(unit.get("id") or "").strip()
    semester = int(course.get("semesterNumber") or 0)

    for index, raw in enumerate(questions, start=1):
        if not isinstance(raw, dict):
            raise ValueError(f"CSIT question {index} must be an object.")
        raw_options = raw.get("options")
        is_mcq = raw.get("type") == "mcq" or isinstance(raw_options, list) and len(raw_options) > 0
        if not is_mcq:
            remaining.append(raw)
            continue

        question_text = str(raw.get("question") or raw.get("questionText") or "").strip()
        if not question_text:
            raise ValueError(f"CSIT MCQ {index} needs a question statement.")
        if not isinstance(raw_options, list) or len(raw_options) != 4:
            raise ValueError(f"CSIT MCQ {index} must contain exactly four options.")

        options: list[dict[str, str]] = []
        for option_index, option in enumerate(raw_options):
            key = "ABCD"[option_index]
            if isinstance(option, dict):
                option_text = str(option.get("text") or option.get("label") or option.get("value") or "").strip()
                if option.get("key") and str(option.get("key")).upper() != key:
                    raise ValueError(f"CSIT MCQ {index} options must be ordered A, B, C, D.")
            else:
                option_text = str(option or "").strip()
            if not option_text:
                raise ValueError(f"CSIT MCQ {index} option {key} is empty.")
            options.append({"key": key, "text": option_text})

        answer_key = str(raw.get("correctOptionKey") or "").strip().upper()
        if not answer_key and raw.get("correctIndex") is not None:
            try:
                answer_index = int(raw.get("correctIndex"))
            except (TypeError, ValueError) as exc:
                raise ValueError(f"CSIT MCQ {index} correctIndex must be an integer from 0 to 3.") from exc
            if answer_index not in range(4):
                raise ValueError(f"CSIT MCQ {index} correctIndex must be an integer from 0 to 3.")
            answer_key = "ABCD"[answer_index]
        if answer_key not in {"A", "B", "C", "D"}:
            raise ValueError(f"CSIT MCQ {index} needs a valid correctOptionKey or correctIndex.")

        explanation = str(
            raw.get("mcqExplanation") or raw.get("explanation") or raw.get("answer") or ""
        ).strip()
        if not explanation:
            raise ValueError(f"CSIT MCQ {index} needs an answer explanation.")

        proposed_id = str(raw.get("id") or f"{draft_id}-mcq-{index}").strip()
        if not re.fullmatch(r"[A-Za-z0-9:_./-]{1,120}", proposed_id):
            raise ValueError(f"CSIT MCQ {index} has an invalid question ID.")

        row: dict[str, Any] = {
            "id": proposed_id,
            "programme": "csit",
            "courseId": course_id,
            "unitId": unit_id,
            "semesterNumber": semester,
            "subjectId": course_id,
            "chapterId": unit_id,
            "type": "mcq",
            "questionText": question_text,
            "options": options,
            "correctOptionKey": answer_key,
            "mcqExplanation": explanation,
            "finalAnswer": f"Option {answer_key}: {options[ord(answer_key) - ord('A')]['text']}",
            "marks": max(1, int(raw.get("marks") or 1)),
            "difficulty": raw.get("difficulty") if raw.get("difficulty") in {"easy", "medium", "hard"} else "medium",
            "status": "published",
        }
        for key in ("topicTitle", "subtopicTitle", "curriculumRef"):
            value = raw.get(key)
            if isinstance(value, str) and value.strip():
                row[key] = value.strip()
        published.append(row)

    if not course_id or not unit_id or semester not in range(1, 9):
        if published:
            raise ValueError("CSIT MCQs must be linked to a verified course, unit and semester.")
    return remaining, published
