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


_ANSWER_KEY_HEADER_RE = re.compile(r"^(?:answer\\s*key|correct\\s*answers?|answer\\s*list|keys?)\\s*:?$", re.IGNORECASE)
_EXPLANATION_HEADER_RE = re.compile(r"^(?:explanations?|solutions?|reasons?)\\s*:?$", re.IGNORECASE)
_NUMBERED_KEY_RE = re.compile(r"^(?:Q(?:uestion)?\\s*)?(\\d+)\\s*[).:\\-]\\s*(?:Option\\s*)?[\\[(]?([A-Da-d])[\\])]?(?:\\s*)$", re.IGNORECASE)
_LABELLED_KEY_RE = re.compile(r"^(?:Answer|Correct\\s+(?:Answer|Option)|Key)\\s*(?:for\\s*)?(?:Q(?:uestion)?\\s*)?(\\d+)\\s*[:\\-]\\s*([A-Da-d])\\s*$", re.IGNORECASE)
_EXPLANATION_ITEM_RE = re.compile(r"^(?:Explanation|Solution|Reason)\\s*(?:for\\s*)?(?:Q(?:uestion)?\\s*)?(\\d+)\\s*[:.)\\-]\\s*(.*)$", re.IGNORECASE)
_NUMBERED_EXPLANATION_RE = re.compile(r"^(?:Q(?:uestion)?\\s*)?(\\d+)\\s*[).:\\-]\\s*(.+)$", re.IGNORECASE)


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


def apply_mcq_answer_key_text(items: list[ParsedMcq], raw_text: str) -> list[ParsedMcq]:
    """Attach a separately pasted answer key and explanation sheet by question number.

    Example:
        Answer Key:
        1. B
        2. D

        Explanations:
        1. Explanation for the first answer.
        2. Explanation for the second answer.

    Number matching is exact. Unknown question numbers and conflicting answers
    are errors; the importer never guesses or shifts answers by list position.
    """
    if not isinstance(items, list) or not items:
        raise ValueError("Parse the MCQ questions and options before adding an answer key.")
    if not isinstance(raw_text, str) or not raw_text.strip():
        return items

    by_number: dict[int, ParsedMcq] = {}
    for item in items:
        if item.number in by_number:
            raise ValueError(f"Question number {item.number} appears more than once. Renumber the MCQs before applying answers.")
        by_number[item.number] = item

    mode = "key"
    answer_keys: dict[int, str] = {}
    explanations: dict[int, list[str]] = {}
    current_explanation: int | None = None

    def resolve_number(number: int, line_number: int) -> None:
        if number not in by_number:
            raise ValueError(
                f"Answer sheet refers to Question {number}, which is not in the question/options paste (line {line_number})."
            )

    for line_number, raw_line in enumerate(raw_text.splitlines(), start=1):
        line = raw_line.strip()
        if not line:
            continue
        if _ANSWER_KEY_HEADER_RE.fullmatch(line):
            mode = "key"
            current_explanation = None
            continue
        if _EXPLANATION_HEADER_RE.fullmatch(line):
            mode = "explanation"
            current_explanation = None
            continue

        explanation_match = _EXPLANATION_ITEM_RE.match(line)
        if explanation_match:
            number = int(explanation_match.group(1))
            resolve_number(number, line_number)
            explanations.setdefault(number, [])
            if explanation_match.group(2).strip():
                explanations[number].append(explanation_match.group(2).strip())
            current_explanation = number
            mode = "explanation"
            continue

        key_match = _LABELLED_KEY_RE.match(line) or _NUMBERED_KEY_RE.match(line)
        if key_match:
            number = int(key_match.group(1))
            resolve_number(number, line_number)
            key = key_match.group(2).upper()
            existing = answer_keys.get(number)
            if existing and existing != key:
                raise ValueError(f"Conflicting answer keys were supplied for Question {number}.")
            answer_keys[number] = key
            current_explanation = None
            mode = "key"
            continue

        if mode == "explanation":
            numbered_explanation = _NUMBERED_EXPLANATION_RE.match(line)
            if numbered_explanation:
                number = int(numbered_explanation.group(1))
                resolve_number(number, line_number)
                explanations.setdefault(number, []).append(numbered_explanation.group(2).strip())
                current_explanation = number
            elif current_explanation is not None:
                explanations.setdefault(current_explanation, []).append(line)
            else:
                raise ValueError(
                    f"Could not match this explanation to a question (line {line_number}). Use 'Explanation 1:' or '1. Explanation text'."
                )
            continue

        if mode == "key":
            compact = re.match(r"^(?:Q(?:uestion)?\\s*)?(\\d+)\\s+([A-Da-d])$", line, re.IGNORECASE)
            if compact:
                number, key = int(compact.group(1)), compact.group(2).upper()
                resolve_number(number, line_number)
                existing = answer_keys.get(number)
                if existing and existing != key:
                    raise ValueError(f"Conflicting answer keys were supplied for Question {number}.")
                answer_keys[number] = key
                continue
            raise ValueError(
                f"Could not read the answer key line {line_number}. Use '1. B', 'Q1: B' or 'Answer 1: B'."
            )

    for number, key in answer_keys.items():
        by_number[number].correct_key = key
    for number, lines in explanations.items():
        by_number[number].explanation = "\\n".join(part for part in lines if part).strip()

    for item in items:
        retained = [
            reason for reason in item.review_reasons
            if not reason.startswith("Missing option(s):")
            and reason != "Answer key is missing or ambiguous"
        ]
        missing_options = [key for key in ("A", "B", "C", "D") if not item.options.get(key, "").strip()]
        if missing_options:
            retained.append(f"Missing option(s): {', '.join(missing_options)}")
        if item.correct_key not in ("A", "B", "C", "D"):
            retained.append("Answer key is missing or ambiguous")
        item.review_reasons = retained
        item.needs_review = bool(retained)
    return items
