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
import hashlib
import mimetypes
import re
import shutil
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
        title = str(block.get("title") or "PDF Document").strip().replace("|", "-")
        return f"@[pdf]({src}|{title})" if src else ""
    if btype == "pptx":
        src = str(block.get("src", "")).strip()
        title = str(block.get("title") or "Presentation").strip().replace("|", "-")
        return f"@[slides]({src}|{title})" if src else ""
    if btype == "docx":
        src = str(block.get("src", "")).strip()
        title = str(block.get("title") or "Word Document").strip().replace("|", "-")
        return f"@[docx]({src}|{title})" if src else ""
    if btype == "audio":
        src = str(block.get("src", "")).strip()
        title = str(block.get("title") or "Audio").strip().replace("|", "-")
        return f"@[audio]({src}|{title})" if src else ""
    if btype == "video":
        src = str(block.get("src", "")).strip()
        title = str(block.get("title") or "Video").strip().replace("|", "-")
        return f"@[video]({src}|{title})" if src else ""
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


def is_local_file_path(src: str) -> bool:
    """Return True if `src` is a local OS file path rather than a public site or HTTPS URL."""
    val = (src or "").strip()
    if not val:
        return False
    if val.startswith(("https://", "http://", "/api/media/", "/api/bachelors/media/", "/images/", "/documents/", "/videos/", "/audio/", "/notices/")):
        return False
    if re.match(r"^[A-Za-z]:[\\/]", val) or val.startswith(("\\\\", "file://")):
        return True
    if "\\" in val:
        return True
    return Path(val).is_file()



def _read_latex_group(source: str, start: int) -> int | None:
    """Return the index after one balanced {...} argument, or None when missing."""
    index = start
    while index < len(source) and source[index].isspace():
        index += 1
    if index >= len(source) or source[index] != "{":
        return None
    depth = 0
    while index < len(source):
        char = source[index]
        if char in "{}":
            backslashes = 0
            cursor = index - 1
            while cursor >= 0 and source[cursor] == "\\":
                backslashes += 1
                cursor -= 1
            if backslashes % 2 == 0:
                if char == "{":
                    depth += 1
                else:
                    depth -= 1
                    if depth == 0:
                        return index + 1
        index += 1
    return None


