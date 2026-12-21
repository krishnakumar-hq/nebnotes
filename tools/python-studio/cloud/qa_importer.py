"""Paste-once parser and draft builder for school question/answer banks.

The parser accepts labelled Question/Answer pairs and keeps Markdown/LaTeX
content verbatim. It deliberately does not parse MCQs; those use the dedicated
MCQ manager and its server-side answer-key workflow.
"""
from __future__ import annotations

import copy
import hashlib
import json
import re
from datetime import datetime, timezone
from typing import Any, Mapping, Sequence


QUESTION_MARKER = re.compile(
    r"^(?:(?:Q(?:uestion)?\.?(?=\s|[0-9#.:)\-–]|$))|प्रश्न)\s*(?:(?:No\.?|#)\s*)?"
    r"([0-9]{1,3}(?:\([A-Za-z]\))?)?\s*(?:[.):\-–]\s*)?(.*)$",
    re.IGNORECASE,
)
ANSWER_MARKER = re.compile(
    r"^(?:Ans(?:wer)?|Solution|Soln|उत्तर)"
    r"(?=\s|#|No\.?|[.):\-–]|$)\s*(?:(?:No\.?|#)\s*)?"
    r"[0-9]{0,3}\s*(?:[.):\-–]\s*)?(.*)$",
    re.IGNORECASE,
)
NUMBERED_QUESTION = re.compile(
    r"^([0-9]{1,3}(?:\([A-Za-z]\))?)[.)]\s+(.+)$"
)
SUPPORTED_BULK_TYPES = {"school-question", "school-numerical", "school-important"}
VALID_QUESTION_TYPES = {
    "vsa", "sa", "la", "conceptual", "numerical", "derivation",
    "definition", "diagram", "vocabulary", "comprehension",
    "critical_thinking", "grammar", "writing",
}
MAX_BULK_QUESTIONS = 250


def _clean_marker_line(value: str) -> str:
    """Remove only wrappers around a leading marker, not authored Markdown."""
    line = value.strip()
    line = re.sub(r"^\s{0,3}#{1,6}\s*", "", line)
    line = re.sub(r"^(?:\*\*(.*?)\*\*|__(.*?)__)", lambda match: match.group(1) or match.group(2), line)
    return line.strip()


def parse_qa_text(text: str, *, max_items: int = MAX_BULK_QUESTIONS) -> list[dict[str, str]]:
    """Parse labelled question/answer pairs from one pasted text document.

    Supported question starts include Q1:, Question 1:, Q. and numbered
    headings such as 1. Define... . Answer starts include Answer:, Ans:,
    Solution: and उत्तर:. Answer paragraphs, Markdown and LaTeX are retained.
    A plain numbered question inside an answer is treated as the next question
    only when it starts after a blank line; explicit Q/Question labels are
    preferred when answers contain numbered working steps.
    """
    if not isinstance(text, str) or not text.strip():
        raise ValueError("Paste your questions and answers first.")
    if not isinstance(max_items, int) or max_items < 1:
        raise ValueError("max_items must be a positive integer.")

    records: list[dict[str, str]] = []
    current: dict[str, Any] | None = None
    mode: str | None = None
    previous_blank = True

    def finish(line_number: int) -> None:
        nonlocal current, mode
        if current is None:
            return
        question = "\n".join(current["question"]).strip()
        answer = "\n".join(current["answer"]).strip()
        number = str(current.get("number") or (len(records) + 1))
        if not question:
            raise ValueError(
                f"Question {number} has no question text (near line {line_number})."
            )
        if not answer:
            raise ValueError(
                f"Question {number} has no Answer / Ans / Solution section."
            )
        records.append({"number": number, "question": question, "answer": answer})
        if len(records) > max_items:
            raise ValueError(
                f"This import contains more than {max_items} questions. Split it into smaller batches."
            )
        current = None
        mode = None

    for line_number, raw_line in enumerate(text.splitlines(), start=1):
        if not raw_line.strip():
            if current is not None and mode is not None:
                target = current[mode]
                if target and target[-1] != "":
                    target.append("")
            previous_blank = True
            continue

        line = _clean_marker_line(raw_line)
        if not line or line in {"---", "***", "___"}:
            previous_blank = True
            continue

        question_match = QUESTION_MARKER.match(line)
        numbered_match = NUMBERED_QUESTION.match(line)

        if question_match:
            if current is not None:
                if mode != "answer":
                    number = current.get("number") or (len(records) + 1)
                    raise ValueError(
                        f"Question {number} starts before the previous question has an Answer / Solution section (line {line_number})."
                    )
                finish(line_number)
            current = {
                "number": question_match.group(1) or str(len(records) + 1),
                "question": [],
                "answer": [],
                "bare_numbered": False,
            }
            mode = "question"
            if question_match.group(2).strip():
                current["question"].append(question_match.group(2).strip())
            previous_blank = False
            continue

        # A bare numbered heading is supported at the start of an item, or
        # after a blank line once the previous answer has started.
        if numbered_match and (
            current is None or (
                mode == "answer" and previous_blank and current["answer"] and current.get("bare_numbered")
            )
        ):
            if current is not None:
                finish(line_number)
            current = {
                "number": numbered_match.group(1),
                "question": [numbered_match.group(2).strip()],
                "answer": [],
                "bare_numbered": True,
            }
            mode = "question"
            previous_blank = False
            continue

        answer_match = ANSWER_MARKER.match(line)
        if answer_match and current is not None and mode == "question":
            if not "\n".join(current["question"]).strip():
                raise ValueError(
                    f"Question {current.get('number')} is missing its question text (line {line_number})."
                )
            mode = "answer"
            if answer_match.group(1).strip():
                current["answer"].append(answer_match.group(1).strip())
            previous_blank = False
            continue

        if current is None:
            # A document title is fine, but silently discarding ordinary text
            # before the first question would risk losing a real question.
            if raw_line.lstrip().startswith("#"):
                previous_blank = False
                continue
            raise ValueError(
                f"Could not identify a question at line {line_number}. Start each item with Q1:, Question 1:, or '1. Question text'."
            )

        if mode is None:
            raise ValueError(f"Import parser lost its question state near line {line_number}.")
        current[mode].append(raw_line.rstrip())
        previous_blank = False

    finish(len(text.splitlines()) + 1)
    if not records:
        raise ValueError("No complete question-and-answer pairs were found.")
    return records


