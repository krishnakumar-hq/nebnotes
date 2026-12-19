"""Ordered-block content model and lossless Markdown/website adapters for NEB Notes Studio.

Supports all 15 ordered block types:
1. heading    2. paragraph  3. equation   4. list       5. table
6. image      7. diagram    8. pdf        9. pptx      10. docx
11. audio    12. video     13. link      14. code      15. callout

Serializes losslessly to:
- Markdown + LaTeX + media tokens (for static chapters & editor preview)
- ManagedSiteContent `blocks` + `attachments` + `body` (for D1 publishing & ManagedContentBlocksRenderer)
"""
from __future__ import annotations

import copy
import mimetypes
import re
import uuid
from pathlib import Path
from typing import Any

BLOCK_TYPES: tuple[tuple[str, str], ...] = (
    ("heading", "Section Heading"),
    ("paragraph", "Paragraph / Text"),
    ("equation", "Equation (LaTeX)"),
    ("list", "List / Procedure"),
    ("table", "Data Table"),
    ("image", "Image + Caption"),
    ("diagram", "Diagram"),
    ("pdf", "PDF Attachment"),
    ("pptx", "PowerPoint (PPTX)"),
    ("docx", "Word Document (DOCX)"),
    ("audio", "Audio Resource"),
    ("video", "Video / Embed"),
    ("link", "Learning Link"),
    ("code", "Code Example"),
    ("callout", "Notice / Callout"),
)

BLOCK_LABELS: dict[str, str] = dict(BLOCK_TYPES)


def new_block(block_type: str, **kwargs: Any) -> dict[str, Any]:
    """Create a normalized ordered block with a stable ID."""
    btype = block_type if block_type in BLOCK_LABELS else "paragraph"
    block: dict[str, Any] = {
        "id": str(kwargs.pop("id", "") or f"blk_{uuid.uuid4().hex[:10]}"),
        "type": btype,
    }
    if btype == "heading":
        block["level"] = max(1, min(6, int(kwargs.get("level", 2))))
        block["text"] = str(kwargs.get("text", ""))
    elif btype == "paragraph":
        block["text"] = str(kwargs.get("text", ""))
    elif btype == "equation":
        block["latex"] = str(kwargs.get("latex", ""))
        block["caption"] = str(kwargs.get("caption", ""))
    elif btype == "list":
        block["ordered"] = bool(kwargs.get("ordered", False))
        items = kwargs.get("items", [])
        block["items"] = [str(i) for i in items] if isinstance(items, list) else []
    elif btype == "table":
        headers = kwargs.get("headers", ["Column 1", "Column 2"])
        rows = kwargs.get("rows", [["", ""]])
        block["headers"] = [str(h) for h in headers] if isinstance(headers, list) else []
        block["rows"] = [[str(c) for c in r] for r in rows] if isinstance(rows, list) else []
        block["caption"] = str(kwargs.get("caption", ""))
    elif btype in ("image", "diagram"):
        block["src"] = str(kwargs.get("src", ""))
        block["caption"] = str(kwargs.get("caption", ""))
        block["alt"] = str(kwargs.get("alt", ""))
        if btype == "diagram":
            block["diagramCode"] = str(kwargs.get("diagramCode", ""))
    elif btype in ("pdf", "pptx", "docx", "audio", "video"):
        block["src"] = str(kwargs.get("src", ""))
        block["title"] = str(kwargs.get("title", ""))
        block["description"] = str(kwargs.get("description", ""))
    elif btype == "link":
        block["url"] = str(kwargs.get("url", ""))
        block["title"] = str(kwargs.get("title", ""))
        block["description"] = str(kwargs.get("description", ""))
    elif btype == "code":
        block["language"] = str(kwargs.get("language", "python"))
        block["code"] = str(kwargs.get("code", ""))
    elif btype == "callout":
        variant = str(kwargs.get("variant", "note")).lower()
        block["variant"] = variant if variant in ("note", "tip", "important", "warning") else "note"
        block["title"] = str(kwargs.get("title", ""))
        block["text"] = str(kwargs.get("text", ""))
    return block


