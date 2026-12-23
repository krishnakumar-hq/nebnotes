"""One-paste importer for complete School chapter content packages.

Section headings decide where content is stored. Notes become a ChapterNote;
answer banks become individual SolvedQuestion records. This parser never
guesses a question's type from LaTeX alone.
"""
from __future__ import annotations

import copy
import hashlib
import json
import re
from datetime import datetime, timezone
from typing import Any, Mapping

from .qa_importer import build_school_qa_drafts, parse_qa_text, MAX_BULK_QUESTIONS


_SECTION_PATTERNS = (
    ("notes", re.compile(r"^(?:chapter\s+)?notes?$|^theory(?:\s+notes?)?$|^lesson\s+notes?$|^explanation(?:s)?$", re.I)),
    ("vsa", re.compile(r"^(?:very\s+short|vsa)(?:\s+(?:answer\s+)?questions?(?:\s*(?:and|&)\s*answers?)?|\s+answers?|\s*q\s*&\s*a)?$|^one[- ]word\s+answers?$", re.I)),
    ("short", re.compile(r"^(?:short|sa)(?:\s+(?:answer\s+)?questions?(?:\s*(?:and|&)\s*answers?)?|\s+answers?|\s*q\s*&\s*a)?$", re.I)),
    ("long", re.compile(r"^(?:long|la)(?:\s+(?:answer\s+)?questions?(?:\s*(?:and|&)\s*answers?)?|\s+answers?|\s*q\s*&\s*a)?$|^essay\s+questions?$", re.I)),
    ("mixed_numerical", re.compile(r"^numericals?\s*(?:/|and|&)\s*(?:derivations?|proofs?)$", re.I)),
    ("numerical", re.compile(r"^(?:numericals?|numerical\s+(?:problems?|questions?)(?:\s*(?:and|&)\s*answers?)?|solved\s+numericals?)$", re.I)),
    ("derivation", re.compile(r"^(?:derivations?(?:\s*(?:and|&)\s*proofs?)?|proofs?|derivation\s+questions?)$", re.I)),
    ("important", re.compile(r"^(?:important|exam[- ]important)(?:\s+questions?(?:\s*(?:and|&)\s*answers?)?)?$", re.I)),
)


def _section_heading(line: str) -> str | None:
    raw = line.strip()
    is_marked = bool(re.match(r"^\s{0,3}#{1,6}\s+", raw))
    heading = re.sub(r"^\s{0,3}#{1,6}\s*", "", raw)
    heading = re.sub(r"^\*\*(.*?)\*\*$", r"\1", heading).strip()
    heading = heading.rstrip(":").strip()
    # Accept unmarked section labels commonly copied from PDFs, but avoid
    # treating ordinary sentence text as a heading.
    plain_label = len(heading) <= 64 and ("\n" not in heading)
    if not is_marked and not (plain_label and (
        heading.isupper() or heading.lower() in {
            "chapter notes", "notes", "very short questions",
            "very short answer questions", "very short questions and answers",
            "short questions", "short questions and answers", "short questions & answers",
            "short answer questions", "short answer questions and answers", "short questions and answers",
            "short questions & answers", "short answer", "short answers", "short q&a", "short q & a",
            "long questions", "long questions and answers", "long questions & answers",
            "long answer questions", "long answer questions and answers", "long answer", "long answers",
            "long q&a", "long q & a",
            "very short answer questions and answers", "very short questions & answers",
            "very short q&a", "very short answer", "very short answers",
            "numericals", "numerical questions",
            "numerical questions and answers", "numerical problems", "derivation questions",
            "derivations", "derivations and proofs",
            "numericals / derivations", "numerical / derivation", "proofs",
            "important questions", "important questions and answers",
        }
    )):
        return None
    normalized = re.sub(r"\s+", " ", heading).strip()
    for key, pattern in _SECTION_PATTERNS:
        if pattern.fullmatch(normalized):
            return key
    return None