def validate_math_markdown(markdown: str) -> list[str]:
    """Report malformed Markdown math and common incomplete LaTeX commands.

    This is a strict preflight, not an auto-corrector: formulas with missing
    information must be fixed in the author's source rather than guessed.
    """
    errors: list[str] = []
    lines = (markdown or "").splitlines()
    in_fence = False
    fence_marker = ""
    in_display = False
    display_start = 0
    display_lines: list[tuple[int, str]] = []
    tick = chr(96)

    def inspect_expression(expression_lines: list[tuple[int, str]]) -> None:
        if not expression_lines or not any(value.strip() for _, value in expression_lines):
            source_line = expression_lines[0][0] if expression_lines else display_start or 1
            errors.append(f"Line {source_line}: math expression is empty.")
            return

        expression = "\n".join(value for _, value in expression_lines)
        first_line = expression_lines[0][0]

        for line_number, source_line in expression_lines:
            trailing = re.search(r"(\\+)\s*$", source_line)
            if trailing and len(trailing.group(1)) % 2:
                errors.append(
                    f"Line {line_number}: math ends with a single backslash. "
                    "Remove it, or use two backslashes only for a row break in an aligned equation."
                )

        depth = 0
        for char_index, char in enumerate(expression):
            if char not in "{}":
                continue
            backslashes = 0
            cursor = char_index - 1
            while cursor >= 0 and expression[cursor] == "\\":
                backslashes += 1
                cursor -= 1
            if backslashes % 2:
                continue
            depth += 1 if char == "{" else -1
            if depth < 0:
                errors.append(f"Line {first_line}: math contains an unmatched closing brace.")
                depth = 0
                break
        if depth > 0:
            errors.append(f"Line {first_line}: math contains an unclosed opening brace.")

        for command_match in re.finditer(
            r"\\(frac|dfrac|tfrac|boxed|text|mathrm|mathbf|mathit|operatorname|sqrt)\b",
            expression,
        ):
            command = command_match.group(1)
            position = command_match.end()
            if command == "sqrt":
                while position < len(expression) and expression[position].isspace():
                    position += 1
                if position < len(expression) and expression[position] == "[":
                    close = expression.find("]", position + 1)
                    if close < 0:
                        errors.append(f"Line {first_line}: \\sqrt has an unclosed optional root index.")
                        continue
                    position = close + 1

            first_group_end = _read_latex_group(expression, position)
            if first_group_end is None:
                errors.append(f"Line {first_line}: \\{command} must be followed by a braced argument.")
                continue

            if command in {"frac", "dfrac", "tfrac"}:
                if _read_latex_group(expression, first_group_end) is None:
                    errors.append(
                        f"Line {first_line}: \\{command} must have two braced arguments, "
                        "for example \\frac{numerator}{denominator}."
                    )

        if re.search(r"\\=(?=\s|[0-9])", expression):
            errors.append(f"Line {first_line}: invalid LaTeX command \\=; remove the stray backslash.")

        environment_stack: list[str] = []
        for match in re.finditer(r"\\(begin|end)\{([^{}]+)\}", expression):
            action, name = match.groups()
            if action == "begin":
                environment_stack.append(name)
            elif not environment_stack or environment_stack[-1] != name:
                errors.append(f"Line {first_line}: LaTeX environment \\end{{{name}}} does not match its opening environment.")
                break
            else:
                environment_stack.pop()
        if environment_stack:
            errors.append(f"Line {first_line}: LaTeX environment \\begin{{{environment_stack[-1]}}} has no matching \\end.")

    for line_number, line in enumerate(lines, start=1):
        fence = re.match(r"^\s*(" + re.escape(tick) + r"{3,}|~{3,})", line)
        if fence:
            marker = fence.group(1)[:3]
            if not in_fence:
                in_fence, fence_marker = True, marker
            elif marker.startswith(fence_marker):
                in_fence, fence_marker = False, ""
            continue
        if in_fence:
            continue

        if in_display:
            close_at = line.find("$$")
            if close_at >= 0:
                before = line[:close_at]
                if before.strip():
                    display_lines.append((line_number, before))
                inspect_expression(display_lines)
                display_lines = []
                in_display = False
                if line[close_at + 2:].strip():
                    errors.append(f"Line {line_number}: put text after a display equation on a separate Markdown line.")
            else:
                display_lines.append((line_number, line))
            continue

        open_at = line.find("$$")
        if open_at >= 0:
            before = line[:open_at]
            remainder = line[open_at + 2:]
            if before.strip():
                errors.append(f"Line {line_number}: put a display equation on its own Markdown line.")
            close_at = remainder.find("$$")
            if close_at >= 0:
                expression = remainder[:close_at]
                if expression.strip():
                    inspect_expression([(line_number, expression)])
                if remainder[close_at + 2:].strip():
                    errors.append(f"Line {line_number}: put text after a display equation on a separate Markdown line.")
            else:
                if remainder.strip() == "\\":
                    errors.append(f"Line {line_number}: display-math opener has an extra backslash; use $$ alone.")
                in_display = True
                display_start = line_number
                display_lines = [(line_number, remainder)] if remainder.strip() else []
            continue

        without_code = re.sub(re.escape(tick) + r"[^" + re.escape(tick) + r"]*" + re.escape(tick), "", line)
        dollar_positions: list[int] = []
        for char_index, char in enumerate(without_code):
            if char != "$":
                continue
            backslashes = 0
            cursor = char_index - 1
            while cursor >= 0 and without_code[cursor] == "\\":
                backslashes += 1
                cursor -= 1
            if backslashes % 2 == 0:
                dollar_positions.append(char_index)
        if len(dollar_positions) % 2:
            errors.append(f"Line {line_number}: inline dollar-math delimiter is not paired.")
            continue
        for pair_index in range(0, len(dollar_positions), 2):
            expression = without_code[dollar_positions[pair_index] + 1:dollar_positions[pair_index + 1]]
            inspect_expression([(line_number, expression)])

    if in_display:
        errors.append(f"Line {display_start}: display equation was opened with $$ but has no closing $$ delimiter.")
        inspect_expression(display_lines)
    return list(dict.fromkeys(errors))


