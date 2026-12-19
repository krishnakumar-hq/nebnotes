"""Source-aware static repository & School MCQ publishing adapter.

Preserves `SolvedQuestion` (`type: 'mcq'`) and `ChapterNote` schemas, never duplicates static
records into D1, and stages clean-worktree PR branches against `origin/master`.
"""
from __future__ import annotations

import json
import re
from pathlib import Path
from typing import Any


def build_school_mcq_record(
    *,
    mcq_id: str,
    grade: str,
    subject_id: str,
    chapter_id: str,
    question_text: str,
    options: dict[str, str],
    correct_key: str,
    explanation: str = "",
    stream: str = "",
    marks: int = 1,
    difficulty: str = "medium",
    topic_title: str = "",
    curriculum_ref: str = "",
    source_references: list[dict] | None = None,
    status: str = "published",
) -> dict[str, Any]:
    """Build a canonical `SolvedQuestion` (`type: 'mcq'`) record matching `shared/types.ts`."""
    q_text = (question_text or "").strip()
    if not q_text:
        raise ValueError("MCQ question statement is required.")
    key = (correct_key or "").strip().upper()
    if key not in ("A", "B", "C", "D"):
        raise ValueError("Correct answer key must be A, B, C, or D.")
    formatted_options = []
    for k in ("A", "B", "C", "D"):
        opt_text = (options.get(k) or "").strip()
        if not opt_text:
            raise ValueError(f"Option {k} text is required.")
        formatted_options.append({"key": k, "text": opt_text})

    record: dict[str, Any] = {
        "id": (mcq_id or "").strip(),
        "chapterId": chapter_id,
        "subjectId": subject_id,
        "grade": str(grade),
        "type": "mcq",
        "questionText": q_text,
        "marks": int(marks),
        "difficulty": difficulty if difficulty in ("easy", "medium", "hard") else "medium",
        "intermediateSteps": [explanation.strip()] if explanation.strip() else [],
        "finalAnswer": f"Option {key}: {options[key].strip()}",
        "options": formatted_options,
        "correctOptionKey": key,
        "mcqExplanation": explanation.strip(),
        "status": status,
        "sourceReferences": source_references or [],
    }
    if stream:
        record["stream"] = stream
    if topic_title.strip():
        record["topicTitle"] = topic_title.strip()
    if curriculum_ref.strip():
        record["curriculumRef"] = curriculum_ref.strip()
    return record


def find_static_source_module(repo: Path, record_id: str) -> str | None:
    """Locate which `shared/data/*.ts` or `shared/data/editor-content/**/*.json` defines `record_id`."""
    if not record_id:
        return None
    data_dir = repo / "shared/data"
    if not data_dir.is_dir():
        return None
    needle = f'"{record_id}"'
    needle_sq = f"'{record_id}'"
    for p in data_dir.rglob("*"):
        if not p.is_file() or p.suffix not in (".ts", ".json"):
            continue
        if p.name == "mcqAnswerKeyMap.ts":
            continue
        try:
            text = p.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        if needle in text or needle_sq in text:
            return p.relative_to(repo).as_posix()
    return None
