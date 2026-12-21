"""Context-aware local draft selection for the NEB Notes Python Studio workspace."""
from __future__ import annotations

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
    "Vocabulary question": "vocabulary",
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

MCQ_CONTENT_LABEL = "Multiple-choice question (MCQ)"


VISIBLE_CONTENT_LABELS = (
    "Chapter notes",
    "Very short answer question",
    "Short answer question",
    "Long answer question",
    MCQ_CONTENT_LABEL,
    "Conceptual question",
    "Definition question",
    "Vocabulary question",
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
        fields.extend(("grade", "subjectId", "chapterId"))
    elif programme == "csit":
        fields.extend(("courseId", "unitId"))
    else:
        fields.extend(("grade", "subjectId", "chapterId", "courseId", "unitId"))
    return tuple((key, str(source.get(key) or "").strip()) for key in fields)


def contexts_match_for_lesson(left: dict[str, Any] | None, right: dict[str, Any] | None) -> bool:
    """Match stable IDs; compare stream when both old/new records actually contain it."""
    if context_identity(left) != context_identity(right):
        return False
    left_context = left if isinstance(left, dict) else {}
    right_context = right if isinstance(right, dict) else {}
    if left_context.get("programme") == "school":
        left_stream = str(left_context.get("stream") or "").strip()
        right_stream = str(right_context.get("stream") or "").strip()
        return not (left_stream and right_stream and left_stream != right_stream)
    return True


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
    return contexts_match_for_lesson(stored_context, context)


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



def draft_has_authored_content(draft: dict[str, Any]) -> bool:
    """Distinguish an empty default form from an authored record worth persisting."""
    if not isinstance(draft, dict):
        return False
    for key in ("summary", "question", "body"):
        if str(draft.get(key) or "").strip():
            return True

    title = str(draft.get("title") or "").strip()
    context = draft.get("context") if isinstance(draft.get("context"), dict) else {}
    default_title = str(context.get("chapterTitle") or context.get("unitTitle") or "").strip()
    if title and title != default_title:
        return True

    raw_fields = draft.get("fieldsText")
    if isinstance(raw_fields, str) and raw_fields.strip() not in {"", "{}", "null"}:
        return True

    fields = draft.get("fields") if isinstance(draft.get("fields"), dict) else {}
    authored_lists = (
        "definitions", "formulas", "stepByStepExamples", "quickRevisionPoints",
        "commonMistakesToAvoid", "keyGlossary", "sourceReferences",
        "givenData", "intermediateSteps", "subQuestions", "questions",
        "attachments", "keyPointsNeededForFullMarks",
    )
    for key in authored_lists:
        value = fields.get(key)
        if isinstance(value, list) and value:
            return True

    for key in (
        "finalAnswer", "toCalculateOrProve", "relevantFormula", "solutionSummary",
        "introduction", "description", "instructions", "image", "attachmentUrl",
        "portalUrl", "portalName", "source", "sourceUrl", "officialSourceUrl",
    ):
        if str(fields.get(key) or "").strip():
            return True

    sections = fields.get("sections")
    if isinstance(sections, list):
        for section in sections:
            if isinstance(section, dict) and (
                section.get("questions")
                or str(section.get("instructions") or "").strip() not in {"", "Answer all questions."}
            ):
                return True
    return False


_LABEL_BY_QUESTION_TYPE = {
    "vsa": "Very short answer question",
    "sa": "Short answer question",
    "la": "Long answer question",
    "conceptual": "Conceptual question",
    "definition": "Definition question",
    "vocabulary": "Vocabulary question",
    "diagram": "Diagram-based question",
    "comprehension": "Comprehension question",
    "critical_thinking": "Critical-thinking question",
    "grammar": "Grammar question",
    "writing": "Writing question",
    "numerical": "Numerical question",
    "derivation": "Derivation / proof",
}


def display_content_label_for_draft(draft: dict[str, Any]) -> str:
    """Translate legacy generic resource labels into the visible specific content choice."""
    label = str(draft.get("contentLabel") or "").strip()
    fields = draft.get("fields") if isinstance(draft.get("fields"), dict) else {}
    qtype = str(fields.get("type") or "").strip()
    if label == "Short / long answer":
        return _LABEL_BY_QUESTION_TYPE.get(qtype, "Short answer question")
    if label == "Numerical / derivation":
        return "Derivation / proof" if qtype == "derivation" else "Numerical question"
    return label or "Chapter notes"

def question_type_for_label(label: str) -> str:
    """Resolve the public SolvedQuestion type represented by the selected editor label."""
    return QUESTION_TYPE_BY_LABEL.get(label, "sa")
