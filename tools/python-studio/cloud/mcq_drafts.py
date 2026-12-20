"""Safe private MCQ draft payload construction for a selected school lesson."""
from __future__ import annotations

import uuid
from typing import Any


_OPTION_KEYS = ("A", "B", "C", "D")


def _get(item: Any, key: str, default: Any = None) -> Any:
    if isinstance(item, dict):
        return item.get(key, default)
    return getattr(item, key, default)


def build_private_mcq_draft(item: Any, context: dict[str, Any], *, record_id: str | None = None) -> dict[str, Any]:
    """Build one private cloud-draft document tied to exact Grade/Subject/Chapter IDs.

    This deliberately creates a draft, never a public question record or a GitHub
    source-file mutation. Answer keys stay inside the private draft branch.
    """
    if not isinstance(context, dict) or context.get("programme") != "school":
        raise ValueError("A school lesson context is required for MCQ drafts.")
    grade = str(context.get("grade") or "").strip()
    subject_id = str(context.get("subjectId") or "").strip()
    chapter_id = str(context.get("chapterId") or "").strip()
    if not grade or not subject_id or not chapter_id:
        raise ValueError("Choose an exact Grade, Subject and Chapter before saving MCQs.")

    question = str(_get(item, "question_text", "") or "").strip()
    if not question:
        raise ValueError("An imported MCQ is missing its question text.")

    options_source = _get(item, "options", {}) or {}
    options = []
    for key in _OPTION_KEYS:
        if isinstance(options_source, dict):
            text = str(options_source.get(key, "") or "").strip()
        else:
            text = ""
        options.append({"key": key, "text": text})

    key = str(_get(item, "correct_key", "") or "").strip().upper()
    needs_review = bool(_get(item, "needs_review", False))
    review_reasons = _get(item, "review_reasons", []) or []
    item_number = _get(item, "number", None)
    marks = _get(item, "marks", 1)

    safe_record_id = str(record_id or f"mcq-{uuid.uuid4().hex[:12]}").strip()
    safe_record_id = "".join(ch for ch in safe_record_id if ch.isalnum() or ch in "-_")[:90]
    if not safe_record_id:
        raise ValueError("Unable to create a safe MCQ draft ID.")

    record = {
        "id": safe_record_id,
        "type": "mcq",
        "topicTitle": str(context.get("topicTitle") or "").strip(),
        "subtopicTitle": str(context.get("subtopicTitle") or "").strip(),
        "grade": grade,
        "stream": str(context.get("stream") or ""),
        "subjectId": subject_id,
        "chapterId": chapter_id,
        "questionText": question,
        "options": options,
        "marks": int(marks or 1),
        "difficulty": "medium",
        "status": "needs_review" if needs_review else "draft",
        "mcqExplanation": str(_get(item, "explanation", "") or "").strip(),
        "sourceQuestionNumber": item_number,
        "reviewReasons": [str(reason) for reason in review_reasons],
    }
    if key in _OPTION_KEYS:
        record["correctOptionKey"] = key

    lesson_label = str(context.get("label") or f"Grade {grade} / {subject_id} / {chapter_id}")
    return {
        "id": f"mcq-draft-{safe_record_id}",
        "contentType": "school-mcq-draft",
        "title": question[:120] or f"Imported MCQ {item_number or ''}".strip(),
        "record": record,
        "context": {
            "programme": "school",
            "grade": grade,
            "stream": str(context.get("stream") or ""),
            "subjectId": subject_id,
            "chapterId": chapter_id,
            "topicTitle": str(context.get("topicTitle") or "").strip(),
            "subtopicTitle": str(context.get("subtopicTitle") or "").strip(),
            "label": lesson_label,
        },
        "status": "draft",
    }
