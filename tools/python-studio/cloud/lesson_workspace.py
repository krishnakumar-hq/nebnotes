"""Lesson-scoped local draft lookup for NEB Notes Python Studio.

A lesson can own several independent material records (notes, short answers,
long answers, numericals, assignments, etc.). These helpers let the editor
reopen the matching draft without conflating the different record types.
"""
from __future__ import annotations

import json
import os
import tempfile
import uuid
from datetime import datetime, timezone
from pathlib import Path
from typing import Any, Mapping, Sequence

LESSON_CONTEXT_FIELDS = (
    "programme",
    "grade",
    "stream",
    "subjectId",
    "chapterId",
    "courseId",
    "unitId",
    "topicTitle",
    "subtopicTitle",
)

LEGACY_QUESTION_LABEL = "Short / long answer"


def normalize_content_label(draft: dict[str, Any]) -> str:
    """Return the current UI label for a saved draft, including legacy records."""
    if str(draft.get("contentType") or "") == "school-mcq-draft":
        return "Multiple-choice question (private draft)"
    label = str(draft.get("contentLabel") or "").strip()
    if label == LEGACY_QUESTION_LABEL:
        question_type = str((draft.get("fields") or {}).get("type") or "sa").strip().lower()
        return "Long-answer question" if question_type in {"la", "long", "long_answer", "essay"} else "Short-answer question"
    return label


def lesson_context_signature(context: dict[str, Any] | None) -> tuple[tuple[str, str], ...]:
    """Build a stable identity for one curriculum location, including its topic path."""
    source = context if isinstance(context, dict) else {}
    return tuple(
        (key, str(source.get(key) or "").strip())
        for key in LESSON_CONTEXT_FIELDS
    )


def list_lesson_drafts(
    drafts_root: Path,
    context: dict[str, Any],
) -> list[dict[str, Any]]:
    """Return every valid draft for exactly one lesson/topic, newest first."""
    if not drafts_root.is_dir():
        return []
    signature = lesson_context_signature(context)
    found: list[tuple[str, float, dict[str, Any]]] = []
    for path in drafts_root.glob("*.json"):
        if path.name in {"recovery.json", "publishing-history.json"}:
            continue
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
            if not isinstance(data, dict) or not data.get("contentType"):
                continue
            if lesson_context_signature(data.get("context")) != signature:
                continue
            updated = str(data.get("updatedAt") or data.get("createdAt") or "")
            found.append((updated, path.stat().st_mtime, data))
        except (OSError, ValueError, TypeError):
            continue
    found.sort(key=lambda item: (item[0], item[1]), reverse=True)
    return [item[2] for item in found]


def find_lesson_draft(
    drafts_root: Path,
    *,
    content_type: str,
    content_label: str,
    context: dict[str, Any],
) -> dict[str, Any] | None:
    """Find the latest draft for one lesson, material type and type-specific label."""
    for draft in list_lesson_drafts(drafts_root, context):
        if str(draft.get("contentType") or "") != content_type:
            continue
        if normalize_content_label(draft) != content_label:
            continue
        return draft
    return None



