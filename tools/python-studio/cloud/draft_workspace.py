"""Context-aware local draft selection for the NEB Notes Python Studio workspace."""
from __future__ import annotations

from datetime import datetime
from typing import Any, Iterable


_CONTEXT_FIELDS = (
    "programme",
    "grade",
    "subjectId",
    "chapterId",
    "courseId",
    "unitId",
)

QUESTION_TYPE_BY_LABEL = {
    "Very short answer question": "vsa",
    "Short answer question": "sa",
    "Long answer question": "la",
    "Conceptual question": "conceptual",
    "Definition question": "definition",
    "Diagram-based question": "diagram",
    "Comprehension question": "comprehension",
    "Critical-thinking question": "critical_thinking",
    "Grammar question": "grammar",
    "Writing question": "writing",
    "Numerical question": "numerical",
    "Derivation / proof": "derivation",
    # Legacy labels remain readable when older drafts are opened.
    "Short / long answer": "sa",
    "Numerical / derivation": "numerical",
}

VISIBLE_CONTENT_LABELS = (
    "Chapter notes",
    "Very short answer question",
    "Short answer question",
    "Long answer question",
    "Conceptual question",
    "Definition question",
    "Diagram-based question",
    "Comprehension question",
    "Critical-thinking question",
    "Grammar question",
    "Writing question",
    "Numerical question",
    "Derivation / proof",
    "Important question",
    "Assignment with solution",
    "Model question paper",
    "Bachelor course resource",
    "Notice / announcement",
    "Examination result information",
    "Academic calendar event",
)


def context_identity(context: dict[str, Any] | None) -> tuple[tuple[str, str], ...]:
    """Stable lesson identity; display labels and mutable titles are deliberately excluded."""
    source = context if isinstance(context, dict) else {}
    programme = source.get("programme")
    fields = ["programme"]
    if programme == "school":
        fields.extend(("grade", "subjectId", "chapterId", "topicTitle", "subtopicTitle"))
    elif programme == "csit":
        fields.extend(("courseId", "unitId", "topicTitle", "subtopicTitle"))
    else:
        fields.extend(("grade", "subjectId", "chapterId", "courseId", "unitId"))
    return tuple((key, str(source.get(key) or "").strip()) for key in fields)


def draft_matches_workspace(
    draft: dict[str, Any],
    *,
    content_type: str,
    content_label: str,
    context: dict[str, Any] | None,
    exclude_id: str | None = None,
) -> bool:
    """Match a private draft to one exact lesson and one specific resource type."""
    if not isinstance(draft, dict):
        return False
    if exclude_id and str(draft.get("id") or "") == exclude_id:
        return False
    if draft.get("contentType") != content_type:
        return False
    # Content labels distinguish short, long, numerical, and other independently
    # authored resource variants that share one website record collection.
    stored_label = str(draft.get("contentLabel") or "")
    label_matches = stored_label == content_label
    if not label_matches and stored_label == "Short / long answer" and content_label in QUESTION_TYPE_BY_LABEL:
        stored_fields = draft.get("fields") if isinstance(draft.get("fields"), dict) else {}
        label_matches = str(stored_fields.get("type") or "sa") == question_type_for_label(content_label)
    if not label_matches and stored_label == "Numerical / derivation" and content_label in QUESTION_TYPE_BY_LABEL:
        stored_fields = draft.get("fields") if isinstance(draft.get("fields"), dict) else {}
        label_matches = str(stored_fields.get("type") or "numerical") == question_type_for_label(content_label)
    if not label_matches:
        return False
    stored_context = draft.get("context")
    if not isinstance(stored_context, dict):
        return False
    return context_identity(stored_context) == context_identity(context)


def _sort_timestamp(draft: dict[str, Any]) -> str:
    value = draft.get("updatedAt") or draft.get("createdAt") or ""
    return str(value)


def find_matching_workspace_draft(
    drafts: Iterable[dict[str, Any]],
    *,
    content_type: str,
    content_label: str,
    context: dict[str, Any] | None,
    exclude_id: str | None = None,
) -> dict[str, Any] | None:
    """Return the most recently updated matching item, without merging separate questions."""
    matches = [
        draft for draft in drafts
        if draft_matches_workspace(
            draft,
            content_type=content_type,
            content_label=content_label,
            context=context,
            exclude_id=exclude_id,
        )
    ]
    if not matches:
        return None
    return max(matches, key=_sort_timestamp)


def question_type_for_label(label: str) -> str:
    """Resolve the public SolvedQuestion type represented by the selected editor label."""
    return QUESTION_TYPE_BY_LABEL.get(label, "sa")