def validate_blocks_for_publish(blocks: list[dict[str, Any]]) -> list[str]:
    """Verify math syntax and that ordered blocks contain no unpublished local paths."""
    errors = [
        f"Math formatting: {issue}"
        for issue in validate_math_markdown(blocks_to_markdown(blocks))
    ]
    for idx, blk in enumerate(blocks, start=1):
        btype = blk.get("type", "paragraph")
        src = str(blk.get("src") or blk.get("url") or "").strip()
        if btype in ("image", "pdf", "pptx", "docx", "audio", "video"):
            if not src:
                errors.append(f"Block {idx} ({btype}) is missing a file or URL.")
            elif is_local_file_path(src):
                errors.append(f"Block {idx} ({btype}) still points to local file '{src}' and has not been staged/uploaded for publishing.")
        elif btype == "diagram" and src and is_local_file_path(src):
            errors.append(f"Block {idx} (diagram) still points to local file '{src}' and has not been staged/uploaded for publishing.")
    return errors


def _slug_name(stem: str) -> str:
    cleaned = re.sub(r"[^a-z0-9]+", "-", stem.lower()).strip("-")
    return cleaned[:32] or "asset"


def stage_block_media(
    blocks: list[dict[str, Any]],
    *,
    repo_root: Path,
    target_mode: str = "github",
    media_client: Any = None,
    scope: str = "school",
) -> list[dict[str, Any]]:
    """Stage or upload any local media files referenced in blocks, replacing local paths with real public/D1 URLs.

    Preserves the original local file untouched and maintains exact block ordering.
    """
    from .importers import MAX_D1_ASSET_BYTES, compress_image_preserving_gif

    updated: list[dict[str, Any]] = []
    for block in blocks:
        blk = copy.deepcopy(block)
        btype = blk.get("type", "paragraph")
        src = str(blk.get("src") or "").strip()
        if btype in ("image", "diagram", "pdf", "pptx", "docx", "audio", "video") and src and is_local_file_path(src):
            local_path = Path(src)
            if not local_path.is_file():
                raise FileNotFoundError(f"Local media file not found: {local_path}")
            size = local_path.stat().st_size
            if size <= 0:
                raise ValueError(f"Media file is empty: {local_path.name}")
            if size > MAX_D1_ASSET_BYTES:
                raise ValueError(f"{local_path.name} ({size / (1024*1024):.1f} MB) exceeds the 12 MB free-tier limit.")

            if target_mode == "d1":
                if media_client is None or not getattr(media_client, "connected", False):
                    raise PermissionError(
                        f"Cannot publish '{local_path.name}' to D1: Admin Firebase ID token is required to upload media."
                    )
                res = media_client.upload_media(local_path)
                attachment = res.get("attachment") if isinstance(res, dict) else None
                if not isinstance(attachment, dict) and isinstance(res, dict) and res.get("duplicate"):
                    candidate = res.get("asset")
                    attachment = candidate if isinstance(candidate, dict) else None
                if not isinstance(attachment, dict):
                    raise ValueError("D1 media upload did not return a valid attachment object.")
                public_url = str(attachment.get("url") or "").strip()
                storage_key = str(attachment.get("storageKey") or "").strip()
                if not public_url.startswith("/api/media/") or not storage_key:
                    raise ValueError("D1 media upload returned an invalid public URL or storage key.")
                blk["src"] = public_url
                blk["storageKey"] = storage_key
                if attachment.get("contentType"):
                    blk["contentType"] = str(attachment["contentType"])
                blk["size"] = int(attachment.get("size") or size)
            else:
                ext = local_path.suffix.lower()
                if btype in ("image", "diagram"):
                    sub = "images/editor-content"
                elif btype == "video":
                    sub = "videos/editor-content"
                elif btype == "audio":
                    sub = "audio/editor-content"
                else:
                    sub = "documents/editor-content"
                dest_dir = repo_root / "web" / "public" / sub
                dest_dir.mkdir(parents=True, exist_ok=True)
                digest = hashlib.sha256(local_path.read_bytes()).hexdigest()[:10]
                dest_name = f"{_slug_name(local_path.stem)}-{digest}{ext}"
                dest_path = dest_dir / dest_name
                if btype in ("image", "diagram") and ext in (".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"):
                    compress_image_preserving_gif(local_path, dest_path)
                else:
                    shutil.copy2(local_path, dest_path)
                blk["src"] = f"/{sub}/{dest_name}"
                blk["size"] = dest_path.stat().st_size
        updated.append(blk)
    return updated


