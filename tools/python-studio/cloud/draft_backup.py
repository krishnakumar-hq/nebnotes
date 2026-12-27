"""Safe, full ZIP backup of private Python Studio drafts and referenced local media."""

from __future__ import annotations

import json
import os
import re
import tempfile
import zipfile
import xml.etree.ElementTree as ET
from pathlib import Path, PurePosixPath
from .draft_workspace import draft_has_authored_content

SCHEMA = "nebnotes-academic-package"
SCHEMA_VERSION = 2
MAX_DRAFTS = 1000
MAX_ASSETS = 1022
MAX_ENTRY_BYTES = 60 * 1024 * 1024
MAX_TOTAL_BYTES = 120 * 1024 * 1024
MAX_DRAFT_JSON_BYTES = 20 * 1024 * 1024

MEDIA_REFERENCE_RE = re.compile(
    r"!\[(?P<alt>[^\]]*)\]\((?P<image>/(?:images/(?:notes|csit|editor-content)|documents/editor-content|notices)/[^)\s]+)\)"
    r"|@\[(?P<kind>pdf|video|slides|pptx|docx|audio)\]\((?P<media>/(?:documents/editor-content|videos/editor-content|audio/editor-content)/[^)|\s]+)(?:\|(?P<caption>[^)]*))?\)"
)

SUPPORTED_CONTENT_TYPES = {
    "school-notes",
    "school-question",
    "school-numerical",
    "school-important",
    "school-assignment",
    "school-model-paper",
    "school-mcq-draft",
    "bachelor-resource",
    "notice",
    "result",
    "calendar-event",
}

README = """NEB NOTES PYTHON STUDIO — PRIVATE DRAFT LIBRARY BACKUP

This archive contains private draft copies and the local media files referenced
by those drafts. It is an importable NEB Notes academic package (schema v2).

Restoring this archive creates NEW private draft copies. It does not overwrite
or delete existing drafts, alter published lessons, assign public visibility,
submit content for review, or publish anything.

Keep this archive private. Review its contents before sharing it.
"""


def _map_strings(value, transform):
    if isinstance(value, str):
        return transform(value)
    if isinstance(value, dict):
        return {key: _map_strings(child, transform) for key, child in value.items()}
    if isinstance(value, list):
        return [_map_strings(child, transform) for child in value]
    if isinstance(value, tuple):
        return tuple(_map_strings(child, transform) for child in value)
    return value


def _iter_strings(value):
    if isinstance(value, str):
        yield value
    elif isinstance(value, dict):
        for child in value.values():
            yield from _iter_strings(child)
    elif isinstance(value, (list, tuple)):
        for child in value:
            yield from _iter_strings(child)


def _media_references(value):
    results = []
    seen = set()
    for text in _iter_strings(value):
        for match in MEDIA_REFERENCE_RE.finditer(text):
            if match.group("image"):
                item = ("image", match.group("image"), match.group("alt") or "", "")
            else:
                item = (match.group("kind"), match.group("media"), "", match.group("caption") or "")
            key = (item[0], item[1])
            if key not in seen:
                seen.add(key)
                results.append(item)
    return results


def _replace_media_with_tokens(value, url_to_asset_id):
    def transform(text):
        def replace(match):
            url = match.group("image") or match.group("media")
            asset_id = url_to_asset_id.get(url)
            if not asset_id:
                return match.group(0)
            return "{{asset:" + asset_id + "}}"
        return MEDIA_REFERENCE_RE.sub(replace, text)
    return _map_strings(value, transform)


def _safe_public_file(public_root: Path, url: str) -> Path:
    if (
        not isinstance(url, str)
        or not url.startswith("/")
        or "\\" in url
        or "?" in url
        or "#" in url
    ):
        raise ValueError(f"Unsafe local media URL in a draft: {url!r}")
    relative = PurePosixPath(url.lstrip("/"))
    if relative.is_absolute() or not relative.parts or any(part in {"", ".", ".."} for part in relative.parts):
        raise ValueError(f"Unsafe local media URL in a draft: {url!r}")
    root = public_root.resolve()
    candidate = root
    for part in relative.parts:
        candidate = candidate / part
        if candidate.is_symlink():
            raise ValueError(f"Referenced media path contains a symbolic link: {url}")
    resolved = candidate.resolve()
    try:
        resolved.relative_to(root)
    except ValueError as exc:
        raise ValueError(f"Media path escapes the public directory: {url}") from exc
    if not resolved.is_file():
        raise ValueError(f"Referenced local media is missing or unsafe: {url}")
    return resolved



