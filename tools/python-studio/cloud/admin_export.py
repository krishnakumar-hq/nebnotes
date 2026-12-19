"""Website Admin Panel (`SchoolContentManager` / `/api/admin/site-content`) export & block builder."""
from __future__ import annotations

import re
from typing import Any

ADMIN_CONTENT_TYPE_MAP = {
    "school-notes": "note",
    "school-question": "question",
    "school-numerical": "question",
    "school-important": "important_question",
    "school-assignment": "assignment",
    "school-model-paper": "resource",
    "bachelor-resource": "resource",
    "notice": "notice",
    "result": "result",
}

MEDIA_TOKEN_RE = re.compile(r"(!\[([^\]]*)\]\(([^)]+)\)|@\[(pdf|slides|docx|video)\]\(([^)|]+)(?:\|([^)]*))?\))")


def build_ordered_blocks_from_markdown(body: str, attachment_map: dict[str, dict] | None = None) -> tuple[list[dict], list[dict]]:
    """Convert Markdown + media tokens into ordered ManagedContentBlock items and attachments."""
    blocks: list[dict] = []
    attachments: list[dict] = []
    seen_urls: set[str] = set()
    cursor = 0
    for match in MEDIA_TOKEN_RE.finditer(body or ""):
        before = (body[cursor:match.start()] or "").strip()
        if before:
            blocks.append({"type": "text", "text": before})
        if match.group(2) is not None or match.group(0).startswith("!["):
            alt = (match.group(2) or "Image").strip()
            url = (match.group(3) or "").strip()
            kind = "image"
            label = alt
        else:
            raw_kind = (match.group(4) or "document").strip()
            url = (match.group(5) or "").strip()
            label = (match.group(6) or raw_kind.upper()).strip()
            kind = "pdf" if raw_kind == "pdf" else "video" if raw_kind == "video" else "document"

        att = dict((attachment_map or {}).get(url) or {})
        att.setdefault("label", label)
        att.setdefault("url", url)
        att.setdefault("kind", kind)
        blocks.append({"type": "media", "attachment": att})
        if url not in seen_urls:
            seen_urls.add(url)
            attachments.append(att)
        cursor = match.end()

    tail = ((body or "")[cursor:] or "").strip()
    if tail:
        blocks.append({"type": "text", "text": tail})
    return blocks[:80], attachments[:20]


def build_admin_panel_payload(draft: dict, attachment_map: dict[str, dict] | None = None) -> dict[str, Any]:
    """Map a Studio draft to the `origin/master` `/api/admin/site-content` schema."""
    kind = draft.get("contentType", "")
    ctx = draft.get("context") or {}
    warnings: list[str] = []

    if kind == "school-mcq-draft":
        warnings.append("MCQ answer keys cannot be published directly; kept as draft only.")
        mapped_type = "question"
    else:
        mapped_type = ADMIN_CONTENT_TYPE_MAP.get(kind, "")
        if not mapped_type:
            warnings.append(f"Content type '{kind}' uses a dedicated endpoint or GitHub PR workflow.")
            mapped_type = "resource"

    if kind == "notice":
        dest_type, dest_id = "notices", "notice-board"
    elif kind == "result":
        dest_type, dest_id = "results", "results-board"
    elif ctx.get("chapterId"):
        dest_type, dest_id = "chapter", str(ctx["chapterId"])
    elif ctx.get("subjectId"):
        dest_type, dest_id = "subject", str(ctx["subjectId"])
    else:
        dest_type, dest_id = "subject", str(ctx.get("courseId") or "")
        if not dest_id:
            warnings.append("No school subjectId or chapterId selected; choose a destination in Admin Panel.")

    title = (draft.get("title") or "").strip()
    summary = (draft.get("summary") or "").strip()
    question = (draft.get("question") or "").strip()
    body_raw = (draft.get("body") or "").strip()
    body = f"Question / Prompt:\n{question}\n\n{body_raw}".strip() if question else body_raw

    if len(title) > 200:
        warnings.append(f"Title length ({len(title)}) exceeds 200 characters.")
    if len(summary) > 800:
        warnings.append(f"Summary length ({len(summary)}) exceeds 800 characters.")
    if len(body) > 80000:
        warnings.append(f"Body length ({len(body)}) exceeds 80,000 characters.")

    blocks, attachments = build_ordered_blocks_from_markdown(body, attachment_map)
    return {
        "schema": "nebnotes-admin-panel-import",
        "schemaVersion": 2,
        "endpoint": "/api/admin/site-content",
        "warnings": warnings,
        "payload": {
            "contentType": mapped_type,
            "destinationType": dest_type,
            "destinationId": dest_id,
            "title": title[:200],
            "summary": summary[:800],
            "body": body[:80000],
            "subtype": kind,
            "metadata": {"studioDraftId": str(draft.get("id", "")), "programme": str(ctx.get("programme", ""))},
            "attachments": attachments,
            "blocks": blocks,
            "status": "draft",
        },
    }


def build_admin_import_instructions(admin_bundle: dict) -> str:
    p = admin_bundle["payload"]
    warnings = admin_bundle.get("warnings") or []
    lines = [
        "NEB Notes Nepal — Admin Panel Import & Publishing Instructions",
        "==============================================================",
        "",
        "1. Sign in to https://nebnotes.pages.dev/admin with your verified administrator account.",
        "2. Open 'School Content Library' (SchoolContentManager).",
        "3. Click 'New draft' and enter these exact values:",
        f"   - Category (contentType): {p['contentType']}",
        f"   - Destination type (destinationType): {p['destinationType']}",
        f"   - Exact public destination (destinationId): {p['destinationId']}",
        f"   - Title: {p['title']}",
        f"   - Summary: {p['summary'] or '(none)'}",
        f"   - Ordered Blocks: {len(p.get('blocks', []))} block(s) | Attachments: {len(p.get('attachments', []))}",
        "4. Paste body text from admin-panel-import.json (payload.body) and attach any uploaded D1 media.",
        "5. Click 'Preview' to verify, then 'Save draft' or 'Publish to selected route'.",
    ]
    if warnings:
        lines.extend(["", "Validation notices:", *[f"- {w}" for w in warnings]])
    return "\n".join(lines) + "\n"