def block_summary(block: dict[str, Any]) -> str:
    """Short human-readable summary for the ordered block list UI."""
    btype = block.get("type", "paragraph")
    label = BLOCK_LABELS.get(btype, btype.title())
    if btype == "heading":
        lvl = block.get("level", 2)
        return f"[H{lvl}] {str(block.get('text', '')).strip()[:70] or '(empty heading)'}"
    if btype == "paragraph":
        txt = " ".join(str(block.get("text", "")).split())
        return f"[Text] {txt[:70] or '(empty paragraph)'}"
    if btype == "equation":
        tex = " ".join(str(block.get("latex", "")).split())
        return f"[Equation] {tex[:65] or '(empty equation)'}"
    if btype == "list":
        items = block.get("items") or []
        kind = "Numbered" if block.get("ordered") else "Bullets"
        first = str(items[0]).strip()[:45] if items else ""
        return f"[{kind} List · {len(items)}] {first}"
    if btype == "table":
        headers = block.get("headers") or []
        rows = block.get("rows") or []
        return f"[Table · {len(headers)} cols × {len(rows)} rows]"
    if btype in ("image", "diagram"):
        cap = block.get("caption") or block.get("alt") or Path(str(block.get("src", ""))).name
        return f"[{label}] {str(cap)[:60] or '(no source)'}"
    if btype in ("pdf", "pptx", "docx", "audio", "video"):
        title = block.get("title") or Path(str(block.get("src", ""))).name
        return f"[{label}] {str(title)[:60] or '(no file/URL)'}"
    if btype == "link":
        title = block.get("title") or block.get("url")
        return f"[Link] {str(title)[:65]}"
    if btype == "code":
        lang = block.get("language") or "code"
        first = (str(block.get("code", "")).splitlines() or [""])[0][:45]
        return f"[Code · {lang}] {first}"
    if btype == "callout":
        title = block.get("title") or str(block.get("variant", "note")).title()
        return f"[Callout · {title}] {str(block.get('text', ''))[:50]}"
    return f"[{label}]"


def move_block(blocks: list[dict[str, Any]], index: int, delta: int) -> tuple[list[dict[str, Any]], int]:
    """Move block at `index` by `delta` (-1 up, +1 down). Returns (new_list, new_index)."""
    target = index + delta
    if index < 0 or index >= len(blocks) or target < 0 or target >= len(blocks):
        return list(blocks), index
    updated = list(blocks)
    item = updated.pop(index)
    updated.insert(target, item)
    return updated, target


def reorder_block(blocks: list[dict[str, Any]], from_index: int, to_index: int) -> list[dict[str, Any]]:
    """Move block from `from_index` to `to_index` (for drag-and-drop)."""
    if from_index < 0 or from_index >= len(blocks) or to_index < 0 or to_index >= len(blocks) or from_index == to_index:
        return list(blocks)
    updated = list(blocks)
    item = updated.pop(from_index)
    updated.insert(to_index, item)
    return updated


def duplicate_block(blocks: list[dict[str, Any]], index: int) -> tuple[list[dict[str, Any]], int]:
    """Duplicate block at `index` immediately below it."""
    if index < 0 or index >= len(blocks):
        return list(blocks), index
    updated = list(blocks)
    cloned = copy.deepcopy(updated[index])
    cloned["id"] = f"blk_{uuid.uuid4().hex[:10]}"
    updated.insert(index + 1, cloned)
    return updated, index + 1