def parse_school_chapter_package_text(raw_text: str) -> dict[str, Any]:
    """Split one pasted School chapter into notes and typed Q&A groups.

    Recommended headings:
      # Chapter Notes
      # Very Short Answer Questions
      # Short Answer Questions
      # Long Answer Questions
      # Numericals
      # Derivations / Proofs
      # or use # Numericals / Derivations for mixed source headings
      # Important Questions

    Each Q&A item uses Question 1: ... followed by Answer:, Ans: or Solution:.
    Markdown and LaTeX in all sections are preserved. Ordinary note subheadings
    remain with notes; unsupported question-like headings are rejected so they
    cannot silently leak into Chapter Notes.
    """
    if not isinstance(raw_text, str) or not raw_text.strip():
        raise ValueError("Paste the complete chapter package first.")

    sections: dict[str, list[str]] = {
        "notes": [], "vsa": [], "short": [], "long": [],
        "numerical": [], "derivation": [], "mixed_numerical": [], "important": [],
    }
    current = "notes"
    for raw_line in raw_text.splitlines():
        detected = _section_heading(raw_line)
        if detected:
            current = detected
            continue

        # Do not silently treat an unrecognised question-bank heading as a
        # Chapter Notes subheading. PDF headings are often title-case or
        # all-caps and may not use Markdown markers.
        raw = raw_line.strip()
        heading = re.sub(r"^\s{0,3}#{1,6}\s*", "", raw).strip()
        heading = re.sub(r"^\*\*(.*?)\*\*$", r"\1", heading).strip()
        question_heading_pattern = r"\b(?:questions?|q\s*&\s*a|q&a|mcqs?|multiple\s+choice|numericals?|derivations?|proofs?|(?:very\s+)?short\s+answers?|long\s+answers?)\b"
        is_question_record = bool(re.match(r"^(?:Question|Q\.?|प्रश्न)\s*(?:No\.?|#)?\s*\d+\s*(?:[:.)\-–]\s*|\s+)", raw, re.I))
        heading_candidate = bool(
            not is_question_record
            and heading
            and len(heading) <= 80
            and (
                re.match(r"^\s{0,3}#{1,6}\s+", raw)
                or heading.isupper()
                or (
                    not re.search(r"[.!?]$", heading)
                    and re.search(question_heading_pattern, heading, re.I)
                )
            )
        )
        if heading_candidate and re.search(question_heading_pattern, heading, re.I):
            if re.search(r"\b(?:mcqs?|multiple\s+choice)\b", heading, re.I):
                raise ValueError(
                    "MCQ sections must be imported separately with the School MCQ Manager. "
                    "Remove this heading from the chapter package and use Import batch in the MCQ Manager."
                )
            raise ValueError(
                f"Unrecognised question-section heading: '{heading}'. "
                "Use a supported heading such as '# Short Answer Questions', '# Long Answer Questions', "
                "'# Numericals', or '# Derivations' so the batch is not placed inside Chapter Notes."
            )
        sections[current].append(raw_line.rstrip())

    notes = "\n".join(sections["notes"]).strip()
    # Even after an explicit Chapter Notes heading, labelled question records
    # inside the notes section are unsafe: they may be a misspelled or
    # unsupported question heading and must never be published as notes.
    question_starts = re.findall(r"(?im)^\s*(?:Question|Q\.?|प्रश्न)\s*(?:No\.?|#)?\s*\d+\s*(?:[:.)\-–]\s*|\s+)", notes)
    numbered_questions = re.findall(r"(?im)^\s*\d{1,3}(?:\([A-Za-z]\))?[.)]\s+\S", notes)
    answer_markers = re.findall(r"(?im)^\s*(?:Answer|Ans|Solution|Soln|उत्तर)\s*[:.)\-–]", notes)
    if question_starts or (numbered_questions and answer_markers):
        raise ValueError(
            "Question records were found inside the Chapter Notes section. "
            "Move that batch below a supported question heading such as '# Short Answer Questions', "
            "'# Long Answer Questions', '# Numericals' or '# Derivations'. "
            "The importer will not publish those questions as Chapter Notes."
        )

    question_groups: dict[str, list[dict[str, str]]] = {}
    total_questions = 0
    for key in ("vsa", "short", "long", "numerical", "derivation", "mixed_numerical", "important"):
        source = "\n".join(sections[key]).strip()
        if not source:
            continue
        items = parse_qa_text(source)
        total_questions += len(items)
        if total_questions > MAX_BULK_QUESTIONS:
            raise ValueError(
                f"This chapter package contains more than {MAX_BULK_QUESTIONS} questions. Split it into smaller chapter batches."
            )
        if key == "mixed_numerical":
            # A combined source heading is supported, but only explicit
            # derivation/proof language routes an item to that type. LaTeX by
            # itself never determines the classification.
            for item in items:
                destination = (
                    "derivation"
                    if re.search(r"\b(?:derive|derivation|prove|proof|show that|establish)\b", item["question"], re.I)
                    else "numerical"
                )
                question_groups.setdefault(destination, []).append(item)
        else:
            question_groups[key] = items

    if not notes and not question_groups:
        raise ValueError(
            "No chapter content was detected. Add a Chapter Notes section or one of the supported question section headings."
        )
    return {
        "notes": notes,
        "question_groups": question_groups,
        "counts": {key: len(value) for key, value in question_groups.items()},
        "total_questions": total_questions,
    }