def upload_staged_media_to_d1(
    markdown: str,
    *,
    repo_root: Path,
    media_client: Any,
    scope: str = "school",
) -> tuple[str, list[dict[str, Any]]]:
    """Upload any locally staged `/images|documents|videos|audio/editor-content/...` or OS paths to D1 MEDIA_DB.

    Returns `(updated_markdown, uploaded_attachments)` with real `/api/media/...` URLs and storageKeys.
    """
    blocks = markdown_to_blocks(markdown)
    uploaded_attachments: list[dict[str, Any]] = []
    updated_blocks: list[dict[str, Any]] = []
    for block in blocks:
        blk = copy.deepcopy(block)
        btype = blk.get("type", "paragraph")
        src = str(blk.get("src") or "").strip()
        local_candidate: Path | None = None
        if btype in ("image", "diagram", "pdf", "pptx", "docx", "audio", "video") and src:
            if is_local_file_path(src):
                local_candidate = Path(src)
            elif src.startswith(("/images/editor-content/", "/documents/editor-content/", "/videos/editor-content/", "/audio/editor-content/")):
                candidate = repo_root / "web" / "public" / src.lstrip("/")
                if candidate.is_file():
                    local_candidate = candidate

        if local_candidate is not None:
            if not local_candidate.is_file():
                raise FileNotFoundError(f"Media file not found for D1 upload: {local_candidate}")
            if media_client is None or not getattr(media_client, "connected", False):
                raise PermissionError(f"Admin token is required to upload '{local_candidate.name}' to D1 media storage.")
            # Match D1MediaClient.upload_media() and the /api/admin/media finalize response.
            # The endpoint returns the public asset under { attachment: {...} }, not at the response root.
            res = media_client.upload_media(local_candidate)
            attachment = res.get("attachment") if isinstance(res, dict) else None
            if not isinstance(attachment, dict) and isinstance(res, dict) and res.get("duplicate"):
                candidate = res.get("asset")
                attachment = candidate if isinstance(candidate, dict) else None
            if not isinstance(attachment, dict):
                raise ValueError("D1 media upload did not return a valid attachment object.")
            real_url = str(attachment.get("url") or "").strip()
            storage_key = str(attachment.get("storageKey") or "").strip()
            if not real_url.startswith("/api/media/") or not storage_key:
                raise ValueError("D1 media upload returned an invalid public URL or storage key.")
            blk["src"] = real_url
            label = str(blk.get("caption") or blk.get("title") or blk.get("alt") or local_candidate.name).strip()
            uploaded_attachments.append({
                "id": f"att-{len(uploaded_attachments)}",
                "label": label[:180],
                "url": real_url,
                "kind": _attachment_kind_for(btype, real_url),
                "storageKey": storage_key,
                "contentType": str(attachment.get("contentType") or ""),
                "size": int(attachment.get("size") or local_candidate.stat().st_size),
            })
        updated_blocks.append(blk)
    return blocks_to_markdown(updated_blocks), uploaded_attachments