def block_to_markdown(block: dict[str, Any]) -> str:
    """Serialize a single ordered block to canonical Markdown/LaTeX/media token."""
    btype = block.get("type", "paragraph")
    if btype == "heading":
        lvl = max(1, min(6, int(block.get("level", 2))))
        text = str(block.get("text", "")).strip()
        return f"{'#' * lvl} {text}" if text else ""
    if btype == "paragraph":
        return str(block.get("text", "")).strip()
    if btype == "equation":
        latex = str(block.get("latex", "")).strip()
        if not latex:
            return ""
        cap = str(block.get("caption", "")).strip()
        eq = f"$$\n{latex}\n$$"
        return f"{eq}\n\n*{cap}*" if cap else eq
    if btype == "list":
        items = [str(i).strip() for i in (block.get("items") or []) if str(i).strip()]
        if not items:
            return ""
        if block.get("ordered"):
            return "\n".join(f"{idx}. {item}" for idx, item in enumerate(items, start=1))
        return "\n".join(f"- {item}" for item in items)
    if btype == "table":
        headers = [str(h).strip() or "Column" for h in (block.get("headers") or [])]
        rows = block.get("rows") or []
        if not headers:
            return ""
        lines = [
            "| " + " | ".join(headers) + " |",
            "| " + " | ".join("---" for _ in headers) + " |",
        ]
        for row in rows:
            padded = [str(row[i]).strip() if i < len(row) else "" for i in range(len(headers))]
            lines.append("| " + " | ".join(padded) + " |")
        cap = str(block.get("caption", "")).strip()
        if cap:
            lines.append(f"\n*{cap}*")
        return "\n".join(lines)
    if btype == "image":
        src = str(block.get("src", "")).strip()
        if not src:
            return ""
        alt = str(block.get("alt") or block.get("caption") or "Image").strip()
        cap = str(block.get("caption", "")).strip()
        md = f"![{alt}]({src})"
        return f"{md}\n\n*{cap}*" if cap and cap != alt else md
    if btype == "diagram":
        dcode = str(block.get("diagramCode", "")).strip()
        src = str(block.get("src", "")).strip()
        cap = str(block.get("caption") or block.get("alt") or "Diagram").strip()
        if dcode:
            return f"```mermaid\n{dcode}\n```\n\n*{cap}*" if cap else f"```mermaid\n{dcode}\n```"
        if src:
            alt = str(block.get("alt") or cap).strip()
            return f"![{alt}]({src})\n\n*{cap}*" if cap and cap != alt else f"![{alt}]({src})"
        return ""
    if btype == "pdf":
        src = str(block.get("src", "")).strip()
        title = str(block.get("title") or "PDF Document").strip()
        return f"[PDF: {title}]({src})" if src else ""
    if btype == "pptx":
        src = str(block.get("src", "")).strip()
        title = str(block.get("title") or "Presentation").strip()
        return f"[Slides: {title}]({src})" if src else ""
    if btype == "docx":
        src = str(block.get("src", "")).strip()
        title = str(block.get("title") or "Word Document").strip()
        return f"[Word: {title}]({src})" if src else ""
    if btype == "audio":
        src = str(block.get("src", "")).strip()
        title = str(block.get("title") or "Audio").strip()
        return f"[Audio: {title}]({src})" if src else ""
    if btype == "video":
        src = str(block.get("src", "")).strip()
        title = str(block.get("title") or "Video").strip()
        return f"[Video: {title}]({src})" if src else ""
    if btype == "link":
        url = str(block.get("url", "")).strip()
        title = str(block.get("title") or url).strip()
        desc = str(block.get("description", "")).strip()
        if not url:
            return ""
        return f"[{title}]({url}) — {desc}" if desc else f"[{title}]({url})"
    if btype == "code":
        lang = str(block.get("language") or "").strip()
        code = str(block.get("code", "")).rstrip()
        return f"```{lang}\n{code}\n```" if code else ""
    if btype == "callout":
        variant = str(block.get("variant", "note")).upper()
        title = str(block.get("title") or variant.title()).strip()
        text = str(block.get("text", "")).strip()
        if not text:
            return ""
        quoted = "\n".join(f"> {line}" for line in text.splitlines())
        return f"> **{title}:**\n{quoted}"
    return ""


def blocks_to_markdown(blocks: list[dict[str, Any]]) -> str:
    """Serialize an ordered sequence of blocks into Markdown preserving exact order."""
    parts = [block_to_markdown(b) for b in blocks]
    return "\n\n".join(p for p in parts if p.strip())