def _validate_backup_media(kind: str, path: Path) -> None:
    """Apply bounded file-type checks before media enters a portable archive."""
    from .importers import validate_openxml_archive

    data = path.read_bytes()
    ext = path.suffix.lower()
    limits = {"image": 5, "pdf": 20, "video": 50, "audio": 12, "slides": 40, "docx": 30}
    limit = limits.get(kind)
    if limit is None or not data or len(data) > limit * 1024 * 1024:
        raise ValueError(f"Referenced {kind} media is empty, unsupported or exceeds its {limit or 0} MB limit.")

    if kind == "image":
        png_end = b"IEND" + bytes((0xAE, 0x42, 0x60, 0x82))
        valid = {
            ".png": data.startswith(bytes((0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A))) and len(data) >= 24 and data[12:16] == b"IHDR" and data[-8:] == png_end,
            ".jpg": data.startswith(bytes((0xFF, 0xD8, 0xFF))) and data.endswith(bytes((0xFF, 0xD9))),
            ".jpeg": data.startswith(bytes((0xFF, 0xD8, 0xFF))) and data.endswith(bytes((0xFF, 0xD9))),
            ".webp": data.startswith(b"RIFF") and data[8:12] == b"WEBP" and len(data) >= 20 and int.from_bytes(data[4:8], "little") + 8 <= len(data),
            ".gif": data[:6] in {b"GIF87a", b"GIF89a"} and data.endswith(b";"),
        }
        if ext in valid and valid[ext]:
            return
        if ext != ".svg":
            raise ValueError(f"Referenced image has an invalid or unsupported image signature: {path.name}")
        upper = data.upper()
        if b"<!DOCTYPE" in upper or b"<!ENTITY" in upper:
            raise ValueError("SVG DTD/entity declarations are blocked in draft backups.")
        root = ET.fromstring(data)
        if root.tag.rsplit("}", 1)[-1].lower() != "svg":
            raise ValueError("Referenced SVG has an invalid root element.")
        for node in root.iter():
            if node.tag.rsplit("}", 1)[-1].lower() in {"script", "style", "foreignobject", "iframe", "object", "embed"}:
                raise ValueError("Referenced SVG contains active content.")
            for key, value in node.attrib.items():
                name, value = key.rsplit("}", 1)[-1].lower(), str(value).lower()
                if name.startswith("on") or any(token in value for token in ("javascript:", "data:", "http://", "https://", "@import")):
                    raise ValueError("Referenced SVG contains an unsafe attribute or external resource.")
        return

    if kind == "pdf":
        if not data.startswith(b"%PDF-") or b"%%EOF" not in data[-2048:]:
            raise ValueError("Referenced PDF is invalid.")
        upper = data.upper()
        blocked = (b"JAVASCRIPT", b"LAUNCH", b"SUBMITFORM", b"IMPORTDATA", b"GOTOR")
        if any(re.search(rb"/" + token + rb"(?=[\s/<>()\[\]{}])", upper) for token in blocked) or re.search(rb"/JS(?=[\s/<>()\[\]{}])", upper):
            raise ValueError("Referenced PDF contains executable or remote-launch actions.")
        return

    if kind == "video":
        if not ((ext == ".mp4" and len(data) >= 12 and data[4:8] == b"ftyp") or (ext == ".webm" and data.startswith(bytes((0x1A, 0x45, 0xDF, 0xA3))))):
            raise ValueError("Only valid MP4 and WebM video files are supported.")
        return

    if kind == "audio":
        valid_audio = (
            (ext == ".mp3" and (data.startswith(b"ID3") or (len(data) > 1 and data[0] == 0xFF and (data[1] & 0xE0) == 0xE0)))
            or (ext == ".wav" and len(data) >= 12 and data.startswith(b"RIFF") and data[8:12] == b"WAVE")
            or (ext == ".ogg" and data.startswith(b"OggS"))
            or (ext == ".m4a" and len(data) >= 12 and data[4:8] == b"ftyp")
        )
        if not valid_audio:
            raise ValueError("Referenced audio has an invalid or unsupported signature.")
        return

    expected = {
        "slides": (".pptx", {"[Content_Types].xml", "ppt/presentation.xml"}),
        "docx": (".docx", {"[Content_Types].xml", "word/document.xml", "_rels/.rels"}),
    }
    expected_suffix, required_entries = expected[kind]
    if ext != expected_suffix:
        raise ValueError(f"Expected a macro-free {expected_suffix} media file.")
    validate_openxml_archive(path)
    with zipfile.ZipFile(path, "r") as archive:
        names = {info.filename for info in archive.infolist()}
        if not required_entries.issubset(names) or archive.testzip() is not None:
            raise ValueError(f"Referenced {kind} document is not a valid Open XML package.")