def build_school_chapter_package_drafts(
    parsed: Mapping[str, Any],
    context: Mapping[str, Any],
    *,
    base_fields: Mapping[str, Any] | None = None,
    summary: str = "",
) -> list[dict[str, Any]]:
    """Build one notes draft plus separate question drafts for one School lesson."""
    if not isinstance(context, Mapping):
        raise ValueError("Select a School Grade, Subject and Chapter before importing.")
    ctx = copy.deepcopy(dict(context))
    if (
        ctx.get("programme") != "school"
        or not ctx.get("subjectId")
        or not ctx.get("chapterId")
        or str(ctx.get("grade") or "") not in {str(n) for n in range(6, 13)}
    ):
        raise ValueError("Select a valid School Grade, Subject and Chapter before importing.")

    notes = str(parsed.get("notes") or "").strip()
    groups = parsed.get("question_groups")
    if not isinstance(groups, Mapping):
        raise ValueError("The chapter package preview is invalid.")
    labels = {
        "vsa": ("Very short answer question", "school-question", "vsa"),
        "short": ("Short answer question", "school-question", "sa"),
        "long": ("Long answer question", "school-question", "la"),
        "numerical": ("Numerical question", "school-numerical", "numerical"),
        "derivation": ("Derivation / proof question", "school-numerical", "derivation"),
        "important": ("Important question", "school-important", ""),
    }
    drafts: list[dict[str, Any]] = []
    fields = copy.deepcopy(dict(base_fields or {}))
    if notes:
        identity = {
            "kind": "school-notes",
            "context": ctx,
            "body": notes,
            "summary": summary.strip(),
        }
        digest = hashlib.sha256(
            json.dumps(identity, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")
        ).hexdigest()[:20]
        now = datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")
        drafts.append({
            "schemaVersion": 2,
            "id": "draft-chapter-" + digest,
            "contentType": "school-notes",
            "contentLabel": "Chapter notes",
            "title": str(ctx.get("chapterTitle") or "Chapter Notes"),
            "summary": summary.strip(),
            "question": "",
            "body": notes,
            "fields": copy.deepcopy(fields),
            "context": copy.deepcopy(ctx),
            "status": "draft",
            "createdAt": now,
            "updatedAt": now,
            "sourcePath": None,
            "chapterPackage": {"section": "notes"},
        })

    total = 0
    for key in ("vsa", "short", "long", "numerical", "derivation", "mixed_numerical", "important"):
        items = groups.get(key) or []
        if not items:
            continue
        if key not in labels:
            raise ValueError(f"Unsupported chapter package section: {key}")
        label, content_type, question_type = labels[key]
        item_fields = copy.deepcopy(fields)
        if question_type:
            item_fields["type"] = question_type
        built = build_school_qa_drafts(
            items,
            ctx,
            content_label=label,
            content_type=content_type,
            base_fields=item_fields,
            summary=summary,
        )
        for draft in built:
            identity = {
                "section": key,
                "sourceDraftId": draft["id"],
            }
            digest = hashlib.sha256(
                json.dumps(identity, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")
            ).hexdigest()[:20]
            draft["id"] = "draft-qa-" + digest
            draft["chapterPackage"] = {"section": key}
        drafts.extend(built)
        total += len(built)

    if not drafts:
        raise ValueError("The chapter package is empty.")
    if total > MAX_BULK_QUESTIONS:
        raise ValueError(f"Import no more than {MAX_BULK_QUESTIONS} questions in one chapter package.")
    return drafts