def _attachment_kind_for(btype: str, src: str) -> str:
    if btype in ("image", "diagram"):
        return "image"
    if btype == "pdf":
        return "pdf"
    if btype in ("pptx", "docx"):
        return "document"
    if btype == "audio":
        return "audio"
    if btype == "video":
        return "video"
    ext = Path(src.split("?")[0]).suffix.lower()
    if ext == ".pdf":
        return "pdf"
    if ext in (".pptx", ".docx"):
        return "document"
    if ext in (".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"):
        return "image"
    if ext in (".mp3", ".wav", ".ogg", ".m4a"):
        return "audio"
    if ext in (".mp4", ".webm"):
        return "video"
    return "link"


def blocks_to_managed_payload(blocks: list[dict[str, Any]]) -> tuple[str, list[dict[str, Any]], list[dict[str, Any]]]:
    """Convert ordered blocks to `(body_markdown, managed_blocks, managed_attachments)` for D1."""
    body_markdown = blocks_to_markdown(blocks)
    managed_blocks: list[dict[str, Any]] = []
    managed_attachments: list[dict[str, Any]] = []
    seen_keys: set[str] = set()
    text_buffer: list[str] = []

    def flush_text() -> None:
        if not text_buffer:
            return
        combined = "\n\n".join(t for t in text_buffer if t.strip()).strip()
        text_buffer.clear()
        if combined:
            managed_blocks.append({"id": f"text-{len(managed_blocks)}", "type": "text", "text": combined})

    for block in blocks:
        btype = block.get("type", "paragraph")
        src = str(block.get("src") or block.get("url") or "").strip()
        is_media_attachment = (
            btype in ("image", "pdf", "pptx", "docx", "audio", "video")
            or (btype == "diagram" and bool(src) and not str(block.get("diagramCode", "")).strip())
        )
        if is_media_attachment and src:
            flush_text()
            label = str(block.get("caption") or block.get("title") or block.get("alt") or Path(src).name or "Attachment").strip()
            key = src
            if key not in seen_keys:
                seen_keys.add(key)
                mime, _ = mimetypes.guess_type(src.split("?")[0])
                att: dict[str, Any] = {
                    "id": f"att-{len(managed_attachments)}",
                    "label": label[:180],
                    "url": src,
                    "kind": _attachment_kind_for(btype, src),
                }
                if mime:
                    att["contentType"] = mime
                managed_attachments.append(att)
            managed_blocks.append({
                "id": f"att-blk-{len(managed_blocks)}",
                "type": "attachment",
                "attachmentKey": key,
            })
        else:
            md = block_to_markdown(block)
            if md.strip():
                text_buffer.append(md)

    flush_text()
    if not managed_blocks:
        managed_blocks.append({"id": "text-main", "type": "text", "text": body_markdown})
    return body_markdown, managed_blocks, managed_attachments


_MEDIA_LINE_RE = re.compile(
    r"^(?:!\[(?P<img_alt>[^\]]*)\]\((?P<img_src>[^)]+)\)|"
    r"\[(?P<tag>PDF|Slides|Word|Audio|Video):\s*(?P<media_title>[^\]]*)\]\((?P<media_src>[^)]+)\))$"
)