def _load_draft_files(draft_root: Path, output_path: Path):
    if not draft_root.is_dir():
        raise ValueError(f"Python Studio draft folder does not exist: {draft_root}")
    drafts = []
    seen_ids = set()
    total_draft_bytes = 0
    output_resolved = output_path.resolve()
    for path in sorted(draft_root.rglob("*.json")):
        if path.name.lower() == "recovery.json":
            continue
        if path.is_symlink() or not path.is_file():
            raise ValueError(f"Refusing to include a symbolic link or non-file: {path.name}")
        try:
            if path.resolve() == output_resolved:
                continue
        except OSError:
            pass
        size = path.stat().st_size
        if size <= 0 or size > MAX_DRAFT_JSON_BYTES:
            raise ValueError(f"Draft JSON has an invalid size: {path.name}")
        total_draft_bytes += size
        if total_draft_bytes > MAX_TOTAL_BYTES:
            raise ValueError("The draft library JSON exceeds the 120 MB backup safety limit.")
        try:
            item = json.loads(path.read_text(encoding="utf-8-sig"))
        except (OSError, UnicodeError, json.JSONDecodeError) as exc:
            raise ValueError(f"Draft JSON cannot be read safely: {path.name}") from exc
        if not isinstance(item, dict):
            raise ValueError(f"Draft JSON must contain an object: {path.name}")
        kind = item.get("contentType")
        if kind not in SUPPORTED_CONTENT_TYPES:
            raise ValueError(f"Unsupported draft content type in {path.name}: {kind!r}")
        context = item.get("context")
        if not isinstance(context, dict):
            raise ValueError(f"Draft context is missing or invalid in {path.name}")
        if (str(kind).startswith("school-") or kind == "bachelor-resource") and context.get("programme") not in {"school", "csit"}:
            raise ValueError(f"Academic programme context is invalid in {path.name}")
        draft_id = item.get("id")
        if isinstance(draft_id, str) and draft_id:
            if draft_id in seen_ids:
                raise ValueError(f"Duplicate draft ID found in the library: {draft_id}")
            seen_ids.add(draft_id)
        fields = item.get("fields", {})
        if not isinstance(fields, dict):
            raise ValueError(f"Draft fields must be an object in {path.name}")
        body = item.get("body", "")
        question = item.get("question", "")
        if not isinstance(body, str) or not isinstance(question, str):
            raise ValueError(f"Draft body and question must be text in {path.name}")
        if not draft_has_authored_content(item):
            raise ValueError(f"Draft has no authored content: {path.name}")
        fields_text = item.get("fieldsText")
        if fields_text is not None and not isinstance(fields_text, str):
            raise ValueError(f"Draft fieldsText must be text in {path.name}")
        date_input = item.get("dateInput", item.get("dateInputAD", ""))
        date_system = item.get("dateSystem", "AD")
        if not isinstance(date_input, str) or not isinstance(date_system, str):
            raise ValueError(f"Draft date metadata must be text in {path.name}")
        drafts.append({
            "source": path,
            "contentType": kind,
            "contentLabel": str(item.get("contentLabel") or ""),
            "title": str(item.get("title") or ""),
            "summary": str(item.get("summary") or ""),
            "question": question,
            "body": body,
            "fields": fields,
            "fieldsText": fields_text,
            "dateInput": date_input,
            "dateSystem": date_system,
            "context": context,
        })
        if len(drafts) > MAX_DRAFTS:
            raise ValueError(f"The full backup supports up to {MAX_DRAFTS} draft records per archive.")
    if not drafts:
        raise ValueError("No restorable Python Studio drafts were found.")
    return drafts


