"""Lesson-scoped local draft lookup for NEB Notes Python Studio.

A lesson can own several independent material records (notes, short answers,
long answers, numericals, assignments, etc.). These helpers let the editor
reopen the matching draft without conflating the different record types.
"""
from __future__ import annotations

import json
from pathlib import Path
from typing import Any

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