def build_private_lesson_mcq_draft(
    item: Mapping[str, Any],
    context: dict[str, Any],
    *,
    draft_id: str | None = None,
    difficulty: str = "medium",
    source_label: str = "Python Studio MCQ import",
) -> dict[str, Any]:
    """Build one private MCQ draft attached to a specific school lesson.

    The answer key is intentionally retained only in private draft data. This
    record must not be sent through the generic public content publisher.
    """
    question = str(item.get("question_text") or item.get("question") or "").strip()
    if not question:
        raise ValueError("An MCQ draft must contain a question statement.")
    options_source = item.get("options") or {}
    if isinstance(options_source, list):
        options = {
            key: str(next((opt.get("text", "") for opt in options_source
                           if isinstance(opt, dict) and str(opt.get("key", "")).upper() == key), ""))
            for key in ("A", "B", "C", "D")
        }
    elif isinstance(options_source, Mapping):
        options = {key: str(options_source.get(key) or "").strip() for key in ("A", "B", "C", "D")}
    else:
        options = {key: "" for key in ("A", "B", "C", "D")}

    correct = str(item.get("correct_key") or item.get("correctOptionKey") or "").strip().upper()
    review_reasons = list(item.get("review_reasons") or item.get("reviewReasons") or [])
    needs_review = bool(item.get("needs_review") or item.get("needsReview") or review_reasons)
    if not all(options.get(key, "").strip() for key in ("A", "B", "C", "D")):
        needs_review = True
        if not any("option" in str(reason).lower() for reason in review_reasons):
            review_reasons.append("One or more A–D options are missing.")
    if correct not in {"A", "B", "C", "D"}:
        needs_review = True
        if not any("answer" in str(reason).lower() for reason in review_reasons):
            review_reasons.append("Correct answer key is missing or requires review.")

    lesson = dict(context or {})
    if lesson.get("programme") != "school" or not lesson.get("chapterId") or not lesson.get("subjectId"):
        raise ValueError("Choose a valid Grade, subject and chapter before saving lesson MCQs.")

    now = datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")
    uid = draft_id or f"draft-mcq-{uuid.uuid4().hex[:16]}"
    number = item.get("number") or item.get("questionNumber") or 1
    title = f"MCQ {number}: {question[:105]}".strip()
    fields = {
        "type": "mcq",
        "options": [{"key": key, "text": options[key]} for key in ("A", "B", "C", "D")],
        "correctOptionKey": correct,
        "mcqExplanation": str(item.get("explanation") or item.get("mcqExplanation") or "").strip(),
        "marks": max(1, int(item.get("marks") or 1)),
        "difficulty": difficulty if difficulty in {"easy", "medium", "hard"} else "medium",
        "needsReview": needs_review,
        "reviewReasons": [str(reason) for reason in review_reasons],
        "topicTitle": str(lesson.get("topicTitle") or "").strip(),
        "curriculumRef": str(item.get("curriculum_ref") or item.get("curriculumRef") or "").strip(),
        "source": source_label,
    }
    return {
        "schemaVersion": 1,
        "id": uid,
        "contentType": "school-mcq-draft",
        "contentLabel": "Multiple-choice question (private draft)",
        "title": title,
        "summary": str(lesson.get("label") or f"Grade {lesson.get('grade')} · {lesson.get('subjectName') or lesson.get('subjectId')} · {lesson.get('chapterTitle') or lesson.get('chapterId')}"),
        "question": question,
        "body": "",
        "fields": fields,
        "context": lesson,
        "status": "needs_review" if needs_review else "draft",
        "createdAt": now,
        "updatedAt": now,
    }


def save_private_lesson_mcq_drafts(
    drafts_root: Path,
    items: Sequence[Mapping[str, Any]],
    context: dict[str, Any],
    *,
    difficulty: str = "medium",
    draft_ids: Sequence[str | None] | None = None,
) -> list[dict[str, Any]]:
    """Save an imported MCQ batch as separate private lesson drafts.

    Each file is written atomically. Optional draft_ids let the MCQ manager
    update an existing private item instead of creating a duplicate.
    """
    if not items:
        raise ValueError("There are no parsed MCQs to save.")
    drafts_root.mkdir(parents=True, exist_ok=True)
    saved: list[dict[str, Any]] = []
    if draft_ids is not None and len(draft_ids) != len(items):
        raise ValueError("draft_ids length must match the imported MCQ item count.")
    for index, item in enumerate(items):
        draft_id = draft_ids[index] if draft_ids is not None else None
        draft = build_private_lesson_mcq_draft(
            item, context, difficulty=difficulty, draft_id=draft_id
        )
        destination = drafts_root / f"{draft['id']}.json"
        fd, temp_name = tempfile.mkstemp(prefix=f".{draft['id']}-", suffix=".tmp", dir=drafts_root)
        try:
            with os.fdopen(fd, "w", encoding="utf-8", newline="\n") as handle:
                json.dump(draft, handle, ensure_ascii=False, indent=2)
                handle.write("\n")
                handle.flush()
                os.fsync(handle.fileno())
            os.replace(temp_name, destination)
        finally:
            try:
                os.unlink(temp_name)
            except FileNotFoundError:
                pass
        saved.append(draft)
    return saved
