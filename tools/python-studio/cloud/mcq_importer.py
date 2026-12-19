"""Deterministic MCQ text importer for NEB Notes Python Studio.

Parses clear question + option patterns without inventing missing options, answers, or explanations.
Any question with an ambiguous or missing answer key is flagged `needs_review=True`.
"""
from __future__ import annotations

import re
from dataclasses import dataclass, field


@dataclass
class ParsedMcq:
    number: int
    question_text: str
    options: dict[str, str] = field(default_factory=dict)
    correct_key: str = ""
    explanation: str = ""
    marks: int = 1
    needs_review: bool = False
    review_reasons: list[str] = field(default_factory=list)


_Q_START_RE = re.compile(r"^(?:Q(?:uestion)?\.?\s*)?(\d+)[.)\-:]\s+(.+)$", re.IGNORECASE)
# Accept A) text, (A) text, A. text, A: text, A- text and Option A: text.
_OPT_RE = re.compile(
    r"^(?:Option\s+)?(?:\((?P<key_paren>[A-Da-d])\)(?:[.:])?|(?P<key_plain>[A-Da-d])[).:\-])\s+"
    r"(?P<option_text>.+)$",
    re.IGNORECASE,
)
_ANS_RE = re.compile(
    r"^(?:Ans(?:wer)?(?:\s+Key)?|Correct(?:\s+(?:Answer|Option))?|Key)"
    r"\s*(?::|[-–.]|is)\s*(?:Option\s*)?[\(\[]?([A-Da-d])[\)\]]?[.!]?(?:\s+.*)?$",
    re.IGNORECASE,
)
_EXP_RE = re.compile(r"^(?:Explanation|Solution|Hint|Reason)\s*[:\-]\s*(.+)$", re.IGNORECASE)
_MARKS_RE = re.compile(r"^Marks?\s*[:\-]\s*(\d+)\s*$", re.IGNORECASE)


def parse_mcq_text(raw_text: str) -> list[ParsedMcq]:
    """Deterministically parse MCQs from structured text. Never invents missing fields."""
    if not raw_text or not raw_text.strip():
        return []

    results: list[ParsedMcq] = []
    current: ParsedMcq | None = None
    last_field: str = ""

    def finalize(item: ParsedMcq | None) -> None:
        if item is None:
            return
        item.question_text = item.question_text.strip()
        item.explanation = item.explanation.strip()
        missing_opts = [k for k in ("A", "B", "C", "D") if not item.options.get(k, "").strip()]
        if missing_opts:
            item.needs_review = True
            item.review_reasons.append(f"Missing option(s): {', '.join(missing_opts)}")
        if item.correct_key not in ("A", "B", "C", "D"):
            item.needs_review = True
            item.review_reasons.append("Answer key is missing or ambiguous")
        results.append(item)

    for raw_line in raw_text.splitlines():
        line = raw_line.strip()
        if not line:
            continue

        qm = _Q_START_RE.match(line)
        if qm:
            finalize(current)
            current = ParsedMcq(number=int(qm.group(1)), question_text=qm.group(2).strip())
            last_field = "question"
            continue

        if current is None:
            # Start an unnumbered question if text appears before any option
            if not _OPT_RE.match(line) and not _ANS_RE.match(line):
                current = ParsedMcq(number=len(results) + 1, question_text=line)
                last_field = "question"
            continue

        am = _ANS_RE.match(line)
        if am:
            key = am.group(1).upper()
            if current.correct_key and current.correct_key != key:
                current.needs_review = True
                reason = "Multiple conflicting answer keys found"
                if reason not in current.review_reasons:
                    current.review_reasons.append(reason)
                # Keep the first detected key for editorial review.
            else:
                current.correct_key = key
            last_field = "answer"
            continue

        em = _EXP_RE.match(line)
        if em:
            current.explanation = em.group(1).strip()
            last_field = "explanation"
            continue

        mm = _MARKS_RE.match(line)
        if mm:
            current.marks = max(1, int(mm.group(1)))
            last_field = "marks"
            continue

        om = _OPT_RE.match(line)
        if om:
            opt_key = (om.group("key_paren") or om.group("key_plain") or "").upper()
            option_text = om.group("option_text").strip()
            previous = current.options.get(opt_key, "").strip()
            if previous and previous != option_text:
                current.needs_review = True
                reason = f"Conflicting text supplied for option {opt_key}"
                if reason not in current.review_reasons:
                    current.review_reasons.append(reason)
            elif not previous:
                current.options[opt_key] = option_text
            last_field = f"opt:{opt_key}"
            continue

        # Continuation line
        if last_field == "question":
            current.question_text = f"{current.question_text}\n{line}"
        elif last_field == "explanation":
            current.explanation = f"{current.explanation}\n{line}"
        elif last_field.startswith("opt:"):
            k = last_field.split(":", 1)[1]
            current.options[k] = f"{current.options[k]} {line}"

    finalize(current)
    return results