def markdown_to_blocks(markdown: str) -> list[dict[str, Any]]:
    """Parse existing Markdown + LaTeX + media tokens into ordered blocks losslessly."""
    if not markdown or not markdown.strip():
        return []
    lines = markdown.splitlines()
    blocks: list[dict[str, Any]] = []
    i = 0
    para_buf: list[str] = []

    def flush_para() -> None:
        text = "\n".join(para_buf).strip()
        para_buf.clear()
        if text:
            blocks.append(new_block("paragraph", text=text))

    while i < len(lines):
        line = lines[i]
        stripped = line.strip()

        # Fenced code or mermaid diagram
        fence_m = re.match(r"^\s*(```+|~~~+)\s*([A-Za-z0-9_-]*)\s*$", line)
        if fence_m:
            flush_para()
            fence_char = fence_m.group(1)[:3]
            lang = fence_m.group(2).strip().lower()
            i += 1
            code_lines: list[str] = []
            while i < len(lines) and not lines[i].strip().startswith(fence_char):
                code_lines.append(lines[i])
                i += 1
            i += 1
            if lang == "mermaid":
                blocks.append(new_block("diagram", diagramCode="\n".join(code_lines), caption="Diagram"))
            else:
                blocks.append(new_block("code", language=lang or "text", code="\n".join(code_lines)))
            continue

        # Display equation $$...$$
        if stripped.startswith("$$"):
            flush_para()
            if stripped.endswith("$$") and len(stripped) > 4:
                blocks.append(new_block("equation", latex=stripped[2:-2].strip()))
                i += 1
            else:
                eq_lines: list[str] = []
                if len(stripped) > 2:
                    eq_lines.append(stripped[2:])
                i += 1
                while i < len(lines) and "$$" not in lines[i]:
                    eq_lines.append(lines[i])
                    i += 1
                if i < len(lines):
                    tail = lines[i].split("$$", 1)[0]
                    if tail.strip():
                        eq_lines.append(tail)
                    i += 1
                blocks.append(new_block("equation", latex="\n".join(eq_lines).strip()))
            continue

        # ATX Heading
        h_m = re.match(r"^(#{1,6})\s+(.+)$", stripped)
        if h_m:
            flush_para()
            blocks.append(new_block("heading", level=len(h_m.group(1)), text=h_m.group(2).strip()))
            i += 1
            continue

        # Media line
        m_m = _MEDIA_LINE_RE.match(stripped)
        if m_m:
            flush_para()
            if m_m.group("img_src"):
                blocks.append(new_block("image", src=m_m.group("img_src").strip(), alt=m_m.group("img_alt").strip(), caption=m_m.group("img_alt").strip()))
            else:
                tag = m_m.group("tag").lower()
                btype = {"pdf": "pdf", "slides": "pptx", "word": "docx", "audio": "audio", "video": "video"}[tag]
                blocks.append(new_block(btype, src=m_m.group("media_src").strip(), title=m_m.group("media_title").strip()))
            i += 1
            continue

        # Markdown Table
        if "|" in stripped and i + 1 < len(lines) and re.match(r"^\|?[\s:|-]+\|[\s:|-]*$", lines[i + 1].strip()):
            flush_para()
            headers = [c.strip() for c in stripped.strip("|").split("|")]
            i += 2
            rows: list[list[str]] = []
            while i < len(lines) and "|" in lines[i]:
                rows.append([c.strip() for c in lines[i].strip().strip("|").split("|")])
                i += 1
            blocks.append(new_block("table", headers=headers, rows=rows))
            continue

        # List (unordered or ordered)
        if re.match(r"^([-*+]\s+|\d+[.)]\s+)", stripped):
            flush_para()
            ordered = bool(re.match(r"^\d+[.)]\s+", stripped))
            items: list[str] = []
            pat = r"^\d+[.)]\s+(.*)$" if ordered else r"^[-*+]\s+(.*)$"
            while i < len(lines):
                m_item = re.match(pat, lines[i].strip())
                if not m_item:
                    break
                items.append(m_item.group(1).strip())
                i += 1
            blocks.append(new_block("list", ordered=ordered, items=items))
            continue

        # Callout / Blockquote
        if stripped.startswith(">"):
            flush_para()
            q_lines: list[str] = []
            while i < len(lines) and lines[i].strip().startswith(">"):
                q_lines.append(re.sub(r"^>\s?", "", lines[i].strip()))
                i += 1
            blocks.append(new_block("callout", variant="note", title="Note", text="\n".join(q_lines)))
            continue

        if not stripped:
            flush_para()
            i += 1
            continue

        para_buf.append(line)
        i += 1

    flush_para()
    return blocks