def export_draft_library_backup(draft_root: Path, public_root: Path, output_path: Path):
    """Write all valid private draft records and referenced public media into one ZIP.

    The archive is fully assembled and validated before the destination path is
    replaced. Existing backup files are never partially truncated on failure.
    """
    draft_root = Path(draft_root)
    public_root = Path(public_root)
    requested_output = Path(output_path).expanduser()
    if requested_output.is_symlink():
        raise ValueError("Choose a regular ZIP destination, not a symbolic link.")
    if not requested_output.name or requested_output.name in {".", ".."}:
        raise ValueError("Choose a valid ZIP file path.")
    output_parent = requested_output.parent.resolve()
    output_parent.mkdir(parents=True, exist_ok=True)
    output_path = output_parent / requested_output.name
    if output_path.suffix.lower() != ".zip":
        raise ValueError("The full draft-library backup must use a .zip filename.")
    if output_path.is_symlink():
        raise ValueError("Refusing to replace a symbolic link at the ZIP destination.")
    draft_root_resolved = Path(draft_root).expanduser().resolve()
    try:
        output_path.relative_to(draft_root_resolved)
    except ValueError:
        pass
    else:
        raise ValueError("Choose a backup destination outside the Python Studio draft library.")
    if output_path.exists() and output_path.is_dir():
        raise ValueError("Choose a ZIP file path, not a folder.")

    drafts = _load_draft_files(draft_root, output_path)
    assets = []
    media_files = {}
    url_to_asset_id = {}
    total_uncompressed = 0

    for draft in drafts:
        record_payload = {
            "contentType": draft["contentType"],
            "contentLabel": draft["contentLabel"],
            "title": draft["title"],
            "summary": draft["summary"],
            "question": draft["question"],
            "body": draft["body"],
            "fields": draft["fields"],
            **({"fieldsText": draft["fieldsText"]} if draft["fieldsText"] is not None else {}),
            "dateInput": draft["dateInput"],
            "dateSystem": draft["dateSystem"],
        }
        for kind, url, alt, caption in _media_references(record_payload):
            key = (kind, url)
            if key in url_to_asset_id:
                continue
            local = _safe_public_file(public_root, url)
            asset_kind = "slides" if kind == "pptx" else kind
            _validate_backup_media(asset_kind, local)
            size = local.stat().st_size
            if size <= 0 or size > MAX_ENTRY_BYTES:
                raise ValueError(f"Referenced media has an invalid size: {url}")
            total_uncompressed += size
            if total_uncompressed > MAX_TOTAL_BYTES:
                raise ValueError("The full draft backup exceeds the 120 MB uncompressed safety limit.")
            asset_id = f"asset-{len(assets) + 1:04d}"
            suffix = local.suffix.lower()
            entry = f"assets/{asset_id}{suffix}"
            assets.append({
                "id": asset_id,
                "kind": asset_kind,
                "file": entry,
                "alt": alt,
                "caption": caption or local.stem,
            })
            media_files[entry] = local.read_bytes()
            url_to_asset_id[key] = asset_id
            url_to_asset_id[url] = asset_id
            if len(assets) > MAX_ASSETS:
                raise ValueError(f"The backup supports up to {MAX_ASSETS} referenced media files.")

    records = []
    for draft in drafts:
        record_payload = {
            "contentType": draft["contentType"],
            "contentLabel": draft["contentLabel"],
            "title": draft["title"],
            "summary": draft["summary"],
            "question": draft["question"],
            "body": draft["body"],
            "fields": draft["fields"],
            **({"fieldsText": draft["fieldsText"]} if draft["fieldsText"] is not None else {}),
            "dateInput": draft["dateInput"],
            "dateSystem": draft["dateSystem"],
        }
        transformed = _replace_media_with_tokens(record_payload, url_to_asset_id)
        transformed["context"] = draft["context"]
        records.append(transformed)

    manifest = {
        "schema": SCHEMA,
        "schemaVersion": SCHEMA_VERSION,
        "context": {},
        "records": records,
        "assets": assets,
        "backupType": "python-studio-draft-library",
        "createdAt": __import__("datetime").datetime.now(__import__("datetime").timezone.utc).isoformat(),
        "restoreMode": "new-private-drafts",
    }
    manifest_bytes = (json.dumps(manifest, ensure_ascii=False, indent=2) + "\n").encode("utf-8")
    if len(manifest_bytes) > MAX_ENTRY_BYTES:
        raise ValueError("The ZIP manifest exceeds the 60 MB per-entry safety limit.")
    total_uncompressed += len(manifest_bytes) + len(README.encode("utf-8"))
    if total_uncompressed > MAX_TOTAL_BYTES:
        raise ValueError("The ZIP backup exceeds the 120 MB total uncompressed size limit.")
    if 2 + len(assets) > 1024:
        raise ValueError("The ZIP backup contains too many files.")

    temp_fd, temp_name = tempfile.mkstemp(
        prefix=f".{output_path.name}.",
        suffix=".tmp",
        dir=str(output_path.parent),
    )
    os.close(temp_fd)
    temporary = Path(temp_name)
    try:
        with zipfile.ZipFile(temporary, "w", compression=zipfile.ZIP_DEFLATED, compresslevel=6) as archive:
            archive.writestr("README.txt", README)
            archive.writestr("manifest.json", manifest_bytes)
            for name, payload in media_files.items():
                archive.writestr(name, payload)
        with zipfile.ZipFile(temporary, "r") as archive:
            bad_member = archive.testzip()
            if bad_member:
                raise ValueError(f"ZIP verification failed for {bad_member}")
            checked_manifest = json.loads(archive.read("manifest.json").decode("utf-8"))
            if checked_manifest.get("schema") != SCHEMA or len(checked_manifest.get("records", [])) != len(drafts):
                raise ValueError("The generated backup failed manifest verification.")
        os.replace(temporary, output_path)
    except Exception:
        try:
            temporary.unlink(missing_ok=True)
        except OSError:
            pass
        raise

    return {
        "output": output_path,
        "drafts": len(drafts),
        "assets": len(assets),
        "bytes": output_path.stat().st_size,
    }