def blocks_to_managed_payload(blocks: list[dict[str, Any]]) -> tuple[str, list[dict[str, Any]], list[dict[str, Any]]]:
    """Convert ordered blocks to `(body_markdown, managed_blocks, managed_attachments)` for D1."""
    errors = validate_blocks_for_publish(blocks)
    if errors:
        raise ValueError("; ".join(errors))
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
    r"@\[(?P<at_kind>pdf|slides|pptx|docx|word|audio|video)\]\((?P<at_src>[^)|\n]+)(?:\|(?P<at_title>[^)]*))?\)|"
    r"\[(?P<tag>PDF|Slides|Word|Audio|Video):\s*(?P<media_title>[^\]]*)\]\((?P<media_src>[^)]+)\))$"
)


def _strip_heading_emphasis(value: str) -> str:
    """Remove only a complete outer Markdown emphasis wrapper from a heading label."""
    text = str(value or "").strip()
    wrapped = re.fullmatch(r"(\*{1,3}|_{1,3})(.+?)\1", text)
    return wrapped.group(2).strip() if wrapped else text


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


    heading_stack: list[tuple[int, str]] = []

    def remember_heading(level: int, title: str) -> None:
        while heading_stack and heading_stack[-1][0] >= level:
            heading_stack.pop()
        heading_stack.append((level, title))

    emphasis_labels = {
        "answer", "explanation", "difference in magnitude", "amplitude ratio",
        "energy ratio", "given", "to find", "solution", "working",
        "substitution", "calculation", "therefore", "final answer", "note",
    }

    def is_emphasis_label(title: str) -> bool:
        return re.sub(r"\s+", " ", title.strip()).rstrip(":").casefold() in emphasis_labels

    def is_list_item_heading(title: str) -> bool:
        return bool(re.match(r"^(?:\d+[.)]\s+|[A-Z]\.\s+)", title))

    def infer_bold_heading_level(title: str) -> int:
        dotted = re.match(r"^(\d+(?:\.\d+)+)\s+", title)
        if dotted:
            return min(6, len(dotted.group(1).split(".")))

        if re.match(r"^\d+[.)]\s+", title):
            parent = next(
                (level for level, parent_title in reversed(heading_stack)
                 if not is_list_item_heading(parent_title)),
                heading_stack[-1][0] if heading_stack else 1,
            )
            return min(6, parent + 1)

        if re.match(r"^[A-Z]\.\s+", title):
            parent = next(
                (level for level, parent_title in reversed(heading_stack)
                 if re.match(r"^\d+[.)]\s+", parent_title)),
                next(
                    (level for level, parent_title in reversed(heading_stack)
                     if not is_list_item_heading(parent_title)),
                    heading_stack[-1][0] if heading_stack else 2,
                ),
            )
            return min(6, parent + 1)

        return min(6, (heading_stack[-1][0] if heading_stack else 2) + 1)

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

        # ATX headings and legacy standalone bold headings.
        # Normalize complete outer emphasis wrappers before entering the visual block model,
        # so the Markdown and Visual Blocks tabs produce the same clean heading semantics.
        h_m = re.match(r"^(#{1,6})\s+(.+)$", stripped)
        bold_h = re.fullmatch(r"\*\*(.+?)\*\*", stripped)
        if h_m or (bold_h and not is_emphasis_label(bold_h.group(1))):
            flush_para()
            if h_m:
                level = len(h_m.group(1))
                title = _strip_heading_emphasis(h_m.group(2))
            else:
                title = _strip_heading_emphasis(bold_h.group(1))
                level = infer_bold_heading_level(title)
            blocks.append(new_block("heading", level=level, text=title))
            remember_heading(level, title)
            i += 1
            continue

        # Media line
        m_m = _MEDIA_LINE_RE.match(stripped)
        if m_m:
            flush_para()
            if m_m.group("img_src"):
                blocks.append(new_block("image", src=m_m.group("img_src").strip(), alt=m_m.group("img_alt").strip(), caption=m_m.group("img_alt").strip()))
            elif m_m.group("at_src"):
                ak = m_m.group("at_kind").lower()
                btype = {"pdf": "pdf", "slides": "pptx", "pptx": "pptx", "docx": "docx", "word": "docx", "audio": "audio", "video": "video"}[ak]
                blocks.append(new_block(btype, src=m_m.group("at_src").strip(), title=(m_m.group("at_title") or "").strip()))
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