def build_school_qa_drafts(
    items: Sequence[Mapping[str, Any]],
    context: Mapping[str, Any],
    *,
    content_label: str,
    content_type: str,
    base_fields: Mapping[str, Any] | None = None,
    summary: str = "",
) -> list[dict[str, Any]]:
    """Create one curriculum-bound private draft per parsed question/answer."""
    if content_type not in SUPPORTED_BULK_TYPES:
        raise ValueError(
            "Bulk Q&A import is for short/long questions, numericals and important questions. Use the separate MCQ manager for MCQs."
        )
    if not isinstance(context, Mapping):
        raise ValueError("Select a Grade, Subject and Chapter before importing questions.")
    ctx = copy.deepcopy(dict(context))
    if (
        ctx.get("programme") != "school"
        or not ctx.get("subjectId")
        or not ctx.get("chapterId")
        or str(ctx.get("grade") or "") not in {str(n) for n in range(6, 13)}
    ):
        raise ValueError("Select a valid School Grade, Subject and Chapter before importing questions.")
    if not items or len(items) > MAX_BULK_QUESTIONS:
        raise ValueError(f"Import between 1 and {MAX_BULK_QUESTIONS} question-and-answer pairs.")

    template_fields = copy.deepcopy(dict(base_fields or {}))
    if content_type in {"school-question", "school-numerical"}:
        question_type = str(template_fields.get("type") or ("numerical" if content_type == "school-numerical" else "sa"))
        if question_type not in VALID_QUESTION_TYPES:
            raise ValueError(f"Unsupported question type for bulk import: {question_type}")
        if content_type == "school-numerical" and question_type not in {"numerical", "derivation"}:
            raise ValueError("Numerical bulk imports must use Numerical question or Derivation / proof.")
    else:
        question_type = ""

    now = datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")
    chapter_label = str(ctx.get("label") or (
        f"Grade {ctx.get('grade')} · {ctx.get('subjectName') or ctx.get('subjectId')} · "
        f"{ctx.get('chapterTitle') or ctx.get('chapterId')}"
    ))
    batch_summary = summary.strip() or f"{chapter_label} · Bulk-imported question bank"
    result: list[dict[str, Any]] = []
    seen_ids: set[str] = set()

    for index, item in enumerate(items, start=1):
        if not isinstance(item, Mapping):
            raise ValueError(f"Imported item {index} is not a question/answer object.")
        question = str(item.get("question") or "").strip()
        answer = str(item.get("answer") or "").strip()
        if not question or not answer:
            raise ValueError(f"Imported item {index} must have both a question and an answer.")
        number = str(item.get("number") or index).strip()
        fields = copy.deepcopy(template_fields)
        if content_type in {"school-question", "school-numerical"}:
            fields["type"] = question_type
            fields["finalAnswer"] = answer
            fields["intermediateSteps"] = []
            fields["questionNumber"] = number
        else:
            fields.setdefault("category", "high_priority")
            fields.setdefault("frequencyLabel", "Editorial priority")
            fields.setdefault("importanceRating", 3)
            fields.setdefault("defensibleBasis", "Curriculum-aligned and exam-relevant")
            fields.setdefault("marks", 5)

        title = f"{content_label} {number}: {question}"
        if len(title) > 180:
            title = title[:177].rstrip() + "..."
        identity = {
            "contentType": content_type,
            "context": ctx,
            "number": number,
            "question": question,
            "answer": answer,
        }
        digest = hashlib.sha256(
            json.dumps(identity, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")
        ).hexdigest()[:20]
        draft_id = "draft-qa-" + digest
        if draft_id in seen_ids:
            raise ValueError(f"Question {number} is duplicated in this pasted batch.")
        seen_ids.add(draft_id)
        result.append({
            "schemaVersion": 2,
            "id": draft_id,
            "contentType": content_type,
            "contentLabel": content_label,
            "title": title,
            "summary": batch_summary,
            "question": question,
            "body": answer,
            "fields": fields,
            "context": copy.deepcopy(ctx),
            "status": "draft",
            "createdAt": now,
            "updatedAt": now,
            "sourcePath": None,
            "bulkImport": {"kind": "question-answer", "position": index, "total": len(items)},
        })
    return result
