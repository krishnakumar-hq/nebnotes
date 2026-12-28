#!/usr/bin/env python3
"""NEB Notes Nepal Universal Content Studio (Windows desktop GUI).

Drafts are local/private. Publishing always creates a content branch and PR;
this application never pushes directly to master and never deploys production.
"""
from __future__ import annotations

import hashlib
import json
import os
import posixpath
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import tkinter as tk
import urllib.error
import urllib.request
import uuid
import webbrowser
import zipfile
import stat
import xml.etree.ElementTree as ET
from datetime import datetime, timezone, timedelta
from pathlib import Path
from tkinter import filedialog, messagebox, simpledialog, ttk
from urllib.parse import urlparse, urlencode, unquote

try:
    from PIL import Image as PILImage, ImageTk
except ImportError:  # Pillow is installed by the Windows installer; keep a safe fallback.
    PILImage = None
    ImageTk = None

from cloud.admin_export import build_admin_import_instructions, build_admin_panel_payload, build_ordered_blocks_from_markdown
from cloud.draft_backup import export_draft_library_backup
from cloud.importers import import_docx, import_legacy_html, import_legacy_text, import_pdf, import_pptx
from cloud.block_model import blocks_to_markdown, markdown_to_blocks, stage_block_media, upload_staged_media_to_d1, validate_blocks_for_publish, validate_math_markdown
from cloud.d1_admin_client import AdminApiError, D1AdminClient
from cloud.draft_workspace import MCQ_CONTENT_LABEL, VISIBLE_CONTENT_LABELS, contexts_match_for_lesson, context_identity, display_content_label_for_draft, draft_has_authored_content, find_matching_workspace_draft, question_type_for_label
from cloud.github_auth import GitHubAuthSession, check_github_connection, get_github_token_secure
from cloud.github_drafts import CloudDraftError, ConcurrentEditError, GitHubDraftStore
from cloud.manifest_client import check_live_website, load_local_manifest
from cloud.media_client import D1MediaClient, MediaApiError, MediaValidationError
from cloud.mirror_views import CalendarNoticesWindow, CsitManagerWindow, CsitMcqManagerWindow, SchoolMcqManagerWindow, SiteLibraryWindow, filter_school_subjects_by_grade, fit_window_to_screen, prompt_admin_token
from cloud.preview_server import build_preview_server_env, build_preview_urls, find_available_loopback_port, find_existing_preview_port, preview_server_ready
from cloud.record_adapters import SourceRecordAdapter
from cloud.site_sync import WebsiteSyncClient
from cloud.static_publisher import find_static_source_module, merge_published_mcq_registry, publish_static_record_pr
from cloud.published_mcqs import split_csit_mcq_questions
from cloud.qa_importer import build_school_qa_drafts, parse_qa_text
from cloud.chapter_package_importer import build_school_chapter_package_drafts, parse_school_chapter_package_text
from cloud.studio_updater import read_installed_version
from cloud.workspace_views import DiagnosticsPanel, HomePanel, OrderedBlockEditor, SettingsUpdatesPanel

STUDIO_DIR = Path(__file__).resolve().parent
ROOT = STUDIO_DIR.parents[1]
TEMPLATES_DIR = STUDIO_DIR / "templates"
CONFIG_PATH = STUDIO_DIR / ".studio-config.json"


def default_draft_root() -> Path:
    """Return the per-user draft directory outside the public repository checkout."""
    local_app_data = os.environ.get("LOCALAPPDATA", "").strip()
    base = Path(local_app_data).expanduser() if local_app_data else Path.home() / "AppData" / "Local"
    return base / "NEBNotesNepal" / "ContentStudio" / "Drafts"


DEFAULT_DRAFT_ROOT = default_draft_root()
REPO = "krishnakumar-hq/nebnotes"
SCHOOL_CATALOG = Path(os.environ.get("NEBNOTES_EDITOR_CATALOG_PATH", str(Path.home() / ".nebnotes-notes-editor-catalog.json")))
MEDIA_TOOLBAR_ACTIONS = (
    ("Image / GIF…", "_add_image"),
    ("Video file…", "_add_video_file"),
    ("PDF…", "_add_pdf"),
    ("PowerPoint…", "_add_slides"),
    ("Word…", "_add_word"),
    ("Video URL…", "_add_video"),
)
MEDIA_FILE_PICKERS = {
    "image": ("Select educational image", [("Images and animations", "*.png *.jpg *.jpeg *.webp *.gif *.svg")]),
    "video": ("Select educational video", [("MP4 / WebM video", "*.mp4 *.webm")]),
    "pdf": ("Select PDF attachment", [("PDF files", "*.pdf")]),
    "pptx": ("Select PowerPoint slide deck", [("PowerPoint presentation", "*.pptx")]),
    "docx": ("Select Word document", [("Word documents", "*.docx *.doc *.docm")]),
}


def choose_media_file(media_type: str) -> str:
    """Open the file picker configured for one specific supported media type."""
    try:
        title, filetypes = MEDIA_FILE_PICKERS[media_type]
    except KeyError as exc:
        raise ValueError(f"Unsupported media picker: {media_type}") from exc
    return filedialog.askopenfilename(title=title, filetypes=filetypes)

COURSE_FILES = [
    Path("shared/data/bachelors/csitCoursesSem1to4.ts"),
    Path("shared/data/bachelors/csitCoursesSem5to6.ts"),
    Path("shared/data/bachelors/csitCoursesSem7to8.ts"),
]
def resolve_draft_root() -> Path:
    """Resolve the active local drafts directory, respecting explicit user overrides."""
    env_dir = os.environ.get("NEBNOTES_STUDIO_DRAFTS_DIR", "").strip()
    if env_dir:
        return Path(env_dir).expanduser()
    if CONFIG_PATH.is_file():
        try:
            cfg = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
            custom = cfg.get("draftsDir")
            if isinstance(custom, str) and custom.strip():
                return Path(custom.strip()).expanduser()
        except (OSError, ValueError):
            pass
    return default_draft_root()


def legacy_draft_roots() -> tuple[Path, ...]:
    """Known pre-2.3 draft locations. They are copied, never moved or deleted."""
    return (
        STUDIO_DIR / "drafts",
        Path.home() / ".nebnotes-content-editor" / "drafts",
    )


def migrate_legacy_drafts(
    target_root: Path | None = None,
    source_roots: tuple[Path, ...] | list[Path] | None = None,
) -> dict[str, int]:
    """Copy legacy draft files to the active root without overwriting or deleting anything.

    Identical files are skipped. Name collisions are preserved under
    Legacy Imports/<source-folder>/; the original files are never removed.
    """
    target = Path(target_root) if target_root is not None else DRAFT_ROOT
    sources = legacy_draft_roots() if source_roots is None else tuple(Path(p) for p in source_roots)
    copied = unchanged = conflicts = 0

    for source in sources:
        source = Path(source)
        if not source.is_dir() or source.resolve() == target.resolve():
            continue
        for original in sorted(source.rglob("*")):
            if not original.is_file():
                continue
            relative = original.relative_to(source)
            destination = target / relative
            source_digest = sha256_file(original)
            if destination.is_file():
                if sha256_file(destination) == source_digest:
                    unchanged += 1
                    continue
                destination = target / "Legacy Imports" / source.parent.name / relative
                if destination.is_file() and sha256_file(destination) == source_digest:
                    unchanged += 1
                    continue
                if destination.exists():
                    stem, suffix = destination.stem, destination.suffix
                    candidate = destination.with_name(f"{stem}.{source_digest[:10]}{suffix}")
                    serial = 2
                    while candidate.exists() and sha256_file(candidate) != source_digest:
                        candidate = destination.with_name(f"{stem}.{source_digest[:10]}-{serial}{suffix}")
                        serial += 1
                    destination = candidate
                conflicts += 1
            destination.parent.mkdir(parents=True, exist_ok=True)
            if not destination.exists():
                shutil.copy2(original, destination)
                copied += 1
            else:
                unchanged += 1

    return {"copied": copied, "unchanged": unchanged, "conflicts": conflicts}


def save_draft_root_setting(folder: Path | None) -> Path:
    """Persist a user-selected drafts directory in the local studio config."""
    global DRAFT_ROOT
    target = Path(folder).expanduser() if folder is not None else default_draft_root()
    cfg = {}
    if CONFIG_PATH.is_file():
        try:
            cfg = json.loads(CONFIG_PATH.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            cfg = {}
    if folder is None:
        cfg.pop("draftsDir", None)
    else:
        cfg["draftsDir"] = str(target)
    atomic_json(CONFIG_PATH, cfg)
    DRAFT_ROOT = target
    return DRAFT_ROOT


DRAFT_ROOT = resolve_draft_root()
PREVIEW_ROOT = ROOT / "web/public/__editor-preview"

CONTENT_TYPES = {
    "Chapter notes": "school-notes",
    "Very short answer question": "school-question",
    "Short answer question": "school-question",
    "Long answer question": "school-question",
    "Conceptual question": "school-question",
    "Definition question": "school-question",
    "Vocabulary question": "school-question",
    "Diagram-based question": "school-question",
    "Comprehension question": "school-question",
    "Critical-thinking question": "school-question",
    "Grammar question": "school-question",
    "Writing question": "school-question",
    "Numerical question": "school-numerical",
    "Derivation / proof": "school-numerical",
    "Important question": "school-important",
    "Assignment with solution": "school-assignment",
    "Model question paper": "school-model-paper",
    MCQ_CONTENT_LABEL: "school-mcq-draft",
    "Bachelor course resource": "bachelor-resource",
    "Notice / announcement": "notice",
    "Examination result information": "result",
    "Academic calendar event": "calendar-event",
    # Legacy labels stay readable for drafts created by older Studio versions.
    "Short / long answer": "school-question",
    "Numerical / derivation": "school-numerical",
    "MCQ — draft only (answer-key security gate)": "school-mcq-draft",
}

def resolve_school_bulk_qa_target(content_label: str) -> tuple[str, str]:
    """Resolve a bulk Q&A paste target, defaulting Chapter Notes to Short Answer."""
    kind = CONTENT_TYPES.get(content_label, "")
    if kind == "school-mcq-draft":
        raise ValueError("MCQs must be imported from the separate MCQ bank.")
    if kind in {"school-question", "school-numerical", "school-important"}:
        return content_label, kind
    return "Short answer question", "school-question"


def format_qa_items_as_markdown(items: list[dict[str, str]]) -> str:
    """Format parsed question/answer pairs as copyable Markdown, preserving LaTeX."""
    if not isinstance(items, list) or not items:
        raise ValueError("Preview a complete question-and-answer batch first.")
    sections = []
    for index, item in enumerate(items, start=1):
        if not isinstance(item, dict):
            raise ValueError(f"Question item {index} is not a valid question/answer record.")
        number = str(item.get("number") or index).strip()
        question = str(item.get("question") or "").strip()
        answer = str(item.get("answer") or "").strip()
        if not question or not answer:
            raise ValueError(f"Question {number} must have both question text and an answer.")
        sections.append(
            f"### Question {number}\n\n{question}\n\n**Answer:**\n\n{answer}"
        )
    return "\n\n".join(sections)


def append_qa_markdown_to_notes(existing_markdown: str, items: list[dict[str, str]]) -> str:
    """Append a parsed Q&A batch to Chapter Notes without replacing existing text."""
    addition = format_qa_items_as_markdown(items)
    existing = str(existing_markdown or "").rstrip()
    section = "## Questions and Answers\n\n" + addition
    return f"{existing}\n\n{section}" if existing else section


SUPPORTED = {
    "school-notes", "school-question", "school-numerical", "school-important",
    "school-assignment", "school-model-paper", "bachelor-resource", "notice",
    "result", "calendar-event",
}


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


def convert_repository_date(repo: Path, system: str, raw: str) -> dict:
    """Convert one AD/BS date through the repository's authoritative calendar engine."""
    value = (raw or "").strip()
    if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", value):
        raise ValueError("Enter the date as YYYY-MM-DD in the selected calendar system.")
    script = repo / "scripts/nebnotes_editor_date.ts"
    cli_candidates = [repo / "web/node_modules/tsx/dist/cli.mjs", repo / "node_modules/tsx/dist/cli.mjs",
                      repo.parent / "EduAPP/web/node_modules/tsx/dist/cli.mjs"]
    cli = next((candidate for candidate in cli_candidates if candidate.is_file()), None)
    if not script.is_file() or cli is None:
        raise RuntimeError("The repository calendar converter or its locked tsx dependency is missing. Run npm ci in the repository before converting dates.")
    result = subprocess.run(
        ["node", str(cli), str(script), system, value], cwd=repo, text=True,
        capture_output=True, encoding="utf-8", errors="replace"
    )
    if result.returncode:
        raise ValueError((result.stderr or result.stdout).strip() or "Calendar date conversion failed.")
    try:
        converted = json.loads(result.stdout.strip().splitlines()[-1])
    except (ValueError, IndexError) as exc:
        raise ValueError("The repository calendar converter returned an invalid response.") from exc
    required = ("dateBS", "dateAD", "isoDate")
    if any(not isinstance(converted.get(key), str) or not converted[key].strip() for key in required):
        raise ValueError("The calendar converter did not return all required B.S., A.D. and ISO values.")
    return converted


def normalize_notice_publication_fields(draft: dict, repo: Path = ROOT) -> dict:
    """Fill the canonical NoticeItem publication fields from the visible date control.

    Supports legacy `publishedAt` as an alias for `publishedAtISO`, but never
    invents a date: an entered date must be converted by nepdate-core.
    """
    if draft.get("contentType") != "notice":
        return draft
    fields = dict(draft.get("fields") or {})
    if not fields.get("publishedAtISO") and isinstance(fields.get("publishedAt"), str):
        alias = fields["publishedAt"].strip()
        if alias:
            try:
                parsed = datetime.fromisoformat(alias.replace("Z", "+00:00"))
                if parsed.tzinfo is None:
                    parsed = parsed.replace(tzinfo=timezone(timedelta(hours=5, minutes=45)))
                fields["publishedAtISO"] = parsed.isoformat()
            except ValueError:
                # A non-ISO legacy value will be handled through the visible date control below.
                pass
    required_date_fields = ("publishedAtBS", "publishedAtAD", "publishedAtISO")
    if any(not fields.get(key) for key in required_date_fields):
        raw_date = str(draft.get("dateInput") or "").strip()
        date_system = str(draft.get("dateSystem") or "AD").upper()
        if raw_date:
            converted = convert_repository_date(repo, date_system, raw_date)
            fields.setdefault("publishedAtBS", converted["dateBS"])
            fields.setdefault("publishedAtAD", converted["dateAD"])
            fields.setdefault("publishedAtISO", converted["isoDate"])
            # Replace empty strings as well as absent values, but preserve an explicitly entered date.
            for key, source_key in (("publishedAtBS", "dateBS"), ("publishedAtAD", "dateAD"), ("publishedAtISO", "isoDate")):
                if not fields.get(key):
                    fields[key] = converted[source_key]
            fields["dateConversionSource"] = {
                "enteredSystem": date_system, "enteredValue": raw_date,
                "converter": "repository nepdate-core via calendarEngine"
            }
    draft["fields"] = fields
    return draft


def slug(value: str) -> str:
    out = re.sub(r"[^a-zA-Z0-9-]+", "-", str(value)).strip("-").lower()
    return out or "content"


def run_git(cwd: Path, *args: str, check: bool = True) -> subprocess.CompletedProcess[str]:
    result = subprocess.run(["git", *map(str, args)], cwd=str(cwd), text=True,
                            encoding="utf-8", errors="replace", capture_output=True)
    if check and result.returncode:
        raise RuntimeError((result.stderr or result.stdout).strip() or "Git command failed")
    return result


def atomic_json(path: Path, payload: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_text(json.dumps(payload, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temp.replace(path)


def strip_trailing_commas(source: str) -> str:
    out, quoted, quote, escaped, i = [], False, "", False, 0
    while i < len(source):
        ch = source[i]
        if quoted:
            out.append(ch)
            if escaped: escaped = False
            elif ch == "\\": escaped = True
            elif ch == quote: quoted = False
            i += 1; continue
        if ch in "\"'": quoted, quote = True, ch; out.append(ch); i += 1; continue
        if ch == ",":
            j = i + 1
            while j < len(source) and source[j].isspace(): j += 1
            if j < len(source) and source[j] in "]}": i += 1; continue
        out.append(ch); i += 1
    return "".join(out)


def load_courses(repo: Path = ROOT) -> list[dict]:
    rows: list[dict] = []
    for relative in COURSE_FILES:
        source = (repo / relative).read_text(encoding="utf-8-sig")
        match = re.search(r"=\s*(\[.*\])\s*;\s*$", source, re.S)
        if not match:
            raise RuntimeError(f"Could not parse the verified CSIT course registry: {relative}")
        parsed = json.loads(strip_trailing_commas(match.group(1)))
        if not isinstance(parsed, list): raise RuntimeError("CSIT course registry is not an array")
        rows.extend(parsed)
    return sorted(rows, key=lambda r: (r.get("semesterNumber", 99), r.get("courseCode", "")))


def load_school_catalog(repo: Path = ROOT, dependency_root: Path | None = None) -> dict:
    """Generate the catalogue from repo's source while optionally reusing installed node_modules."""
    if not (repo / "scripts/generate_notes_editor_catalog.ts").is_file():
        raise RuntimeError("The repository curriculum catalogue generator is missing")
    dependency_root = dependency_root or repo
    cli_candidates = [repo / "web/node_modules/tsx/dist/cli.mjs", repo / "node_modules/tsx/dist/cli.mjs",
                      dependency_root / "web/node_modules/tsx/dist/cli.mjs", dependency_root / "node_modules/tsx/dist/cli.mjs",
                      repo.parent / "EduAPP/web/node_modules/tsx/dist/cli.mjs"]
    cli = next((p for p in cli_candidates if p.is_file()), None)
    if cli is None: raise RuntimeError("Repository dependencies are missing. Install locked npm dependencies from the repository root first.")
    SCHOOL_CATALOG.parent.mkdir(parents=True, exist_ok=True)
    result = subprocess.run(["node", str(cli), "scripts/generate_notes_editor_catalog.ts"], cwd=repo,
                            text=True, encoding="utf-8", errors="replace", capture_output=True)
    if result.returncode:
        raise RuntimeError((result.stderr or result.stdout).strip() or "Curriculum generation failed")
    if not SCHOOL_CATALOG.is_file(): raise RuntimeError("School catalogue JSON was not generated")
    return json.loads(SCHOOL_CATALOG.read_text(encoding="utf-8"))


def link_installed_node_modules(source_repo: Path, target_worktree: Path) -> None:
    """Expose existing ignored dependencies inside a clean worktree without copying them."""
    for relative in (Path("node_modules"), Path("web/node_modules")):
        source = source_repo / relative
        target = target_worktree / relative
        if not source.is_dir() or target.exists():
            continue
        target.parent.mkdir(parents=True, exist_ok=True)
        if os.name == "nt":
            result = subprocess.run(["cmd.exe", "/c", "mklink", "/J", str(target), str(source)],
                                    text=True, encoding="utf-8", errors="replace", capture_output=True)
            if result.returncode:
                raise RuntimeError(f"Could not link installed Node dependencies into the temporary worktree: {(result.stderr or result.stdout).strip()}")
        else:
            target.symlink_to(source, target_is_directory=True)


def sha256_file(path: Path, chunk_size: int = 1024 * 1024) -> str:
    """Hash an asset incrementally so large files are never read into one memory buffer."""
    if chunk_size <= 0:
        raise ValueError("Hash chunk size must be positive.")
    digest = hashlib.sha256()
    with Path(path).open("rb") as stream:
        for chunk in iter(lambda: stream.read(chunk_size), b""):
            digest.update(chunk)
    return digest.hexdigest()


def validate_image(path: Path) -> None:
    ext = path.suffix.lower()
    size = path.stat().st_size
    if size <= 0 or size > 5 * 1024 * 1024:
        raise ValueError("Images must be non-empty and smaller than 5 MB")
    data = path.read_bytes()
    signatures = {".png": data.startswith(b"\x89PNG\r\n\x1a\n") and len(data) >= 24 and data[12:16] == b"IHDR" and data[-8:] == b"IEND\xaeB`\x82",
                  ".jpg": data.startswith(b"\xff\xd8\xff") and data.endswith(b"\xff\xd9"),
                  ".jpeg": data.startswith(b"\xff\xd8\xff") and data.endswith(b"\xff\xd9"),
                  ".webp": data.startswith(b"RIFF") and data[8:12] == b"WEBP" and len(data) >= 20 and int.from_bytes(data[4:8], "little") + 8 <= len(data),
                  ".gif": data[:6] in {b"GIF87a", b"GIF89a"} and data.endswith(b";")}
    if ext in signatures:
        if not signatures[ext]: raise ValueError(f"Invalid {ext} file")
        return
    if ext != ".svg": raise ValueError("Supported image types: PNG, JPG, WebP, animated GIF, SVG")
    if b"<!DOCTYPE" in data.upper() or b"<!ENTITY" in data.upper(): raise ValueError("SVG DTD/entity declarations are blocked")
    root = ET.fromstring(data)
    if root.tag.rsplit("}", 1)[-1].lower() != "svg": raise ValueError("Invalid SVG root")
    for node in root.iter():
        name = node.tag.rsplit("}", 1)[-1].lower()
        if name in {"script", "foreignobject", "iframe", "object", "embed"}: raise ValueError("Unsafe SVG element")
        for key, value in node.attrib.items():
            k, v = key.rsplit("}", 1)[-1].lower(), str(value).lower()
            if k.startswith("on") or any(token in v for token in ("javascript:", "data:", "http://", "https://", "@import")):
                raise ValueError("Unsafe SVG attribute or external resource")
            if "url(" in v and not re.fullmatch(r".*url\(\s*#[\w.:-]+\s*\).*", v): raise ValueError("External SVG URL is blocked")
        text_value=(node.text or "").lower()
        if any(token in text_value for token in ("javascript:", "data:", "http://", "https://", "@import")):
            raise ValueError("Unsafe SVG text/style content")


def validate_pdf(path: Path) -> None:
    data = path.read_bytes()
    if len(data) < 32 or len(data) > 20 * 1024 * 1024 or not data.startswith(b"%PDF-") or b"%%EOF" not in data[-2048:]:
        raise ValueError("PDF is invalid or exceeds 20 MB")
    # Ordinary PDF portfolios, embedded files, rich-media annotations and page-open
    # destinations are common in teaching PDFs. Reject only JavaScript and explicitly
    # executable/remote actions; this signature scan is not a complete PDF sanitizer.
    upper = data.upper()
    blocked_tokens = (b"JAVASCRIPT", b"LAUNCH", b"SUBMITFORM", b"IMPORTDATA", b"GOTOR")
    unsafe = any(re.search(rb"/" + token + rb"(?=[\s/<>()\[\]{}])", upper) for token in blocked_tokens)
    unsafe = unsafe or bool(re.search(rb"/JS(?=[\s/<>()\[\]{}])", upper))
    if unsafe:
        raise ValueError("PDF contains executable or remote-launch actions and cannot be published")


def validate_powerpoint(path: Path) -> None:
    """Accept safe, macro-free PowerPoint .pptx packages only."""
    if path.suffix.lower() != ".pptx":
        raise ValueError("Only macro-free PowerPoint .pptx files are supported; legacy .ppt/.pptm files are blocked")
    data_size = path.stat().st_size
    if not zipfile.is_zipfile(path):
        raise ValueError("PowerPoint file is not a valid .pptx package")
    if data_size < 32 or data_size > 40 * 1024 * 1024:
        raise ValueError("PowerPoint files must be non-empty and no larger than 40 MB")
    try:
        with zipfile.ZipFile(path, "r") as archive:
            infos = archive.infolist()
            if not infos or len(infos) > 500:
                raise ValueError("PowerPoint package has an invalid number of internal files")
            total_uncompressed = 0
            required = {"[Content_Types].xml", "ppt/presentation.xml"}
            names = set()
            for info in infos:
                name = info.filename
                candidate = Path(name)
                mode = (info.external_attr >> 16) & 0xFFFF
                if (not name or name.startswith(("/", "\\")) or "\\" in name or ".." in candidate.parts
                        or candidate.is_absolute() or stat.S_ISLNK(mode)):
                    raise ValueError("PowerPoint package contains an unsafe internal path")
                names.add(name)
                total_uncompressed += info.file_size
                if total_uncompressed > 180 * 1024 * 1024:
                    raise ValueError("PowerPoint package expands beyond the 180 MB safety limit")
                if info.file_size > 80 * 1024 * 1024:
                    raise ValueError("PowerPoint package contains an oversized component")
                if name.lower().endswith("vbaproject.bin") or "macroenabled" in name.lower():
                    raise ValueError("Macro-enabled PowerPoint files cannot be published")
            if not required.issubset(names):
                raise ValueError("File is not a valid PowerPoint .pptx presentation")
            if archive.testzip() is not None:
                raise ValueError("PowerPoint package contains a corrupt internal file")
            content_types = archive.read("[Content_Types].xml").lower()
            if b"macroenabled" in content_types or b"vnd.ms-powerpoint.presentation.macroenabled" in content_types:
                raise ValueError("Macro-enabled PowerPoint files cannot be published")
    except zipfile.BadZipFile as exc:
        raise ValueError("PowerPoint file is not a valid .pptx package") from exc


def validate_word_document(path: Path) -> None:
    """Validate a non-macro Word OOXML document before preview or publishing."""
    suffix = path.suffix.lower()
    if suffix == ".doc":
        raise ValueError("Legacy .doc files are not supported. Open the file in Microsoft Word or LibreOffice and save it as .docx, then upload the converted file.")
    if suffix != ".docx":
        raise ValueError("Only Word .docx files are supported; macro-enabled .docm files are blocked")
    if not zipfile.is_zipfile(path):
        raise ValueError("Word file is not a valid .docx package")
    if path.stat().st_size < 32 or path.stat().st_size > 30 * 1024 * 1024:
        raise ValueError("Word documents must be non-empty and no larger than 30 MB")
    try:
        with zipfile.ZipFile(path, "r") as archive:
            infos = archive.infolist()
            if not infos or len(infos) > 1000:
                raise ValueError("Word package has an invalid number of internal files")
            names: set[str] = set()
            total_uncompressed = 0
            for info in infos:
                name = info.filename
                candidate = Path(name)
                mode = (info.external_attr >> 16) & 0xFFFF
                if (not name or name.startswith(("/", "\\")) or "\\" in name or ".." in candidate.parts
                        or candidate.is_absolute() or stat.S_ISLNK(mode)):
                    raise ValueError("Word package contains an unsafe internal path")
                if info.flag_bits & 0x1:
                    raise ValueError("Encrypted Word packages are not supported")
                names.add(name)
                total_uncompressed += info.file_size
                if total_uncompressed > 120 * 1024 * 1024 or info.file_size > 40 * 1024 * 1024:
                    raise ValueError("Word package expands beyond the 120 MB safety limit")
                if name.lower().endswith("vbaproject.bin") or "macroenabled" in name.lower():
                    raise ValueError("Macro-enabled Word files cannot be published")
            required = {"[Content_Types].xml", "word/document.xml", "_rels/.rels"}
            if not required.issubset(names):
                raise ValueError("File is not a valid Word .docx document")
            if archive.testzip() is not None:
                raise ValueError("Word package contains a corrupt internal file")
            content_types = archive.read("[Content_Types].xml").lower()
            if b"macroenabled" in content_types or b"vnd.ms-word.document.macroenabled" in content_types:
                raise ValueError("Macro-enabled Word files cannot be published")
            document = ET.fromstring(archive.read("word/document.xml"))
            if document.tag.rsplit("}", 1)[-1] != "document":
                raise ValueError("Word package has an invalid document root")
            for name in names:
                if not name.endswith(".rels"):
                    continue
                relationships = ET.fromstring(archive.read(name))
                source_path = name.replace("\\", "/")
                if "/_rels/" in source_path:
                    rel_dir, rel_file = source_path.rsplit("/_rels/", 1)
                    source_dir = rel_dir
                elif source_path.startswith("_rels/"):
                    rel_file = source_path.split("/", 1)[1]
                    source_dir = ""
                else:
                    raise ValueError("Word package has an invalid relationships path")
                for relationship in relationships.iter():
                    if relationship.tag.rsplit("}", 1)[-1] != "Relationship":
                        continue
                    target = relationship.attrib.get("Target", "")
                    if relationship.attrib.get("TargetMode", "").lower() == "external":
                        parsed = urlparse(target)
                        if parsed.scheme not in {"https", "http"} or not parsed.hostname or parsed.username or parsed.password:
                            raise ValueError("Word document contains an unsafe external link")
                    else:
                        if not target or target.startswith(("/", "\\")) or "\\" in target:
                            raise ValueError("Word package contains an unsafe relationship target")
                        resolved = posixpath.normpath(posixpath.join(source_dir, unquote(target)))
                        if resolved == ".." or resolved.startswith("../"):
                            raise ValueError("Word package relationship escapes the document archive")
    except zipfile.BadZipFile as exc:
        raise ValueError("Word file is not a valid .docx package") from exc


def normalize_latex_expression(value: str) -> str:
    """Normalize copied JSON/Markdown LaTeX without destroying aligned row breaks."""
    out: list[str] = []
    i = 0
    while i < len(value):
        if value[i] != "\\":
            out.append(value[i])
            i += 1
            continue
        end = i
        while end < len(value) and value[end] == "\\":
            end += 1
        count = end - i
        tail = value[end:]
        row_break = tail.startswith(("\n", "\r")) or bool(re.match(r"^\[[0-9.]+(?:pt|em|px|ex|mm|cm)\]", tail))
        out.append("\\\\" if count > 1 and row_break else "\\")
        i = end
    return "".join(out)


def normalize_plain_scientific_notation(line: str) -> str:
    """Wrap unambiguous powers of ten in KaTeX delimiters, outside code and math."""
    scientific = re.compile(
        r"(?<![\w$])(?:(?P<coefficient>\d+(?:\.\d+)?)\s*(?:[x×]|\*|\\times)\s*)?"
        r"10\s*\^\s*(?:\{\s*(?P<braced>[+-]?\d+)\s*\}|(?P<plain>[+-]?\d+))(?![\w$])",
        re.IGNORECASE,
    )
    equation = re.compile(
        r"(?<![\w$])(?P<lhs>[A-Za-z][A-Za-z0-9_]*|\d+(?:\.\d+)?)\s*=\s*"
        r"(?P<rhs>(?:(?:\d+(?:\.\d+)?)\s*(?:[x×]|\*|\\times)\s*)?10\s*\^\s*"
        r"(?:\{\s*[+-]?\d+\s*\}|[+-]?\d+))(?![\w$])",
        re.IGNORECASE,
    )
    def math_part(match: re.Match) -> str:
        coefficient = match.group("coefficient")
        exponent = match.group("braced") or match.group("plain")
        prefix = coefficient + r" \times " if coefficient else ""
        return prefix + r"10^{" + exponent + "}"
    def normalize_plain(segment: str) -> str:
        def format_equation(match: re.Match) -> str:
            rhs_match = scientific.search(match.group("rhs"))
            if not rhs_match:
                return match.group(0)
            return "$" + match.group("lhs") + " = " + math_part(rhs_match) + "$"
        segment = equation.sub(format_equation, segment)
        return scientific.sub(lambda match: "$" + math_part(match) + "$", segment)
    protected = re.compile(r"(\x60[^\x60\n]*\x60|\$\$[^$]*\$\$|(?<!\$)\$(?!\$)[^$\n]*\$|\\\([^\n]*?\\\))")
    parts = protected.split(line)
    for index in range(0, len(parts), 2):
        parts[index] = normalize_plain(parts[index])
    return "".join(parts)


def normalize_math_markdown(markdown: str) -> str:
    """Normalize canonical and legacy math delimiters while leaving code fences intact."""
    result: list[str] = []
    lines = markdown.splitlines(keepends=True)
    in_fence = False
    in_display_math = False
    fence_marker = ""
    for line in lines:
        fence = re.match(r"^\s*(```+|~~~+)", line)
        if fence:
            marker = fence.group(1)
            if not in_fence:
                in_fence, fence_marker = True, marker[:3]
            elif marker.startswith(fence_marker):
                in_fence, fence_marker = False, ""
            result.append(line)
            continue
        if in_fence:
            result.append(line)
            continue

        # Process display and inline bracket/parenthesis delimiters, including old double-escaped ones.
        pattern = re.compile(r"(?<!\\)(\\{1,})(\[|\()([\s\S]*?)(\\{1,})(\]|\))")
        def fix(match: re.Match) -> str:
            opening, op, body, closing, cl = match.groups()
            if (op, cl) not in {("[", "]"), ("(", ")")}:
                return match.group(0)
            # Do not mistake TeX row-spacing syntax such as \\[8pt] for a math delimiter.
            if op == "[" and re.match(r"\[[0-9.]+(?:pt|em|px|ex|mm|cm)\]", body):
                return match.group(0)
            return "\\" + op + normalize_latex_expression(body) + "\\" + cl
        line = pattern.sub(fix, line)

        # Also normalize $$...$$ and $...$ math expressions.
        parts = re.split(r"(\$\$[\s\S]*?\$\$|(?<!\$)\$(?!\$)[^$\n]+\$)", line)
        for idx, part in enumerate(parts):
            if part.startswith("$$") and part.endswith("$$"):
                parts[idx] = "$$" + normalize_latex_expression(part[2:-2]) + "$$"
            elif part.startswith("$") and part.endswith("$"):
                parts[idx] = "$" + normalize_latex_expression(part[1:-1]) + "$"
        line = "".join(parts)
        was_inside_display_math = in_display_math
        if line.count("$$") % 2:
            in_display_math = not in_display_math
        if was_inside_display_math or in_display_math:
            result.append(line)
            continue
        line = normalize_plain_scientific_notation(line)
        result.append(line)
    return "".join(result)

def validate_audio(path: Path) -> None:
    """Validate supported local audio signatures before package restoration."""
    data = path.read_bytes()
    ext = path.suffix.lower()
    if not data or len(data) > 12 * 1024 * 1024:
        raise ValueError("Audio files must be non-empty and no larger than 12 MB")
    valid = (
        (ext == ".mp3" and (data.startswith(b"ID3") or (len(data) > 1 and data[0] == 0xFF and (data[1] & 0xE0) == 0xE0)))
        or (ext == ".wav" and len(data) >= 12 and data.startswith(b"RIFF") and data[8:12] == b"WAVE")
        or (ext == ".ogg" and data.startswith(b"OggS"))
        or (ext == ".m4a" and len(data) >= 12 and data[4:8] == b"ftyp")
    )
    if not valid:
        raise ValueError("Only valid MP3, WAV, OGG and M4A audio files are supported")


def validate_video(path: Path) -> None:
    data = path.read_bytes()
    if not data or len(data) > 50 * 1024 * 1024:
        raise ValueError("Video files must be non-empty and no larger than 50 MB")
    ext = path.suffix.lower()
    if ext == ".mp4" and len(data) >= 12 and data[4:8] == b"ftyp":
        return
    if ext == ".webm" and data.startswith(b"\x1a\x45\xdf\xa3"):
        return
    raise ValueError("Only valid MP4 and WebM video files are supported")


CONTENT_MODEL_VERSION = 1
ORDERED_MEDIA_RE = re.compile(
    r"!\[(?P<alt>[^\]\n]*)\]\((?P<image>/(?:images/(?:notes|csit|editor-content)|notices)/[^)\s]+)\)"
    r"|@\[(?P<kind>pdf|video|slides|pptx|docx|audio)\]\((?P<media>/(?:documents/editor-content|videos/editor-content|audio/editor-content)/[^)|\s]+)(?:\|(?P<caption>[^)]*))?\)",
    re.IGNORECASE,
)


def ordered_content_blocks(markdown: str) -> list[dict]:
    """Parse legacy Markdown media markers into a versioned, ordered block list.

    Text is retained verbatim around media so older renderer-compatible Markdown
    remains the source of truth and can always be read by pre-V2 consumers.
    """
    blocks: list[dict] = []
    cursor = 0
    for match in ORDERED_MEDIA_RE.finditer(markdown or ""):
        if match.start() > cursor:
            blocks.append({"type": "text", "markdown": markdown[cursor:match.start()]})
        if match.group("image"):
            blocks.append({"type": "image", "src": match.group("image"), "alt": match.group("alt") or ""})
        else:
            kind = (match.group("kind") or "").lower()
            kind = "pptx" if kind == "slides" else kind
            blocks.append({"type": kind, "src": match.group("media"), "caption": (match.group("caption") or "").strip()})
        cursor = match.end()
    if cursor < len(markdown or ""):
        blocks.append({"type": "text", "markdown": markdown[cursor:]})
    return blocks


def with_ordered_content(record: dict, markdown: str) -> dict:
    """Add the V2 ordered block model without removing legacy content fields."""
    if markdown and ORDERED_MEDIA_RE.search(markdown):
        record["contentModelVersion"] = CONTENT_MODEL_VERSION
        record["orderedContent"] = ordered_content_blocks(markdown)
    return record


def markdown_sections(markdown: str, document_title: str = "") -> list[dict]:
    """Build a nested outline from Markdown and bold textbook-style headings."""
    roots: list[dict] = []
    stack: list[tuple[int, dict]] = []
    preamble: list[str] = []
    active_lines: list[str] | None = None
    in_fence = False
    fence_marker = ""
    def target_lines() -> list[str]:
        return active_lines if active_lines is not None else preamble
    emphasis_labels = {
        "answer", "explanation", "difference in magnitude", "amplitude ratio",
        "energy ratio", "given", "to find", "solution", "working",
        "substitution", "calculation", "therefore", "final answer", "note",
    }

    def is_emphasis_label(title: str) -> bool:
        return re.sub(r"\s+", " ", title.strip()).rstrip(":").casefold() in emphasis_labels

    def is_list_item_heading(title: str) -> bool:
        return bool(re.match(r"^(?:\d+[.)]\s+|[A-Z]\.\s+)", title))

    def heading_level(title: str) -> int:
        hierarchical = re.match(r"^(\d+(?:\.\d+)+)\s+", title)
        if hierarchical:
            return min(6, len(hierarchical.group(1).split(".")))
        if re.match(r"^\d+[.)]\s+", title):
            parent_level = next(
                (level for level, node in reversed(stack)
                 if not is_list_item_heading(node.get("heading") or node.get("title", ""))),
                stack[-1][0] if stack else 1,
            )
            return min(6, parent_level + 1)
        if re.match(r"^[A-Z]\.\s+", title):
            parent_level = next(
                (level for level, node in reversed(stack)
                 if re.match(r"^\d+[.)]\s+", node.get("heading") or node.get("title", ""))),
                next(
                    (level for level, node in reversed(stack)
                     if not is_list_item_heading(node.get("heading") or node.get("title", ""))),
                    stack[-1][0] if stack else 2,
                ),
            )
            return min(6, parent_level + 1)
        return min(6, (stack[-1][0] if stack else 2) + 1)

    def clean_heading_title(value: str) -> str:
        title = value.strip()
        wrapped = re.fullmatch(r"(\*{1,3}|_{1,3})([\s\S]+?)\1", title)
        return wrapped.group(2).strip() if wrapped else title
    def clean_node(node: dict) -> dict:
        node["content"] = "\n".join(node.pop("_lines", [])).strip()
        children = [clean_node(child) for child in node.pop("_children", [])]
        if children:
            node["subsections"] = children
        else:
            node.pop("subsections", None)
        return node
    title_key = re.sub(r"\s+", " ", document_title.strip().lstrip("#").strip()).casefold()
    skipped_title = False
    for line in markdown.splitlines():
        fence = re.match(r"^\s*(\x60{3,}|~~~+)", line)
        if fence:
            marker = fence.group(1)
            if not in_fence:
                in_fence, fence_marker = True, marker[:3]
            elif marker.startswith(fence_marker):
                in_fence, fence_marker = False, ""
            target_lines().append(line)
            continue
        stripped = line.strip()
        if not in_fence and not skipped_title and not roots and not preamble and title_key:
            candidate = re.sub(r"^#{1,6}\s+", "", stripped)
            candidate = re.sub(r"^\*\*|\*\*$", "", candidate).strip()
            if re.sub(r"\s+", " ", candidate).casefold() == title_key:
                skipped_title = True
                continue
        markdown_heading = None if in_fence else re.match(r"^(#{1,6})\s+(.+?)\s*$", line)
        bold_heading = None if in_fence else re.match(r"^\*\*(.+?)\*\*\s*$", stripped)
        heading: tuple[int, str] | None = None
        if markdown_heading:
            heading = (len(markdown_heading.group(1)), clean_heading_title(markdown_heading.group(2)))
        elif bold_heading and not is_emphasis_label(bold_heading.group(1)):
            title = bold_heading.group(1).strip()
            heading = (heading_level(title), title)
        elif not in_fence and stripped.casefold() == "introduction" and not roots and not stack:
            heading = (2, stripped)
        if heading:
            level, title = heading
            if level == 1 and not roots and not preamble:
                skipped_title = True
                continue
            node = {"heading": title, "_lines": [], "_children": []}
            while stack and stack[-1][0] >= level:
                stack.pop()
            if not stack:
                roots.append(node)
            else:
                stack[-1][1]["_children"].append({"title": title, "_lines": [], "_children": []})
                node = stack[-1][1]["_children"][-1]
            stack.append((level, node))
            active_lines = node["_lines"]
        else:
            target_lines().append(line)
    if preamble and "\n".join(preamble).strip():
        intro = {"heading": "Introduction", "_lines": preamble, "_children": []}
        roots.insert(0, intro)
    if not roots:
        roots = [{"heading": "Study Notes", "_lines": markdown.splitlines(), "_children": []}]
    return [clean_node(node) for node in roots]


def json_field(record: dict, key: str, default):
    value = record.get("fields", {}).get(key, default)
    return value if value is not None else default


def build_school_record(draft: dict) -> tuple[str, dict]:
    ctx, fields = draft["context"], draft.get("fields", {})
    body, title, summary = normalize_math_markdown(draft["body"].strip()), draft["title"].strip(), draft.get("summary", "").strip()
    body_math_errors = validate_math_markdown(body)
    if body_math_errors:
        raise ValueError(
            "The content contains invalid Markdown/LaTeX. Correct these issues before publishing:\n"
            + "\n".join(body_math_errors[:12])
        )
    kind = draft["contentType"]
    if kind == "school-notes":
        title = (ctx.get("chapterTitle") or title).strip()
    common = {"id": draft["id"], "subjectId": ctx["subjectId"], "chapterId": ctx["chapterId"],
              "grade": str(ctx["grade"]), "status": "published"}
    if ctx.get("stream"): common["stream"] = ctx["stream"]
    sources = fields.get("sourceReferences", [])
    if not isinstance(sources, list): raise ValueError("sourceReferences must be a JSON array")
    if kind == "school-notes":
        # Keep the published heading aligned with the curriculum's canonical chapter/unit title.
        canonical_title = ctx.get("chapterTitle") or title
        desc = summary or fields.get("introduction") or f"Study material for {canonical_title}."
        row = {**common, "title": canonical_title, "summary": desc, "introduction": fields.get("introduction") or desc,
               "lessonText": body, "isPrescribedText": False, "contentSchemaVersion": 2,
               "sections": markdown_sections(body, canonical_title),
               "definitions": fields.get("definitions", []), "formulas": fields.get("formulas", []),
               "stepByStepExamples": fields.get("stepByStepExamples", []),
               "quickRevisionPoints": fields.get("quickRevisionPoints", []),
               "commonMistakesToAvoid": fields.get("commonMistakesToAvoid", []),
               "keyGlossary": fields.get("keyGlossary", []), "sourceReferences": sources,
               "version": int(fields.get("version", 1)), "author": fields.get("author", "NEB Notes Nepal"),
               "lastUpdated": now_iso(), "readTimeMinutes": max(1, round(len(body.split()) / 200))}
        for key in ("unitNumber", "unitTitle", "lessonNumber", "lessonTitle", "section", "categoryTitle", "topicTitle", "subtopicTitle"):
            if ctx.get(key) is not None: row[key] = ctx[key]
        if ctx.get("topicTitle"):
            row["topicIsCurriculumListed"] = bool(ctx.get("topicIsCurriculumListed", False))
        outline = [x for x in (ctx.get("chapterTitle"), ctx.get("topicTitle"), ctx.get("subtopicTitle")) if x]
        if outline: row["outlinePath"] = outline
        return "notes", with_ordered_content(row, body)
    question = normalize_math_markdown(draft.get("question", "").strip())
    question_math_errors = validate_math_markdown(question)
    if question_math_errors:
        raise ValueError(
            "The question contains invalid Markdown/LaTeX. Correct these issues before publishing:\n"
            + "\n".join(question_math_errors[:12])
        )
    if kind in {"school-question", "school-numerical"}:
        qtype = fields.get("type") or ("numerical" if kind == "school-numerical" else "sa")
        steps = fields.get("intermediateSteps")
        if qtype not in {"vsa", "sa", "la", "conceptual", "numerical", "derivation", "definition", "diagram", "vocabulary", "comprehension", "critical_thinking", "grammar", "writing"}:
            raise ValueError(f"Unsupported school question format: {qtype}")
        if not steps: steps = [line.strip() for line in body.splitlines() if line.strip()]
        answer = fields.get("finalAnswer") or body.strip()
        row = {**common, "type": qtype, "questionText": question, "difficulty": fields.get("difficulty", "medium"),
               "intermediateSteps": steps, "finalAnswer": answer, "givenData": fields.get("givenData", []),
               "toCalculateOrProve": fields.get("toCalculateOrProve", ""),
               "relevantFormula": fields.get("relevantFormula", ""), "unit": fields.get("unit", ""),
               "conclusionOrNote": fields.get("conclusionOrNote", ""), "sourceReferences": sources}
        # Preserve the question's actual place inside an exercise/topic hierarchy.
        # Context takes precedence for the currently selected topic; structured
        # fields carry the original exercise and question/sub-question numbering.
        for key in ("exerciseNumber", "exerciseId", "topicId", "questionNumber", "subQuestionNumber",
                    "unitNumber", "unitTitle", "lessonNumber", "lessonTitle", "sectionName",
                    "curriculumRef", "isModelQuestion", "pastExamYear"):
            if fields.get(key) is not None:
                row[key] = fields[key]
        for key in ("topicTitle", "subtopicTitle"):
            if ctx.get(key) is not None:
                row[key] = ctx[key]
            elif fields.get(key) is not None:
                row[key] = fields[key]
        if fields.get("marks") is not None: row["marks"] = int(fields["marks"])
        row["content"] = body
        return "questions", with_ordered_content(row, body or answer)
    if kind == "school-important":
        row = {**common, "category": fields.get("category", "high_priority"),
               "frequencyLabel": fields.get("frequencyLabel", "Editorial priority"),
               "importanceRating": int(fields.get("importanceRating", 3)),
               "defensibleBasis": fields.get("defensibleBasis", summary or "Curriculum-aligned revision item"),
               "questionText": question, "marks": int(fields.get("marks", 5)),
               "solutionSummary": fields.get("solutionSummary") or summary or "See the full answer.",
               "fullVerifiedAnswer": body, "keyPointsNeededForFullMarks": fields.get("keyPointsNeededForFullMarks", []),
               "sourceReferences": sources}
        return "important", with_ordered_content(row, body)
    if kind == "school-assignment":
        sub = fields.get("subQuestions")
        if not sub:
            if not question: raise ValueError("Enter the assignment question or add subQuestions in Advanced fields")
            sub = [{"number": "1.a", "marks": int(fields.get("totalMarks", 5)), "question": question,
                    "fullSolution": body, "workingNotes": fields.get("workingNotes", []),
                    "finalResult": fields.get("finalResult", "")}]
        row = {**common, "assignmentNumber": int(fields.get("assignmentNumber", 1)),
               "title": title, "instructions": summary or "Solve all questions and show your working.",
               "totalMarks": int(fields.get("totalMarks", 5)),
               "suggestedDurationMinutes": int(fields.get("suggestedDurationMinutes", 30)),
               "subQuestions": sub, "sourceReferences": sources, "status": "published", "createdAt": now_iso()}
        if body: row["content"] = body
        return "assignments", with_ordered_content(row, body or "\n\n".join(str(q.get("fullSolution", "")) for q in sub if isinstance(q, dict)))
    if kind == "school-model-paper":
        sections = fields.get("sections")
        if not sections: raise ValueError("A model paper requires a non-empty sections array in Advanced fields")
        row = {"id": draft["id"], "subjectId": ctx["subjectId"], "grade": str(ctx["grade"]), "title": title,
               "examinationType": fields.get("examinationType", "practice_model_set"),
               "academicYear": str(fields.get("academicYear", "2083")),
               "fullMarks": int(fields.get("fullMarks", 75)), "passMarks": int(fields.get("passMarks", 27)),
               "timeAllowedHours": float(fields.get("timeAllowedHours", 3)),
               "specificationGridNotes": fields.get("specificationGridNotes", summary), "sections": sections}
        if ctx.get("stream"): row["stream"] = ctx["stream"]
        if fields.get("officialSourceUrl"): row["officialSourceUrl"] = fields["officialSourceUrl"]
        if body: row["content"] = body
        return "model-papers", with_ordered_content(row, body)
    raise ValueError(f"Unsupported school content type: {kind}")


def build_platform_record(draft: dict) -> tuple[str, dict]:
    f = draft.get("fields", {}); title = draft["title"].strip(); body = draft["body"].strip()
    if draft["contentType"] == "notice":
        f = dict(f)
        if not f.get("publishedAtISO") and isinstance(f.get("publishedAt"), str):
            f["publishedAtISO"] = f["publishedAt"].strip()
        required = ("slug", "category", "publishedAtBS", "publishedAtAD", "publishedAtISO")
        missing = [k for k in required if not f.get(k)]
        if missing: raise ValueError("Notice requires fields: " + ", ".join(missing))
        row = {"id": draft["id"], "slug": slug(f["slug"]), "title": title,
               "summary": draft.get("summary") or body[:400], "details": body,
               "category": f["category"], "publishedAtBS": f["publishedAtBS"],
               "publishedAtAD": f["publishedAtAD"], "publishedAtISO": f["publishedAtISO"],
               "pinned": bool(f.get("pinned", False)), "status": "active"}
        # A self-authored notice may have no external source. Blank optional
        # fields are omitted so downstream renderers do not show empty labels.
        for key in ("source", "sourceUrl"):
            value = f.get(key)
            if isinstance(value, str) and value.strip(): row[key] = value.strip()
        if row.get("sourceUrl"):
            parsed_source_url = urlparse(row["sourceUrl"])
            if parsed_source_url.scheme not in {"https", "http"} or not parsed_source_url.netloc:
                raise ValueError("Notice sourceUrl must be an HTTP(S) URL")
        audience = f.get("audience", "everyone")
        if audience not in {"everyone", "students", "teachers", "parents", "school-staff"}:
            raise ValueError("Notice audience must be Everyone, Students, Teachers, Parents or School staff")
        row["audience"] = audience
        for key in ("nepaliTitle", "image", "sourceUrl", "attachmentUrl", "updatedAtBS", "updatedAtAD", "badgeLabel"):
            if f.get(key): row[key] = f[key]
        return "notice", with_ordered_content(row, body)
    if draft["contentType"] == "result":
        required = ("examination", "grade", "academicYearBS", "academicYearAD", "publicationStatus", "publishedDateBS", "publishedDateAD", "officialPortals", "instructions", "gradingSystemSummary")
        missing = [k for k in required if f.get(k) in (None, "", [])]
        if missing: raise ValueError("Result requires fields: " + ", ".join(missing))
        result_summary = draft.get("summary") or body[:400] or str(f.get("gradingSystemSummary", "")).strip()[:400]
        row = {"id": draft["id"], "title": title, "summary": result_summary,
               "examination": f["examination"], "grade": str(f["grade"]),
               "academicYearBS": str(f["academicYearBS"]), "academicYearAD": str(f["academicYearAD"]),
               "publicationStatus": f["publicationStatus"], "publishedDateBS": f["publishedDateBS"],
               "publishedDateAD": f["publishedDateAD"], "officialPortals": f["officialPortals"],
               "smsInstructions": f.get("smsInstructions", []), "instructions": f["instructions"],
               "gradingSystemSummary": f["gradingSystemSummary"]}
        if body:
            row["details"] = body
            with_ordered_content(row, body)
        for key in ("ivrNumber", "recheckingInfo"):
            if f.get(key): row[key] = f[key]
        return "result", row
    if draft["contentType"] == "calendar-event":
        required = ("category", "applicableGrade", "scope", "dateBS", "dateAD", "isoDate", "monthBS", "yearBS", "status")
        missing = [k for k in required if f.get(k) in (None, "")]
        if missing: raise ValueError("Calendar event requires fields: " + ", ".join(missing))
        row = {"id": draft["id"], "title": title, "category": f["category"],
               "applicableGrade": f["applicableGrade"], "scope": f["scope"],
               "dateBS": f["dateBS"], "dateAD": f["dateAD"], "isoDate": f["isoDate"],
               "monthBS": int(f["monthBS"]), "yearBS": int(f["yearBS"]), "status": f["status"],
               "description": body or draft.get("summary", "")}
        for key in ("nepaliTitle", "holidayType", "sourceUrl", "startIsoDate", "endIsoDate", "dayBS", "verificationStatus", "officialSource", "lastVerifiedDate", "startTime", "endTime", "location", "attachments"):
            if f.get(key) is not None: row[key] = f[key]
        if not f.get("officialSource"):
            row["verificationStatus"] = "unverified"
        return "calendar", with_ordered_content(row, row["description"])
    raise ValueError("Unsupported platform content type")


def build_bachelor_record(draft: dict, courses: list[dict]) -> dict:
    ctx, f = draft["context"], draft.get("fields", {})
    course = next((c for c in courses if c.get("id") == ctx.get("courseId")), None)
    unit = next((u for u in (course or {}).get("units", []) if u.get("unitNumber") == ctx.get("unitNumber")), None)
    if not course or not unit or unit.get("id") != ctx.get("unitId"):
        raise ValueError("CSIT course/unit is not in the latest verified course registry")
    resource_type = f.get("resourceType", "notes")
    if resource_type not in {"notes", "textbook_questions", "solved_questions", "practical_lab", "assignments", "mcqs", "important_questions", "past_questions", "resources"}:
        raise ValueError("Invalid BachelorCourseResource.resourceType")
    row = {"id": draft["id"], "programmeId": course["programmeId"],
           "curriculumProfileId": course["curriculumProfileId"], "semesterNumber": int(course["semesterNumber"]),
           "courseId": course["id"], "unitId": unit["id"], "unitNumber": int(unit["unitNumber"]),
           "resourceType": resource_type, "title": draft["title"].strip(),
           "summary": draft.get("summary", ""), "content": draft["body"].strip(),
           "questions": f.get("questions", []), "attachments": f.get("attachments", []),
           "status": "published", "author": f.get("author", "NEB Notes Nepal"), "updatedAt": now_iso()}
    if not row["summary"]: row.pop("summary")
    if not row["questions"]: row.pop("questions")
    if not row["attachments"]: row.pop("attachments")
    return with_ordered_content(row, row["content"])


def _require_text(value, label: str) -> str:
    if not isinstance(value, str) or not value.strip():
        raise ValueError(f"{label} must be a non-empty string")
    return value.strip()


def decode_structured_fields(source: str, *, preserve_invalid: bool = False) -> tuple[dict, str | None]:
    """Parse JSON editor fields, optionally preserving an in-progress invalid edit.

    Draft saving must not lose a user's text merely because their JSON editor is
    temporarily between braces or quotes. Publishing/preview still use strict
    parsing and report the exact JSON line and message.
    """
    try:
        value = json.loads(source or "{}")
    except json.JSONDecodeError as exc:
        if preserve_invalid:
            return {}, source
        raise ValueError(f"Structured fields JSON error at line {exc.lineno}: {exc.msg}") from exc
    if not isinstance(value, dict):
        if preserve_invalid:
            return {}, source
        raise ValueError("Structured fields must be a JSON object")
    return value, None


def has_recoverable_draft_content(data: dict) -> bool:
    """Return whether a local draft/recovery snapshot contains user-authored data."""
    return bool(data.get("title") or data.get("summary") or data.get("question") or data.get("body")
                or data.get("fields") or data.get("fieldsText"))


def supports_inline_media(kind: str, fields: dict | None = None) -> bool:
    """All production record types retain an optional ordered body slot."""
    return kind in {
        "school-notes", "school-question", "school-numerical", "school-important",
        "school-assignment", "school-model-paper", "bachelor-resource", "notice",
        "result", "calendar-event",
    }


def content_type_ui_flags(kind: str, fields: dict | None = None) -> dict[str, bool]:
    """Describe which controls apply; platform announcements are not curriculum items."""
    return {
        "show_prompt": kind in {"school-question", "school-numerical", "school-important", "school-assignment"},
        "show_date": kind in {"notice", "result", "calendar-event"},
        "show_curriculum_location": kind.startswith("school-") or kind == "bachelor-resource",
        "show_media": supports_inline_media(kind, fields),
    }


def _validate_source_references(values):
    if not isinstance(values, list): raise ValueError("sourceReferences must be an array")
    for index, item in enumerate(values):
        if not isinstance(item, dict): raise ValueError(f"sourceReferences[{index}] must be an object")
        for key in ("name", "url", "retrievedAt", "license"):
            _require_text(item.get(key), f"sourceReferences[{index}].{key}")
        if item["license"] not in {"public_curriculum", "open_educational", "permission_granted", "citation_only"}:
            raise ValueError(f"sourceReferences[{index}].license is not a supported SourceReference license")
        parsed=urlparse(item["url"])
        if parsed.scheme not in {"https", "http"} or not parsed.hostname:
            raise ValueError(f"sourceReferences[{index}].url must be an HTTP(S) URL")


def validate_draft(draft: dict, courses: list[dict] | None = None, school_catalog: dict | None = None) -> tuple[str, dict]:
    if draft.get("contentType") not in SUPPORTED: raise ValueError("This content type is not production-publishable")
    _require_text(draft.get("title"), "Title")
    if not isinstance(draft.get("fields", {}), dict): raise ValueError("Structured fields must be a JSON object")
    kind=draft["contentType"]
    fields=draft.get("fields", {})
    body_value=draft.get("body", "")
    if not isinstance(body_value, str): raise ValueError("Content must be text")
    body=body_value.strip()

    # Required fields are specific to the selected record type. A chapter note
    # is not a question/answer item; a model paper may consist entirely of the
    # structured section/question fields; an assignment may use subQuestions.
    if kind == "school-notes":
        _require_text(body, "Chapter notes content")
    elif kind in {"school-question", "school-numerical"}:
        _require_text(draft.get("question"), "Question statement")
        _require_text(body, "Answer / worked solution")
    elif kind == "school-important":
        _require_text(draft.get("question"), "Important question statement")
        _require_text(body, "Verified answer / solution")
    elif kind == "school-assignment":
        structured_subquestions=fields.get("subQuestions")
        if not isinstance(structured_subquestions, list) or not structured_subquestions:
            _require_text(draft.get("question"), "Assignment question")
            _require_text(body, "Assignment solution")
    elif kind in {"notice"}:
        _require_text(body, "Notice details")
    elif kind == "calendar-event":
        _require_text(body or draft.get("summary", ""), "Event description or summary")

    if kind.startswith("school-"):
        # Chapter Notes is a free-form Markdown + LaTeX document.
        # Do not reject its content based on question count or wording: authors
        # may keep theory, solved Q&A, derivations and numericals together.
        # Separate School question records are an optional publication choice.
        ctx=draft.get("context", {})
        if not isinstance(ctx, dict) or not ctx.get("subjectId") or not ctx.get("chapterId") or str(ctx.get("grade")) not in {str(n) for n in range(6,13)}:
            raise ValueError("Select a valid published school grade, subject and chapter")
        if school_catalog is not None:
            subjects = school_catalog.get("subjects", [])
            chapters = school_catalog.get("chapters", [])
            selected_subject = next((x for x in subjects if x.get("id") == ctx.get("subjectId") and str(x.get("grade")) == str(ctx.get("grade"))), None)
            selected_chapter = next((x for x in chapters if x.get("id") == ctx.get("chapterId") and x.get("subjectId") == ctx.get("subjectId")), None)
            if selected_subject is None or selected_chapter is None:
                raise ValueError("Selected grade/subject/chapter is not present in the latest generated school curriculum catalogue")
        _validate_source_references(fields.get("sourceReferences", []))
        if kind in {"school-question", "school-numerical"}:
            qtype=fields.get("type", "sa")
            valid_types={"vsa","sa","la","conceptual","numerical","derivation","definition","diagram","vocabulary","comprehension","critical_thinking","grammar","writing"}
            if kind == "school-numerical" and qtype not in {"numerical","derivation"}: raise ValueError("Numerical content must use numerical or derivation type")
            if qtype not in valid_types: raise ValueError("Question type is not supported by the website QuestionType union")
            if fields.get("difficulty", "medium") not in {"easy","medium","hard"}: raise ValueError("Difficulty must be easy, medium or hard")
            steps=fields.get("intermediateSteps", [])
            if not isinstance(steps,list) or any(not isinstance(x,str) for x in steps): raise ValueError("intermediateSteps must be an array of strings")
            given=fields.get("givenData", [])
            if not isinstance(given,list) or any(not isinstance(x,str) for x in given): raise ValueError("givenData must be an array of strings")
            if fields.get("marks") is not None and int(fields["marks"]) <= 0: raise ValueError("Question marks must be positive")
        elif kind == "school-important":
            if fields.get("category") not in {"high_priority","conceptual","exam_style","past_paper_trend"}: raise ValueError("Invalid ImportantQuestion.category")
            rating=int(fields.get("importanceRating",3))
            if rating not in range(1,6): raise ValueError("Importance rating must be 1–5")
            if not isinstance(fields.get("keyPointsNeededForFullMarks",[]),list) or any(not isinstance(x,str) or not x.strip() for x in fields.get("keyPointsNeededForFullMarks",[])): raise ValueError("keyPointsNeededForFullMarks must be an array of non-empty strings")
            if int(fields.get("marks", 5)) <= 0: raise ValueError("Important question marks must be positive")
            _require_text(fields.get("frequencyLabel", "Editorial priority"), "frequencyLabel")
            _require_text(fields.get("defensibleBasis", draft.get("summary") or "Curriculum aligned"), "defensibleBasis")
        elif kind == "school-assignment":
            subs=fields.get("subQuestions")
            if not isinstance(subs,list) or not subs:
                if not draft.get("question","").strip(): raise ValueError("Add at least one assignment sub-question")
            else:
                for index, sub in enumerate(subs):
                    if not isinstance(sub,dict): raise ValueError(f"subQuestions[{index}] must be an object")
                    _require_text(sub.get("number"), f"subQuestions[{index}].number")
                    _require_text(sub.get("question"), f"subQuestions[{index}].question")
                    _require_text(sub.get("fullSolution"), f"subQuestions[{index}].fullSolution")
                    if int(sub.get("marks",0)) <= 0: raise ValueError(f"subQuestions[{index}].marks must be positive")
        elif kind == "school-model-paper":
            if fields.get("examinationType", "practice_model_set") not in {"neb_official_sample","neb_past_paper","practice_model_set"}:
                raise ValueError("Invalid ModelPaper.examinationType")
            sections=fields.get("sections")
            if not isinstance(sections,list) or not sections: raise ValueError("A model paper needs at least one section")
            qcount=0
            for index, section in enumerate(sections):
                if not isinstance(section,dict): raise ValueError(f"sections[{index}] must be an object")
                _require_text(section.get("sectionName"), f"sections[{index}].sectionName")
                questions=section.get("questions")
                if not isinstance(questions,list): raise ValueError(f"sections[{index}].questions must be an array")
                for q in questions:
                    if not isinstance(q,dict): raise ValueError("Model paper question must be an object")
                    _require_text(q.get("question"), "Model paper question")
                    if int(q.get("qNumber",0)) <= 0: raise ValueError("Model paper qNumber must be a positive integer")
                    if int(q.get("marks",0)) <= 0: raise ValueError("Model question marks must be positive")
                    qcount+=1
            if qcount==0: raise ValueError("A model paper cannot be published with zero questions")
            if int(fields.get("fullMarks",0)) <= 0 or int(fields.get("passMarks",0)) < 0: raise ValueError("Model paper marks are invalid")
            if float(fields.get("timeAllowedHours", 0)) <= 0: raise ValueError("Model paper timeAllowedHours must be positive")
            if int(fields.get("passMarks",0)) > int(fields.get("fullMarks",0)): raise ValueError("Model paper passMarks cannot exceed fullMarks")
        return build_school_record(draft)

    if kind == "bachelor-resource":
        if courses is None: courses=load_courses()
        ctx=draft.get("context",{})
        if not isinstance(ctx,dict) or ctx.get("programme")!="csit": raise ValueError("Choose a verified TU B.Sc. CSIT semester, course and unit")
        row=build_bachelor_record(draft,courses)
        course = next((c for c in courses if c.get("id") == ctx.get("courseId")), None)
        unit = next((u for u in (course or {}).get("units", []) if u.get("unitNumber") == ctx.get("unitNumber")), None)
        remaining_questions, published_mcqs = split_csit_mcq_questions(
            draft_id=draft["id"],
            course=course or {},
            unit=unit or {},
            questions=row.get("questions", []),
        )
        row["questions"] = remaining_questions
        if published_mcqs:
            row["_publishedMcqs"] = published_mcqs
        if row.get("attachments") is not None:
            if not isinstance(row["attachments"],list): raise ValueError("Bachelor attachments must be an array")
            for index, attachment in enumerate(row["attachments"]):
                if not isinstance(attachment,dict): raise ValueError(f"attachments[{index}] must be an object")
                _require_text(attachment.get("label"), f"attachments[{index}].label")
                _require_text(attachment.get("url"), f"attachments[{index}].url")
        if row.get("questions") is not None:
            if not isinstance(row["questions"],list): raise ValueError("Bachelor questions must be an array")
            for index, question in enumerate(row["questions"]):
                if not isinstance(question,dict): raise ValueError(f"questions[{index}] must be an object")
                _require_text(question.get("question"), f"questions[{index}].question")
                if question.get("marks") is not None and int(question["marks"]) <= 0: raise ValueError(f"questions[{index}].marks must be positive")
        if not row.get("content", "").strip() and not row.get("questions") and not row.get("attachments") and not published_mcqs:
            raise ValueError("Add course resource content, at least one structured question, an MCQ, or an attachment")
        return "bachelor", row

    row_type, row=build_platform_record(draft)
    f=draft.get("fields",{})
    if row_type=="notice":
        categories={"Platform Announcements","NEB Notices","SEE Notices","Examination Updates","Scholarship Notices","Important Educational Announcements","General Student Notices"}
        if row["category"] not in categories: raise ValueError("Notice category is not supported by NoticeCategory")
        if not re.fullmatch(r"[A-Za-z0-9-]+",row["slug"]): raise ValueError("Notice slug may contain only letters, digits and hyphens")
        try: datetime.fromisoformat(row["publishedAtISO"].replace("Z","+00:00"))
        except ValueError: raise ValueError("Notice publishedAtISO must be a valid ISO date/time")
    elif row_type=="result":
        if row["examination"] not in {"SEE Grade 10","NEB Grade 11","NEB Grade 12","Grade Increment / Supplementary","Retotaling & Rechecking"}: raise ValueError("Invalid ResultItem.examination")
        if row["grade"] not in {"10","11","12"}: raise ValueError("Result grade must be 10, 11 or 12")
        if row["publicationStatus"] not in {"Published","Awaited","Scheduled Window","Notice Issued"}: raise ValueError("Invalid ResultItem.publicationStatus")
        for portal in row["officialPortals"]:
            if not isinstance(portal,dict): raise ValueError("officialPortals entries must be objects")
            for key in ("name","url","description"):_require_text(portal.get(key),f"officialPortals.{key}")
            if urlparse(portal["url"]).scheme != "https": raise ValueError("Official portal links must use HTTPS")
        if any(not isinstance(x,str) or not x.strip() for x in row["instructions"]): raise ValueError("Result instructions must be non-empty strings")
    elif row_type=="calendar":
        if row["category"] not in {"Board Examinations","Public Holidays","Academic Deadlines","Results","School Events"}: raise ValueError("Invalid CalendarCategory")
        if row["applicableGrade"] not in {"All","Grade 10 / SEE","Grade 11","Grade 12","Grades 6–10"}: raise ValueError("Invalid applicableGrade")
        if row["scope"] not in {"Nationwide","Provincial / Community","Kathmandu Valley Only","Religious Community Specific"}: raise ValueError("Invalid HolidayScope")
        if row["status"] not in {"Confirmed","Scheduled Window","Tentative","Completed","Updated","Postponed"}: raise ValueError("Invalid EventStatus")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}",row["isoDate"]): raise ValueError("CalendarEvent.isoDate must be YYYY-MM-DD")
        datetime.strptime(row["isoDate"],"%Y-%m-%d")
        source_url=row.get("sourceUrl")
        if source_url:
            parsed=urlparse(source_url)
            if parsed.scheme not in {"http","https"} or not parsed.hostname or parsed.username or parsed.password:
                raise ValueError("Calendar source URL must be a safe HTTP(S) URL")
        if row.get("startIsoDate") or row.get("endIsoDate"):
            start=row.get("startIsoDate") or row["isoDate"]
            end=row.get("endIsoDate") or start
            try:
                start_date=datetime.strptime(start,"%Y-%m-%d").date()
                end_date=datetime.strptime(end,"%Y-%m-%d").date()
            except (TypeError,ValueError) as exc:
                raise ValueError("Calendar start and end dates must use YYYY-MM-DD") from exc
            if end_date < start_date: raise ValueError("Calendar end date cannot be earlier than the start date")
        if not 1 <= row["monthBS"] <= 12 or row["yearBS"] < 1901: raise ValueError("Calendar BS year/month is out of range")
    return row_type,row


def registry_source(records: list[Path], target: Path, type_import: str, export_name: str) -> str:
    lines = ["// Generated by NEB Notes Nepal Content Studio. Do not edit by hand.", f"import type {{ {type_import.split(':')[0]} }} from '{type_import.split(':')[1]}';"]
    for i, path in enumerate(sorted(records)):
        rel = Path(os.path.relpath(path, target.parent)).as_posix()
        lines.append(f"import item{i} from './{rel}';")
    lines += ["", f"export const {export_name}: {type_import.split(':')[0]}[] = ["]
    lines += [f"  item{i} as {type_import.split(':')[0]}," for i in range(len(records))]
    lines += ["]", ""]
    return "\n".join(lines)


def write_registry(repo: Path, source_dir: str, target_file: str, model: str, model_path: str, export_name: str, suffix: str = "*.json") -> None:
    base = repo / source_dir
    files = sorted(base.rglob(suffix)) if base.exists() else []
    target = repo / target_file
    lines = ["// Generated by NEB Notes Nepal Content Studio. Do not edit by hand.",
             f"import type {{ {model} }} from '{model_path}';"]
    for i, path in enumerate(files):
        rel = Path(os.path.relpath(path, target.parent)).as_posix()
        lines.append(f"import item{i} from './{rel}';")
    lines += ["", f"export const {export_name}: {model}[] = ["]
    lines += [f"  item{i} as {model}," for i in range(len(files))]
    lines += ["]", ""]
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text("\n".join(lines), encoding="utf-8")


def replace_once(path: Path, old: str, new: str) -> None:
    """Insert a managed registry fragment exactly once, even on repeated publishes.

    Older versions checked whether the *old* anchor existed before inserting the
    new fragment. Because that anchor naturally remains in the resulting source,
    every later publish inserted the same import/spread again. Remove only the
    exact lines introduced by this fragment, then rebuild the fragment at its
    stable anchor. This also repairs duplicate lines already written by older
    Studio versions without touching surrounding hand-authored content.
    """
    source = path.read_text(encoding="utf-8")
    old_lines = set(old.splitlines())
    managed_lines = list(dict.fromkeys(
        line for line in new.splitlines()
        if line.strip() and line not in old_lines
    ))

    # Remove only this integration's exact managed lines. They are reinserted
    # below in canonical order, once each. All unrelated content is preserved.
    source_lines = source.splitlines()
    cleaned_lines = [line for line in source_lines if line not in managed_lines]
    cleaned_source = "\n".join(cleaned_lines)
    if source.endswith(("\n", "\r")):
        cleaned_source += "\n"

    if old not in cleaned_source:
        raise RuntimeError(f"Registry integration anchor changed; refusing unsafe edit: {path}")

    path.write_text(cleaned_source.replace(old, new, 1), encoding="utf-8")


def integrate_notes_registry(repo: Path, school_root: str) -> None:
    """Refresh the notes registry without duplicating or replacing an existing source.

    Current master already imports the generated Content Studio notes registry
    from editorGeneratedStudioSchoolNotes.ts. In that layout, regenerate that
    same export from the complete *.note.json source directory and do not add a
    second import/spread. Older checkouts imported the legacy
    editorGeneratedSchoolNotes.ts registry; those use a separate output module
    so the legacy generated registry is never overwritten.
    """
    notes_path = repo / "shared/data/notes.ts"
    source = notes_path.read_text(encoding="utf-8")
    supported = (
        ("EDITOR_STUDIO_SCHOOL_NOTES", "./editorGeneratedStudioSchoolNotes", "current"),
        ("EDITOR_STUDIO_SCHOOL_NOTES", "./editorGeneratedSchoolNotes", "legacy"),
        ("EDITOR_SCHOOL_NOTES", "./editorGeneratedSchoolNotes", "legacy"),
    )
    matches = []
    for alias, module, layout in supported:
        import_line = f"import {{ {alias} }} from '{module}';"
        spread_line = f"  ...{alias},"
        if source.count(import_line) == 1 and source.count(spread_line) == 1:
            matches.append((alias, module, layout, import_line, spread_line))

    if len(matches) != 1:
        raise RuntimeError(
            "Could not identify exactly one supported existing school-notes "
            f"registry import/spread in {notes_path}; refusing an unsafe edit."
        )

    existing_alias, existing_module, layout, import_line, spread_line = matches[0]
    if layout == "current":
        # This is the registry already consumed by CHAPTER_NOTES. Verify that
        # the target is a generated registry before refreshing it in place.
        current_target = repo / "shared/data/editorGeneratedStudioSchoolNotes.ts"
        if current_target.exists():
            existing = current_target.read_text(encoding="utf-8")
            expected_export = f"export const {existing_alias}: ChapterNote[] = ["
            if "Generated by NEB Notes Nepal Content Studio." not in existing or expected_export not in existing:
                raise RuntimeError(
                    f"Refusing to overwrite an unrecognised notes registry file: {current_target}"
                )
        # Keep the established export name and refresh every source note file.
        write_registry(
            repo,
            f"{school_root}/notes",
            "shared/data/editorGeneratedStudioSchoolNotes.ts",
            "ChapterNote",
            "../types",
            existing_alias,
            "*.note.json",
        )
        return

    # Legacy checkouts still need a second registry, but it must not reuse or
    # overwrite the legacy module or the current Studio registry filename.
    studio_alias = "EDITOR_CONTENT_STUDIO_SCHOOL_NOTES"
    studio_module = "editorGeneratedContentStudioSchoolNotes"
    target = repo / "shared/data" / f"{studio_module}.ts"
    if target.exists():
        existing = target.read_text(encoding="utf-8")
        expected_export = f"export const {studio_alias}: ChapterNote[] = ["
        if "Generated by NEB Notes Nepal Content Studio." not in existing or expected_export not in existing:
            raise RuntimeError(
                f"Refusing to overwrite an unrecognised notes registry file: {target}"
            )

    write_registry(
        repo,
        f"{school_root}/notes",
        f"shared/data/{studio_module}.ts",
        "ChapterNote",
        "../types",
        studio_alias,
        "*.note.json",
    )
    replace_once(
        notes_path,
        import_line,
        import_line + "\n" + f"import {{ {studio_alias} }} from './{studio_module}';",
    )
    replace_once(
        notes_path,
        spread_line,
        spread_line + "\n" + f"  ...{studio_alias},",
    )


def integrate_registries(repo: Path) -> list[str]:
    """Generate isolated Studio registries; never rewrite legacy editor indexes."""
    # Separate directories/modules ensure old editor-generated content remains intact.
    school_root = "shared/data/editor-content/universal-studio/school"
    integrate_notes_registry(repo, school_root)
    write_registry(repo, f"{school_root}/questions", "shared/data/editorGeneratedStudioSchoolQuestions.ts", "SolvedQuestion", "../types", "EDITOR_STUDIO_SCHOOL_QUESTIONS")
    write_registry(repo, f"{school_root}/assignments", "shared/data/editorGeneratedStudioSchoolAssignments.ts", "AssignmentItem", "../types", "EDITOR_STUDIO_SCHOOL_ASSIGNMENTS")
    write_registry(repo, f"{school_root}/important", "shared/data/editorGeneratedStudioSchoolImportantQuestions.ts", "ImportantQuestion", "../types", "EDITOR_STUDIO_SCHOOL_IMPORTANT_QUESTIONS")
    write_registry(repo, f"{school_root}/model-papers", "shared/data/editorGeneratedStudioSchoolModelPapers.ts", "ModelPaper", "../types", "EDITOR_STUDIO_SCHOOL_MODEL_PAPERS")

    replace_once(repo / "shared/data/questions.ts",
                 "import { EDITOR_SCHOOL_QUESTIONS } from './editorGeneratedSchoolQuestions';",
                 "import { EDITOR_SCHOOL_QUESTIONS } from './editorGeneratedSchoolQuestions';\nimport { EDITOR_STUDIO_SCHOOL_QUESTIONS } from './editorGeneratedStudioSchoolQuestions';")
    # Master imported this legacy array but forgot to include it in SOLVED_QUESTIONS.
    replace_once(repo / "shared/data/questions.ts", "  ...CORE_SOLVED_QUESTIONS,",
                 "  ...CORE_SOLVED_QUESTIONS,\n  ...EDITOR_SCHOOL_QUESTIONS,\n  ...EDITOR_STUDIO_SCHOOL_QUESTIONS,")

    replace_once(repo / "shared/data/assignments.ts", "import { BASIC_SECONDARY_ASSIGNMENTS } from './basicSecondaryAssignments';",
                 "import { BASIC_SECONDARY_ASSIGNMENTS } from './basicSecondaryAssignments';\nimport { EDITOR_STUDIO_SCHOOL_ASSIGNMENTS } from './editorGeneratedStudioSchoolAssignments';")
    replace_once(repo / "shared/data/assignments.ts", "  ...BASIC_SECONDARY_ASSIGNMENTS,",
                 "  ...BASIC_SECONDARY_ASSIGNMENTS,\n  ...EDITOR_STUDIO_SCHOOL_ASSIGNMENTS,")

    replace_once(repo / "shared/data/importantQuestions.ts",
                 "import { GRADE12_NEPALI_IMPORTANT_QUESTIONS } from './grade12NepaliImportantQuestions';",
                 "import { GRADE12_NEPALI_IMPORTANT_QUESTIONS } from './grade12NepaliImportantQuestions';\nimport { EDITOR_STUDIO_SCHOOL_IMPORTANT_QUESTIONS } from './editorGeneratedStudioSchoolImportantQuestions';")
    replace_once(repo / "shared/data/importantQuestions.ts", "  ...GRADE12_NEPALI_IMPORTANT_QUESTIONS,",
                 "  ...GRADE12_NEPALI_IMPORTANT_QUESTIONS,\n  ...EDITOR_STUDIO_SCHOOL_IMPORTANT_QUESTIONS,")

    replace_once(repo / "shared/data/modelPapers.ts", "import { BASIC_SECONDARY_MODEL_PAPERS } from './basicSecondaryModelPapers';",
                 "import { BASIC_SECONDARY_MODEL_PAPERS } from './basicSecondaryModelPapers';\nimport { EDITOR_STUDIO_SCHOOL_MODEL_PAPERS } from './editorGeneratedStudioSchoolModelPapers';")
    replace_once(repo / "shared/data/modelPapers.ts", "  ...BASIC_SECONDARY_MODEL_PAPERS,",
                 "  ...BASIC_SECONDARY_MODEL_PAPERS,\n  ...EDITOR_STUDIO_SCHOOL_MODEL_PAPERS,")

    platform_root = "shared/data/editor-content/universal-studio/platform"
    write_registry(repo, f"{platform_root}/notices", "shared/data/editorGeneratedStudioPlatformNotices.ts", "NoticeItem", "./notices", "EDITOR_STUDIO_PLATFORM_NOTICES")
    write_registry(repo, f"{platform_root}/results", "shared/data/editorGeneratedStudioPlatformResults.ts", "ResultItem", "./results", "EDITOR_STUDIO_PLATFORM_RESULTS")
    write_registry(repo, f"{platform_root}/calendar", "shared/data/editorGeneratedStudioPlatformCalendar.ts", "CalendarEvent", "./academicCalendar", "EDITOR_STUDIO_PLATFORM_CALENDAR")
    replace_once(repo / "shared/data/notices.ts", "export const NOTICES: NoticeItem[] = [",
                 "import { EDITOR_STUDIO_PLATFORM_NOTICES } from './editorGeneratedStudioPlatformNotices';\n\nexport const NOTICES: NoticeItem[] = [\n  ...EDITOR_STUDIO_PLATFORM_NOTICES,")
    replace_once(repo / "shared/data/results.ts", "export const OFFICIAL_RESULTS: ResultItem[] = [",
                 "import { EDITOR_STUDIO_PLATFORM_RESULTS } from './editorGeneratedStudioPlatformResults';\n\nexport const OFFICIAL_RESULTS: ResultItem[] = [\n  ...EDITOR_STUDIO_PLATFORM_RESULTS,")
    replace_once(repo / "shared/data/academicCalendar.ts", "export const ACADEMIC_CALENDAR_EVENTS: CalendarEvent[] = [",
                 "import { EDITOR_STUDIO_PLATFORM_CALENDAR } from './editorGeneratedStudioPlatformCalendar';\n\nexport const ACADEMIC_CALENDAR_EVENTS: CalendarEvent[] = [\n  ...EDITOR_STUDIO_PLATFORM_CALENDAR,")

    # Keep existing Bachelor's JSON content and registry coverage. Unit 1 goes public;
    # Unit 2+ is emitted only into the server-only protected registry.
    broot = repo / "shared/data/bachelors/editor-content"
    courses = load_courses(repo)
    cmap = {c["id"]: c for c in courses}
    public: list[Path] = []
    protected: list[Path] = []
    for path in sorted(broot.rglob("*.json")) if broot.exists() else []:
        data = json.loads(path.read_text(encoding="utf-8"))
        if data.get("status") not in {"published", "verified"}:
            raise RuntimeError(f"Unpublished content leaked into bachelor's published directory: {path}")
        course = cmap.get(data.get("courseId"))
        unit_number = int(data.get("unitNumber", 0))
        unit = next((u for u in (course or {}).get("units", []) if int(u.get("unitNumber", -1)) == unit_number), None)
        if not unit or unit.get("id") != data.get("unitId"):
            raise RuntimeError(f"CSIT course/unit mismatch: {path}")
        (public if unit_number == 1 else protected).append(path)

    for filename, files, export in (
        ("editorGeneratedPublic.ts", public, "EDITOR_PUBLIC_BACHELOR_RESOURCES"),
        ("editorGeneratedProtected.ts", protected, "EDITOR_PROTECTED_BACHELOR_RESOURCES"),
    ):
        target = repo / "shared/data/bachelors" / filename
        lines = ["// Generated by NEB Notes Nepal Content Studio. Do not edit by hand.",
                 "import type { BachelorCourseResource } from '../../types/bachelors';"]
        for index, path in enumerate(files):
            rel = Path(os.path.relpath(path, target.parent)).as_posix()
            lines.append(f"import resource{index} from './{rel}';")
        lines += ["", f"export const {export}: BachelorCourseResource[] = [",
                  *[f"  resource{index} as BachelorCourseResource," for index in range(len(files))], "];", ""]
        target.write_text("\n".join(lines), encoding="utf-8")

    return ["shared/data/notes.ts", "shared/data/questions.ts", "shared/data/assignments.ts",
            "shared/data/importantQuestions.ts", "shared/data/modelPapers.ts", "shared/data/notices.ts",
            "shared/data/results.ts", "shared/data/academicCalendar.ts"]


def target_for(draft: dict) -> Path:
    kind = draft["contentType"]
    ctx = draft.get("context", {})
    rid = draft["id"]
    existing = draft.get("sourcePath")
    if existing:
        candidate = Path(existing)
        path_text = candidate.as_posix()
        school_prefixes = {
            "school-notes": ("shared/data/editor-content/school/", "shared/data/editor-content/universal-studio/school/notes/"),
            "school-question": ("shared/data/editor-content/school/questions/", "shared/data/editor-content/universal-studio/school/questions/"),
            "school-numerical": ("shared/data/editor-content/school/questions/", "shared/data/editor-content/universal-studio/school/questions/"),
            "school-important": ("shared/data/editor-content/school/important/", "shared/data/editor-content/universal-studio/school/important/"),
            "school-assignment": ("shared/data/editor-content/school/assignments/", "shared/data/editor-content/universal-studio/school/assignments/"),
            "school-model-paper": ("shared/data/editor-content/school/model-papers/", "shared/data/editor-content/universal-studio/school/model-papers/"),
        }
        platform_folders = {"notice": "notices", "result": "results", "calendar-event": "calendar"}
        allowed = False
        if kind in school_prefixes:
            allowed = any(path_text.startswith(prefix) for prefix in school_prefixes[kind])
        elif kind == "bachelor-resource":
            allowed = path_text.startswith("shared/data/bachelors/editor-content/")
        elif kind in platform_folders:
            expected = f"shared/data/editor-content/universal-studio/platform/{platform_folders[kind]}/"
            allowed = path_text.startswith(expected)
        if not allowed or candidate.is_absolute() or ".." in candidate.parts or candidate.suffix != ".json":
            raise ValueError("The published source path does not match the selected content type or approved content registry")
        return candidate
    base = Path("shared/data/editor-content/universal-studio")
    if kind == "school-notes": return base / "school/notes" / f"grade-{ctx['grade']}" / slug(ctx["subjectId"]) / (rid + ".note.json")
    if kind in {"school-question", "school-numerical"}: return base / "school/questions" / f"grade-{ctx['grade']}" / slug(ctx["subjectId"]) / (rid + ".json")
    if kind == "school-important": return base / "school/important" / f"grade-{ctx['grade']}" / slug(ctx["subjectId"]) / (rid + ".json")
    if kind == "school-assignment": return base / "school/assignments" / f"grade-{ctx['grade']}" / slug(ctx["subjectId"]) / (rid + ".json")
    if kind == "school-model-paper": return base / "school/model-papers" / f"grade-{ctx['grade']}" / slug(ctx["subjectId"]) / (rid + ".json")
    if kind == "bachelor-resource": return Path("shared/data/bachelors/editor-content/universal-studio") / slug(ctx["courseId"]) / f"unit-{int(ctx['unitNumber'])}" / (rid + ".json")
    platform = {"notice": "notices", "result": "results", "calendar-event": "calendar"}[kind]
    return base / "platform" / platform / (rid + ".json")


MEDIA_REFERENCE_RE = re.compile(
    r"!\[(?P<alt>[^\]]*)\]\((?P<image>/(?:images/(?:notes|csit|editor-content)|documents/editor-content|notices)/[^)\s]+)\)"
    r"|@\[(?P<kind>pdf|video|slides|pptx|docx|audio)\]\((?P<media>/(?:documents/editor-content|videos/editor-content|audio/editor-content)/[^)|\s]+)(?:\|(?P<caption>[^)]*))?\)"
)


def iter_nested_strings(value):
    """Yield every string inside nested draft/record dictionaries and lists."""
    if isinstance(value, str):
        yield value
    elif isinstance(value, dict):
        for child in value.values():
            yield from iter_nested_strings(child)
    elif isinstance(value, (list, tuple)):
        for child in value:
            yield from iter_nested_strings(child)


def map_nested_strings(value, transform):
    """Return a deep nested copy with transform applied to each string leaf."""
    if isinstance(value, str):
        return transform(value)
    if isinstance(value, dict):
        return {key: map_nested_strings(child, transform) for key, child in value.items()}
    if isinstance(value, list):
        return [map_nested_strings(child, transform) for child in value]
    if isinstance(value, tuple):
        return tuple(map_nested_strings(child, transform) for child in value)
    return value


def media_references(value) -> list[tuple[str, str, str, str]]:
    """Extract all local media references from any content field, preserving order."""
    found = []
    seen = set()
    for text_value in iter_nested_strings(value):
        for match in MEDIA_REFERENCE_RE.finditer(text_value):
            if match.group("image"):
                item = ("image", match.group("image"), match.group("alt") or "", "")
            else:
                item = (match.group("kind"), match.group("media"), "", match.group("caption") or "")
            key = (item[0], item[1])
            if key not in seen:
                seen.add(key)
                found.append(item)
    return found


def replace_media_references_with_asset_tokens(value, url_to_asset_id: dict[str, str]):
    """Replace media markup in every record field with a package asset token."""
    def replace(text_value: str) -> str:
        def convert(match):
            url = match.group("image") or match.group("media")
            asset_id = url_to_asset_id.get(url)
            return "{{asset:" + asset_id + "}}" if asset_id else match.group(0)
        return MEDIA_REFERENCE_RE.sub(convert, text_value)
    return map_nested_strings(value, replace)


def has_local_media_references(markdown) -> bool:
    """Return True when a text-only JSON export would omit referenced media bytes."""
    return bool(media_references(markdown))


def referenced_public_assets(draft: dict, record: dict) -> list[str]:
    refs = {url for _kind, url, _alt, _caption in media_references([draft, record])}
    for key in ("attachments",):
        for item in record.get(key, []) if isinstance(record.get(key), list) else []:
            if isinstance(item, dict) and item.get("url"):
                refs.add(item["url"])
    for key in ("attachmentUrl", "image"):
        if record.get(key): refs.add(record[key])
    result = []
    for ref in sorted(refs):
        if not isinstance(ref, str): raise ValueError(f"Invalid public asset reference: {ref!r}")
        if ref.startswith("https://"):
            parsed=urlparse(ref)
            if not parsed.hostname or parsed.username or parsed.password: raise ValueError(f"Invalid external HTTPS media reference: {ref}")
            continue
        if not ref.startswith("/") or "\\" in ref or ".." in Path(ref).parts or "?" in ref or "#" in ref:
            raise ValueError(f"Invalid public asset reference: {ref!r}")
        if not (ref.startswith("/images/notes/") or ref.startswith("/images/csit/") or ref.startswith("/images/editor-content/") or
                ref.startswith("/documents/editor-content/") or ref.startswith("/videos/editor-content/") or ref.startswith("/audio/editor-content/") or ref.startswith("/notices/")):
            raise ValueError(f"Unsupported asset location: {ref}")
        result.append(ref)
    return result


def get_github_token() -> str:
    token = os.environ.get("GITHUB_TOKEN") or os.environ.get("GH_TOKEN")
    if token: return token.strip()
    gh = shutil.which("gh")
    if gh:
        result = subprocess.run([gh, "auth", "token"], text=True, encoding="utf-8", capture_output=True)
        if result.returncode == 0 and result.stdout.strip(): return result.stdout.strip()
    raise RuntimeError("GitHub publishing needs GitHub CLI authentication (`gh auth login`) or GITHUB_TOKEN. No token is stored in this application.")


def github_create_pr(token: str, title: str, body: str, head: str, draft: bool = False) -> dict:
    payload = json.dumps({"title": title, "head": head, "base": "master", "body": body,
                          "draft": draft, "maintainer_can_modify": True}).encode("utf-8")
    request = urllib.request.Request(f"https://api.github.com/repos/{REPO}/pulls", data=payload, method="POST",
                                     headers={"Authorization": f"Bearer {token}", "Accept": "application/vnd.github+json",
                                              "X-GitHub-Api-Version": "2022-11-28", "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(request, timeout=30) as response: return json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", "replace")[:1000]
        if exc.code == 422: raise RuntimeError("GitHub refused to create the PR (a PR may already exist or the branch was rejected): " + detail)
        raise RuntimeError(f"GitHub PR creation failed ({exc.code}): {detail}")


def github_find_pr_by_branch(token: str, branch: str) -> dict | None:
    """Find an existing publication PR for a deterministic draft branch.

    Retrying Publish for unchanged content must not create duplicate PRs or
    duplicate records. The branch name includes a content fingerprint, so an
    edited draft naturally gets a different publication branch.
    """
    owner = REPO.split("/", 1)[0]
    query = urlencode({"state": "all", "head": f"{owner}:{branch}", "base": "master", "per_page": 100})
    request = urllib.request.Request(
        f"https://api.github.com/repos/{REPO}/pulls?{query}",
        headers={"Authorization": f"Bearer {token}", "Accept": "application/vnd.github+json",
                  "X-GitHub-Api-Version": "2022-11-28"},
    )
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            records = json.loads(response.read().decode("utf-8"))
    except urllib.error.HTTPError as exc:
        detail = exc.read().decode("utf-8", "replace")[:800]
        raise RuntimeError(f"Could not check for an existing publication PR ({exc.code}): {detail}") from exc
    if not isinstance(records, list):
        raise RuntimeError("GitHub returned an unexpected response while checking existing publication PRs")
    return records[0] if records else None


def protected_auto_merge_status(token: str, pr_number: int, repo: Path) -> str:
    """Queue auto-merge only if master protection has required CI status checks."""
    request = urllib.request.Request(
        f"https://api.github.com/repos/{REPO}/branches/master/protection",
        headers={"Authorization": f"Bearer {token}", "Accept": "application/vnd.github+json",
                  "X-GitHub-Api-Version": "2022-11-28"},
    )
    try:
        with urllib.request.urlopen(request, timeout=20) as response:
            protection = json.loads(response.read().decode("utf-8"))
    except Exception as exc:
        return f"Auto-merge not queued: master branch protection could not be verified ({exc}). PR remains open."
    required = protection.get("required_status_checks") or {}
    contexts = required.get("contexts") or [x.get("context") for x in required.get("checks", []) if isinstance(x, dict)]
    if not contexts:
        return "Auto-merge not queued: master has no required CI status checks. Configure required checks first. PR remains open."
    expected_checks = {
        "security, typescript & cloudflare pages build",
        "cloudflare pages",
    }
    configured = {str(context).strip().casefold() for context in contexts if context}
    missing = sorted(expected_checks - configured)
    if missing:
        return ("Auto-merge not queued: master must require both the main security/TypeScript/Next.js build "
                "and the Cloudflare Pages check. Missing required checks: " + ", ".join(missing) + ". PR remains open.")
    gh = shutil.which("gh")
    if not gh:
        return "Auto-merge not queued: GitHub CLI is unavailable in PATH. PR remains open."
    result = subprocess.run([gh, "pr", "merge", str(pr_number), "--auto", "--squash", "--repo", REPO],
                            cwd=repo, text=True, encoding="utf-8", errors="replace", capture_output=True)
    if result.returncode:
        detail = (result.stderr or result.stdout).strip()[-1200:]
        return "Auto-merge not queued by GitHub: " + (detail or "GitHub rejected the request.") + " PR remains open."
    return "GitHub auto-merge requested. It can merge only when repository-required checks and protections are satisfied."


def publication_registry_paths(kind: str) -> list[str]:
    """Return only the aggregator files required for this one selected record type."""
    mapping = {
        "school-notes": ["shared/data/editorGeneratedStudioSchoolNotes.ts", "shared/data/notes.ts"],
        "school-question": ["shared/data/editorGeneratedStudioSchoolQuestions.ts", "shared/data/questions.ts"],
        "school-numerical": ["shared/data/editorGeneratedStudioSchoolQuestions.ts", "shared/data/questions.ts"],
        "school-important": ["shared/data/editorGeneratedStudioSchoolImportantQuestions.ts", "shared/data/importantQuestions.ts"],
        "school-assignment": ["shared/data/editorGeneratedStudioSchoolAssignments.ts", "shared/data/assignments.ts"],
        "school-model-paper": ["shared/data/editorGeneratedStudioSchoolModelPapers.ts", "shared/data/modelPapers.ts"],
        "bachelor-resource": [
            "shared/data/bachelors/editorGeneratedPublic.ts",
            "shared/data/bachelors/editorGeneratedProtected.ts",
            "shared/data/publishedMcqs.json",
            "shared/data/mcqAnswerKeyMap.ts",
        ],
        "notice": ["shared/data/editorGeneratedStudioPlatformNotices.ts", "shared/data/notices.ts"],
        "result": ["shared/data/editorGeneratedStudioPlatformResults.ts", "shared/data/results.ts"],
        "calendar-event": ["shared/data/editorGeneratedStudioPlatformCalendar.ts", "shared/data/academicCalendar.ts"],
    }
    if kind not in mapping:
        raise ValueError(f"No approved publication registry for content type: {kind}")
    return mapping[kind]


def publication_review_summary(draft: dict, courses: list[dict] | None = None, school_catalog: dict | None = None) -> str:
    """Human-readable preview of the exact record, curriculum location and media to be published."""
    row_type, record = validate_draft(draft, courses, school_catalog)
    kind = draft["contentType"]
    context = draft.get("context") or {}
    if kind.startswith("school-"):
        scope = f"Grade {context.get('grade')} · {context.get('subjectName') or context.get('subjectId')} · {context.get('chapterTitle') or context.get('chapterId')}"
        if context.get("topicTitle"):
            scope += " · " + str(context["topicTitle"])
        if context.get("subtopicTitle"):
            scope += " · " + str(context["subtopicTitle"])
        audience = "Public curriculum resource; attached to the selected chapter (no notice audience filter)."
    elif kind == "bachelor-resource":
        scope = str(context.get("label") or f"TU B.Sc. CSIT · {context.get('courseCode')} · Unit {context.get('unitNumber')}")
        audience = "B.Sc. CSIT course resource; website access rules remain in force."
    else:
        scope = "NEB Notes Nepal public platform registry"
        audience = "Intended audience: " + {"everyone":"Everyone (public)","students":"Students","teachers":"Teachers","parents":"Parents / guardians","school-staff":"School staff"}.get(record.get("audience", "everyone"), "Everyone (public)") if row_type == "notice" else "Public platform content."
    refs = referenced_public_assets(draft, record)
    media_lines = []
    for ref in refs:
        ext = Path(ref).suffix.lower()
        label = "Image" if ext in {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"} else "PDF" if ext == ".pdf" else "PowerPoint slides" if ext == ".pptx" else "Word document" if ext == ".docx" else "Video" if ext in {".mp4", ".webm"} else "Attachment"
        media_lines.append(f"  • {label}: {Path(ref).name}")
    if not media_lines:
        media_lines = ["  • No local media files detected"]
    if kind == "notice":
        website_url = "/notices"
    elif kind == "result":
        website_url = "/results"
    elif kind == "calendar-event":
        website_url = "/calendar"
    elif kind.startswith("school-"):
        website_url = f"/subjects/{context.get('subjectId')}/chapters/{context.get('chapterId')}"
    else:
        course = next((item for item in (courses or []) if item.get("id") == context.get("courseId")), {})
        course_slug = course.get("slug") or str(course.get("title") or "").lower().replace(" ", "-")
        website_url = f"/bachelors/csit/semester-{context.get('semesterNumber')}/{course_slug}" if course_slug else f"/bachelors/csit/semester-{context.get('semesterNumber')}"
    preview_source = str(draft.get("body") or draft.get("question") or record.get("details") or record.get("description") or "").strip()
    preview_source = re.sub(r"!\[([^\]]*)\]\([^)]*\)|@\[(?:pdf|video|slides|pptx|docx)\]\([^)]*\)", "[media]", preview_source)
    preview_source = re.sub(r"\s+", " ", preview_source)
    preview = preview_source[:320] + ("…" if len(preview_source) > 320 else "")
    warnings = []
    if kind == "notice" and not record.get("source") and not record.get("sourceUrl"):
        warnings.append("  • Optional source not supplied")
    if kind == "calendar-event" and (record.get("verificationStatus") == "unverified" or not record.get("officialSource")):
        warnings.append("  • Event has no official-source verification")
    warning_text = "\n".join(warnings) if warnings else "  • No warnings"
    return (f"Record: {row_type} — {draft['title']}\n"
            f"Destination: {target_for(draft).as_posix()}\n"
            f"Expected website URL: {website_url}\n"
            f"Location: {scope}\n"
            f"Visibility: {audience}\n"
            f"Main text preview: {preview or '(no prose text)'}\n"
            f"Media files to include ({len(refs)}):\n" + "\n".join(media_lines) + "\n\n"
            f"Warnings:\n{warning_text}\n\n"
            "Only this record, its referenced media and the minimum required registry index files will be included. Unrelated content is excluded.")


def copy_public_assets(repo: Path, worktree: Path, references: list[str]) -> list[str]:
    """Copy referenced local media into the clean publishing worktree with type validation."""
    asset_paths: list[str] = []
    public_root = (repo / "web/public").resolve()
    for reference in references:
        source = (public_root / reference.lstrip("/")).resolve()
        try:
            source.relative_to(public_root)
        except ValueError as exc:
            raise ValueError(f"Asset escapes web/public: {reference}") from exc
        if not source.is_file():
            raise ValueError(f"Referenced media file does not exist in web/public: {reference}")
        suffix = source.suffix.lower()
        if suffix == ".pdf": validate_pdf(source)
        elif suffix in {".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"}: validate_image(source)
        elif suffix in {".mp4", ".webm"}: validate_video(source)
        elif suffix == ".pptx": validate_powerpoint(source)
        elif suffix == ".docx": validate_word_document(source)
        else: raise ValueError(f"Unsupported media file type: {reference}")
        relative = Path("web/public") / reference.lstrip("/")
        target = worktree / relative
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)
        asset_paths.append(relative.as_posix())
    return asset_paths


def publish_draft(draft: dict, repo: Path = ROOT, auto_merge_after_checks: bool = False) -> dict:
    if draft.get("contentType") == "school-mcq-draft":
        raise ValueError("MCQ publishing is blocked: QuizPlayer currently receives correctOptionKey in client-side question data. Keep this as a private draft until server-side answer checking is implemented and verified.")
    # Authenticate before fetching, creating a worktree, or pushing anything.
    # This prevents a failed PR-auth check from leaving an orphaned remote branch.
    token = get_github_token()
    worktree = Path(tempfile.gettempdir()) / ("nebnotes-content-studio-" + uuid.uuid4().hex[:10])
    remote = run_git(repo, "remote", "get-url", "origin").stdout.strip()
    if not re.search(r"github\.com[:/]krishnakumar-hq/nebnotes(?:\.git)?$", remote, re.I):
        raise RuntimeError("Git origin must be krishnakumar-hq/nebnotes")
    publish_content = {key: draft.get(key) for key in ("contentType", "title", "summary", "question", "body", "fields", "context", "sourcePath")}
    fingerprint = hashlib.sha256(json.dumps(publish_content, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")).hexdigest()[:8]
    branch = f"content-studio/{slug(draft['title'])[:34]}-{draft['id'][-8:]}-{fingerprint}"
    run_git(repo, "fetch", "origin", "master")
    existing_branch = run_git(repo, "ls-remote", "--heads", "origin", f"refs/heads/{branch}", check=False).stdout.strip()
    if existing_branch:
        existing_pr = github_find_pr_by_branch(token, branch)
        if existing_pr:
            head_sha = (existing_pr.get("head") or {}).get("sha", "")
            return {"branch": branch, "commit": head_sha, "pr_number": existing_pr.get("number"),
                    "pr_url": existing_pr.get("html_url"), "state": existing_pr.get("state", "open"),
                    "merge_commit_sha": existing_pr.get("merge_commit_sha"), "existing": True,
                    "auto_merge_message": "This exact draft version already has a GitHub PR. Reused it rather than creating a duplicate."}
        raise RuntimeError(f"A remote publication branch already exists for this exact draft version ({branch}), but no matching PR was found. No overwrite or force-push was attempted. Inspect that branch before retrying.")
    base = run_git(repo, "rev-parse", "origin/master").stdout.strip()
    run_git(repo, "worktree", "add", "--detach", str(worktree), base)
    try:
        # Curriculum and course validation use the fetched master snapshot, never local edits.
        link_installed_node_modules(repo, worktree)
        courses = load_courses(worktree)
        school_catalog = load_school_catalog(worktree, dependency_root=repo)
        kind, record = validate_draft(draft, courses, school_catalog)
        published_mcqs = record.pop("_publishedMcqs", []) if isinstance(record, dict) else []
        has_resource_record = bool(
            record.get("content") or record.get("questions") or record.get("attachments") or record.get("blocks")
        )
        relative = target_for(draft) if has_resource_record or not published_mcqs else None
        if relative is not None:
            destination = worktree / relative
            atomic_json(destination, record)

        if published_mcqs:
            registry_path = worktree / "shared/data/publishedMcqs.json"
            current_registry = json.loads(registry_path.read_text(encoding="utf-8")) if registry_path.is_file() else []
            if not isinstance(current_registry, list) or any(not isinstance(item, dict) for item in current_registry):
                raise RuntimeError("The published MCQ registry must be an array of JSON objects.")
            for mcq_record in published_mcqs:
                current_registry = merge_published_mcq_registry(current_registry, mcq_record, mode="upsert")
            atomic_json(registry_path, current_registry)

        media_draft = dict(draft)
        if published_mcqs:
            media_fields = dict(media_draft.get("fields") or {})
            media_fields["questions"] = published_mcqs
            media_draft["fields"] = media_fields
        assets = referenced_public_assets(media_draft, record)
        asset_paths = copy_public_assets(repo, worktree, assets)
        integrate_registries(worktree)

        if published_mcqs:
            source_generator = repo / "scripts" / "generate-mcq-answer-key.ts"
            target_generator = worktree / "scripts" / "generate-mcq-answer-key.ts"
            if not source_generator.is_file():
                raise RuntimeError("The updated server answer-key generator is missing from the Studio checkout.")
            shutil.copy2(source_generator, target_generator)
            generator = subprocess.run(
                ["node", "scripts/run-tsx.cjs", "scripts/generate-mcq-answer-key.ts"],
                cwd=worktree, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=120,
            )
            if generator.returncode:
                detail = (generator.stdout + generator.stderr)[-8000:]
                raise RuntimeError("Server MCQ answer-key generation failed; nothing was pushed.\n" + detail)
        run_git(worktree, "diff", "--check")
        # Run the test suite belonging to this desktop application. The older
        # root-level test_universal_content_studio.py targets the legacy standalone
        # editor under scripts/ and is not the authoritative test suite for this app.
        test_dir = repo / "tools" / "python-studio" / "tests"
        if test_dir.is_dir():
            checks = subprocess.run(
                [sys.executable, "-m", "unittest", "discover", "-s", str(test_dir), "-p", "test_*.py", "-v"],
                cwd=repo,
                text=True, encoding="utf-8", errors="replace", capture_output=True, timeout=180,
            )
            if checks.returncode:
                detail = (checks.stdout + checks.stderr)[-8000:]
                raise RuntimeError("Python Content Studio automated tests failed; nothing was pushed.\\n" + detail)
        registry_paths = publication_registry_paths(draft["contentType"])
        add_paths = ([relative.as_posix()] if relative is not None else []) + registry_paths + asset_paths
        if not add_paths:
            raise RuntimeError("No approved publication files were generated.")
        run_git(worktree, "add", "--", *add_paths)
        staged = run_git(worktree, "diff", "--cached", "--name-only").stdout.splitlines()
        allowed_staged = {*( [relative.as_posix()] if relative is not None else [] ), *registry_paths, *asset_paths}
        unexpected = sorted(set(staged) - allowed_staged)
        if unexpected:
            raise RuntimeError("Publishing stopped because unrelated files entered the staged change set: " + ", ".join(unexpected))
        if not staged: raise RuntimeError("No content changes were generated")
        run_git(worktree, "commit", "-m", f"content: publish {draft['contentType']} — {draft['title'][:70]}")
        commit = run_git(worktree, "rev-parse", "HEAD").stdout.strip()
        # Explicit non-force push to a unique branch. master is never a push target.
        run_git(worktree, "push", "origin", f"HEAD:refs/heads/{branch}")
        pr_body = ("## Content Studio publication\n\n"
                   f"- Type: `{draft['contentType']}`\n- Draft ID: `{draft['id']}`\n"
                   f"- Context: `{draft.get('context', {}).get('label', 'platform')}`\n"
                   f"- Commit: `{commit}`\n\n")
        if auto_merge_after_checks:
            pr_body += "GitHub auto-merge was requested. It will not bypass master branch protection or required checks.\n"
        else:
            pr_body += "This PR is ready for manual review. It has not been merged or deployed.\n"
        pr_body += "No force push or direct master push was performed."
        pr = github_create_pr(token, f"Content: {draft['title'][:180]}", pr_body, branch, draft=False)
        auto_message = protected_auto_merge_status(token, int(pr["number"]), repo) if auto_merge_after_checks else "Review-ready PR created; it remains open until reviewed, checks pass and it is merged."
        return {"branch": branch, "commit": commit, "pr_number": pr.get("number"), "pr_url": pr.get("html_url"),
                "state": pr.get("state", "open"), "merge_commit_sha": pr.get("merge_commit_sha"),
                "auto_merge_message": auto_message, "published_record_path": relative.as_posix() if relative is not None else None,
                "media_asset_paths": asset_paths, "staged_paths": staged,
                "published_mcq_count": len(published_mcqs)}
    finally:
        run_git(repo, "worktree", "remove", "--force", str(worktree), check=False)
        shutil.rmtree(worktree, ignore_errors=True)



def _bulk_question_records_match(content_type: str, existing: dict, candidate: dict) -> bool:
    """Return true only when an existing public item is the same Q&A record."""
    common = ("id", "grade", "subjectId", "chapterId", "questionText")
    if any(existing.get(key) != candidate.get(key) for key in common):
        return False
    if content_type == "school-important":
        keys = ("fullVerifiedAnswer", "marks", "category", "importanceRating")
    else:
        keys = ("type", "content", "finalAnswer", "marks")
    return all(existing.get(key) == candidate.get(key) for key in keys)


def _bulk_note_records_match(existing: dict, candidate: dict) -> bool:
    """Return true only when an existing chapter note is the exact same note."""
    common = ("id", "grade", "subjectId", "chapterId", "title", "lessonText", "summary")
    return all(existing.get(key) == candidate.get(key) for key in common)


def publish_drafts_batch(drafts: list[dict], repo: Path = ROOT) -> dict:
    """Publish one lesson's short/long Q&A batch in a single reviewable PR."""
    allowed_types = {"school-notes", "school-question", "school-numerical", "school-important"}
    if not isinstance(drafts, list) or not drafts or len(drafts) > 251:
        raise ValueError("A chapter package must contain 1 Chapter Notes record plus up to 250 question records.")
    if any(not isinstance(item, dict) for item in drafts):
        raise ValueError("Every chapter package item must be a structured draft.")
    types = {str(item.get("contentType") or "") for item in drafts}
    if not types.issubset(allowed_types):
        raise ValueError("MCQs use the separate MCQ manager; a School chapter package accepts notes and written questions only.")
    if sum(1 for item in drafts if item.get("contentType") == "school-notes") > 1:
        raise ValueError("A chapter package can contain only one Chapter Notes section. Combine the note text in that section.")
    question_record_count = sum(1 for item in drafts if item.get("contentType") != "school-notes")
    if question_record_count > 250:
        raise ValueError("Import no more than 250 separate question records in one chapter package.")
    if not any(item.get("contentType") != "school-notes" for item in drafts) and "school-notes" not in types:
        raise ValueError("The chapter package contains no publishable material.")
    kind = "chapter-package" if len(types) > 1 or "school-notes" in types else "qa"
    if any(item.get("sourcePath") for item in drafts):
        raise ValueError("Bulk import creates new questions only. Edit existing published records through the source-specific editor.")
    context_signatures = {
        json.dumps(item.get("context") or {}, ensure_ascii=False, sort_keys=True, separators=(",", ":"))
        for item in drafts
    }
    if len(context_signatures) != 1:
        raise ValueError("All pasted questions must belong to exactly the same Grade, Subject, Chapter, Topic and Subtopic.")
    context = drafts[0].get("context") or {}
    if (
        context.get("programme") != "school"
        or not context.get("subjectId")
        or not context.get("chapterId")
        or str(context.get("grade")) not in {str(n) for n in range(6, 13)}
    ):
        raise ValueError("Select a valid school Grade, Subject and Chapter before bulk publishing.")
    ids = [str(item.get("id") or "") for item in drafts]
    if len(set(ids)) != len(ids):
        raise ValueError("Bulk Q&A draft IDs are invalid or duplicated. Re-parse the pasted questions.")
    for item in drafts:
        item_kind = str(item.get("contentType") or "")
        pattern = r"draft-chapter-[0-9a-f]{20}" if item_kind == "school-notes" else r"draft-qa-[0-9a-f]{20}"
        if not re.fullmatch(pattern, str(item.get("id") or "")):
            raise ValueError(f"Invalid draft ID for {item_kind}. Re-parse the chapter package.")
    titles = [str(item.get("title") or "").strip() for item in drafts]
    if any(not title for title in titles):
        raise ValueError("Every imported question needs a title.")

    token = get_github_token()
    remote = run_git(repo, "remote", "get-url", "origin").stdout.strip()
    if not re.search(r"github\.com[:/]krishnakumar-hq/nebnotes(?:\.git)?$", remote, re.I):
        raise RuntimeError("Git origin must be krishnakumar-hq/nebnotes.")

    fingerprint_payload = [
        {key: item.get(key) for key in ("id", "contentType", "title", "question", "body", "fields", "context")}
        for item in drafts
    ]
    fingerprint = hashlib.sha256(
        json.dumps(fingerprint_payload, ensure_ascii=False, sort_keys=True, separators=(",", ":")).encode("utf-8")
    ).hexdigest()[:12]
    location = slug(str(context.get("label") or f"grade-{context.get('grade')}-{context.get('chapterId')}"))[:24]
    branch = f"content-studio/bulk-{kind}-{location}-{fingerprint}"

    run_git(repo, "fetch", "origin", "master")
    existing_branch = run_git(
        repo, "ls-remote", "--heads", "origin", f"refs/heads/{branch}", check=False
    ).stdout.strip()
    if existing_branch:
        existing_pr = github_find_pr_by_branch(token, branch)
        if existing_pr:
            head_sha = (existing_pr.get("head") or {}).get("sha", "")
            return {
                "branch": branch, "commit": head_sha,
                "pr_number": existing_pr.get("number"), "pr_url": existing_pr.get("html_url"),
                "state": existing_pr.get("state", "open"),
                "merge_commit_sha": existing_pr.get("merge_commit_sha"),
                "existing": True, "published_count": len(drafts), "skipped_count": 0,
                "auto_merge_message": "An identical bulk Q&A version already has a GitHub PR. Reused it instead of creating a duplicate.",
            }
        raise RuntimeError(
            f"A remote branch already exists for this exact bulk import ({branch}), but no matching PR was found. No overwrite or force-push was attempted."
        )

    worktree = Path(tempfile.gettempdir()) / ("nebnotes-bulk-qa-" + uuid.uuid4().hex[:10])
    base = run_git(repo, "rev-parse", "origin/master").stdout.strip()
    run_git(repo, "worktree", "add", "--detach", str(worktree), base)
    try:
        link_installed_node_modules(repo, worktree)
        courses = load_courses(worktree)
        school_catalog = load_school_catalog(worktree, dependency_root=repo)
        records_to_add: list[tuple[dict, dict, Path]] = []
        skipped = 0
        asset_references: set[str] = set()

        for draft in drafts:
            item_kind = str(draft.get("contentType") or "")
            row_type, record = validate_draft(draft, courses, school_catalog)
            expected_row = {
                "school-notes": "notes",
                "school-question": "questions",
                "school-numerical": "questions",
                "school-important": "important",
            }[item_kind]
            if row_type != expected_row:
                raise ValueError(f"Chapter package generated an unsupported destination for {item_kind}: {row_type}")
            if record.get("_publishedMcqs"):
                raise ValueError("Chapter packages cannot contain MCQs. Use the dedicated MCQ manager.")
            relative = target_for(draft)
            destination = worktree / relative
            if destination.exists():
                existing_record = json.loads(destination.read_text(encoding="utf-8"))
                identical = (
                    _bulk_note_records_match(existing_record, record)
                    if item_kind == "school-notes"
                    else _bulk_question_records_match(item_kind, existing_record, record)
                )
                if identical:
                    skipped += 1
                    continue
                raise ValueError(
                    f"Record ID {draft['id']} already exists in the public registry with different content. No overwrite was made."
                )
            records_to_add.append((draft, record, relative))
            asset_references.update(referenced_public_assets(draft, record))

        if not records_to_add:
            raise ValueError(
                f"All {len(drafts)} imported questions already exist unchanged on master. No duplicate PR was created."
            )

        for _draft, record, relative in records_to_add:
            destination = worktree / relative
            atomic_json(destination, record)

        media_paths = copy_public_assets(repo, worktree, sorted(asset_references))
        integrate_registries(worktree)
        run_git(worktree, "diff", "--check")

        test_dir = repo / "tools" / "python-studio" / "tests"
        if test_dir.is_dir():
            checks = subprocess.run(
                [sys.executable, "-m", "unittest", "discover", "-s", str(test_dir), "-p", "test_*.py", "-v"],
                cwd=repo, text=True, encoding="utf-8", errors="replace",
                capture_output=True, timeout=240,
            )
            if checks.returncode:
                detail = (checks.stdout + checks.stderr)[-10000:]
                raise RuntimeError("Python Content Studio tests failed; the bulk PR was not pushed.\n" + detail)

        registry_paths = sorted({
            registry_path
            for item_kind in types
            for registry_path in publication_registry_paths(item_kind)
        })
        record_paths = [relative.as_posix() for _draft, _record, relative in records_to_add]
        allowed_staged = set(record_paths) | set(registry_paths) | set(media_paths)
        run_git(worktree, "add", "--", *sorted(allowed_staged))
        staged = run_git(worktree, "diff", "--cached", "--name-only").stdout.splitlines()
        unexpected = sorted(set(staged) - allowed_staged)
        if unexpected:
            raise RuntimeError("Bulk publishing stopped because unrelated files entered the staged set: " + ", ".join(unexpected))
        if not staged:
            raise RuntimeError("No approved files were generated for the bulk Q&A import.")

        run_git(
            worktree, "commit",
            "-m", f"content: publish {len(records_to_add)} Q&A items — {titles[0][:55]}",
        )
        commit = run_git(worktree, "rev-parse", "HEAD").stdout.strip()
        run_git(worktree, "push", "origin", f"HEAD:refs/heads/{branch}")

        title_summary = "; ".join(titles[:4])
        if len(titles) > 4:
            title_summary += f"; and {len(titles) - 4} more"
        pr_body = (
            "## One-paste School chapter package\n\n"
            f"- Curriculum destination: {context.get('label', 'School lesson')}\n"
            f"- Content sections: {', '.join(sorted(types))}\n"
            f"- Notes and question records supplied: **{len(drafts)}**\n"
            f"- New records in this PR: **{len(records_to_add)}**\n"
            f"- Already-present identical records skipped: **{skipped}**\n"
            f"- Commit: {commit}\n\n"
            "Chapter notes are stored in the Chapter Notes registry. Each short/long answer, numerical, "
            "derivation or important question is stored as its own typed question record under the same chapter. "
            "No question bank is appended to Chapter Notes. MCQs are excluded and use the secure separate MCQ manager.\n\n"
            f"Included records: {title_summary}\n\n"
            "This is one reviewable content PR. It is not merged or deployed automatically; "
            "review the complete diff and required checks before merging."
        )
        pr = github_create_pr(token, f"Chapter package ({len(records_to_add)} records): {titles[0][:130]}", pr_body, branch, draft=False)
        return {
            "branch": branch, "commit": commit, "pr_number": pr.get("number"),
            "pr_url": pr.get("html_url"), "state": pr.get("state", "open"),
            "merge_commit_sha": pr.get("merge_commit_sha"), "existing": False,
            "published_count": len(records_to_add), "skipped_count": skipped,
            "media_asset_paths": media_paths, "staged_paths": staged,
            "auto_merge_message": "One review-ready PR created for the complete Q&A batch; it remains open until reviewed, checks pass and it is merged.",
        }
    finally:
        run_git(repo, "worktree", "remove", "--force", str(worktree), check=False)
        shutil.rmtree(worktree, ignore_errors=True)




class DraftLibrary(tk.Toplevel):
    def __init__(self, master, on_open, filter_context: dict | None = None):
        super().__init__(master)
        self.on_open = on_open
        self.filter_context = dict(filter_context) if filter_context else None
        self.title("Drafts for this lesson" if filter_context else "Draft Library")
        self.geometry("800x500")
        self.search = tk.StringVar(); ttk.Entry(self, textvariable=self.search).pack(fill="x", padx=10, pady=8)
        self.tree = ttk.Treeview(self, columns=("type", "updated"), show="tree headings", height=16)
        self.tree.heading("#0", text="Draft title"); self.tree.heading("type", text="Content type"); self.tree.heading("updated", text="Last saved")
        self.tree.pack(fill="both", expand=True, padx=10, pady=5)
        row = ttk.Frame(self); row.pack(fill="x", padx=10, pady=8)
        ttk.Button(row, text="Open / Edit", command=self.open_selected).pack(side="left")
        ttk.Button(row, text="Duplicate", command=self.duplicate).pack(side="left", padx=5)
        ttk.Button(row, text="Delete", command=self.delete).pack(side="left")
        self.search.trace_add("write", lambda *_: self.refresh()); self.refresh()
    def items(self):
        return sorted((p for p in DRAFT_ROOT.glob("*.json") if p.name != "recovery.json"),
                      key=lambda p: p.stat().st_mtime, reverse=True) if DRAFT_ROOT.exists() else []
    def refresh(self):
        self.tree.delete(*self.tree.get_children()); needle=self.search.get().casefold()
        for p in self.items():
            try: d=json.loads(p.read_text(encoding="utf-8"))
            except Exception: continue
            if self.filter_context is not None and not contexts_match_for_lesson(d.get("context"), self.filter_context):
                continue
            label=f"{d.get('title','Untitled')} {d.get('id','')} {d.get('context',{}).get('label','')}".casefold()
            if needle and needle not in label: continue
            self.tree.insert("", "end", iid=d.get("id", p.stem), text=d.get("title","Untitled"),
                             values=(d.get("contentType",""), d.get("updatedAt", "")))
    def selected_path(self):
        sel=self.tree.selection()
        if not sel: return None
        for p in self.items():
            try:
                if json.loads(p.read_text(encoding="utf-8")).get("id")==sel[0]: return p
            except Exception: pass
        return None
    def open_selected(self):
        p=self.selected_path()
        if p: self.on_open(json.loads(p.read_text(encoding="utf-8"))); self.destroy()
    def duplicate(self):
        p=self.selected_path()
        if not p: return
        d=json.loads(p.read_text(encoding="utf-8")); d["id"]="draft-"+uuid.uuid4().hex[:12]; d["title"]=(d.get("title") or "Draft")+" (copy)"; d["createdAt"]=now_iso(); d["updatedAt"]=now_iso(); d["sourcePath"]=None; d["status"]="draft"
        atomic_json(DRAFT_ROOT/(d["id"]+".json"),d); self.refresh()
    def delete(self):
        p=self.selected_path()
        if p and messagebox.askyesno("Delete draft", "Permanently delete this private local draft?", parent=self):
            try:
                deleted_id=json.loads(p.read_text(encoding="utf-8")).get("id")
            except Exception:
                deleted_id=None
            p.unlink(missing_ok=True)
            recovery=DRAFT_ROOT/"recovery.json"
            if deleted_id and recovery.is_file():
                try:
                    if json.loads(recovery.read_text(encoding="utf-8")).get("id")==deleted_id: recovery.unlink(missing_ok=True)
                except Exception: pass
            self.refresh()


def compatible_content_label(programme: str, current_label: str) -> str:
    """Keep school and CSIT contexts paired with a compatible content adapter."""
    kind = CONTENT_TYPES.get(current_label, "")
    if programme.startswith("School") and (kind == "bachelor-resource"):
        return "Chapter notes"
    if programme.startswith("TU B.Sc. CSIT") and kind.startswith("school-"):
        return "Bachelor course resource"
    return current_label


class VerticalScrollFrame(ttk.Frame):
    """A page-sized vertical scroll host for compact laptop screens and large forms."""

    def __init__(self, master):
        super().__init__(master)
        self.canvas = tk.Canvas(
            self, highlightthickness=0, borderwidth=0, background="#F7F7F5"
        )
        self.scrollbar = ttk.Scrollbar(
            self, orient="vertical", command=self.canvas.yview
        )
        self.canvas.configure(yscrollcommand=self.scrollbar.set)
        self.content = ttk.Frame(self.canvas)
        self._content_window = self.canvas.create_window(
            (0, 0), window=self.content, anchor="nw"
        )
        self.content.bind("<Configure>", self._update_scroll_region)
        self.canvas.bind("<Configure>", self._fit_content_width)
        self.canvas.pack(side="left", fill="both", expand=True)
        self.scrollbar.pack(side="right", fill="y")
        # Mouse-wheel scrolling belongs to the Study Content page only. Text,
        # list and canvas widgets keep their own native scrolling behaviour.
        self.bind_all("<MouseWheel>", self._on_mousewheel, add="+")
        self.bind_all("<Button-4>", self._on_mousewheel, add="+")
        self.bind_all("<Button-5>", self._on_mousewheel, add="+")

    def _update_scroll_region(self, _event=None):
        self.canvas.configure(scrollregion=self.canvas.bbox("all"))

    def _fit_content_width(self, event):
        self.canvas.itemconfigure(self._content_window, width=max(1, event.width))

    def _on_mousewheel(self, event):
        try:
            content_path = str(self.content)
            widget_path = str(event.widget)
            if widget_path != content_path and not widget_path.startswith(content_path + "."):
                return
            if event.widget.winfo_class() in {"Text", "Listbox", "Treeview", "Canvas"}:
                return
        except (AttributeError, tk.TclError):
            return
        number = getattr(event, "num", None)
        if number == 4:
            units = -3
        elif number == 5:
            units = 3
        else:
            delta = int(getattr(event, "delta", 0) or 0)
            if delta == 0:
                return
            units = -max(1, abs(delta) // 120) if delta > 0 else max(1, abs(delta) // 120)
        self.canvas.yview_scroll(units, "units")
        return "break"


class ContentStudio(tk.Tk):
    def __init__(self):
        super().__init__()
        if not (ROOT / ".git").exists(): raise RuntimeError("Launch this application from the NEB Notes Nepal repository")
        origin=run_git(ROOT,"remote","get-url","origin").stdout.strip()
        if not re.search(r"github\.com[:/]krishnakumar-hq/nebnotes(?:\.git)?$",origin,re.I): raise RuntimeError("This is not the configured NEB Notes Nepal repository")
        self.school=load_school_catalog(ROOT); self.courses=load_courses(ROOT)
        self.subjects=self.school.get("subjects",[]); self.chapters=self.school.get("chapters",[])
        self.subject_map={}; self.chapter_map={}; self.course_map={}; self.unit_map={}; self.topic_map={}
        self.programme=tk.StringVar(value="School Grades 6–12"); self.grade=tk.StringVar(value="6"); self.stream_var=tk.StringVar(value="all"); self.subject=tk.StringVar(); self.chapter=tk.StringVar()
        self.topic=tk.StringVar(); self.subtopic=tk.StringVar()
        self.semester=tk.StringVar(value="1"); self.course=tk.StringVar(); self.unit=tk.StringVar()
        self.content_label=tk.StringVar(value="Chapter notes"); self.title_var=tk.StringVar(); self.summary_var=tk.StringVar(); self.question_var=tk.StringVar()
        self.date_ad=tk.StringVar(); self.notice_audience_var=tk.StringVar(value="everyone")
        self.notice_source_var=tk.StringVar(); self.notice_source_url_var=tk.StringVar()
        self.metadata_vars={}
        self.status=tk.StringVar(value="Ready — drafts remain private on this computer.")
        self.fields_defaulted=False; self.current_id=None; self.suppress_autosave=False; self.autosave_job=None; self.last_loaded=None
        self.cloud_sha=None; self.cloud_disconnected=False; self.cloud_store=None
        self.media_client=D1MediaClient(base_url="https://nebnotes.pages.dev")
        self.admin_client=D1AdminClient(base_url="https://nebnotes.pages.dev")
        self.sync_client=WebsiteSyncClient(ROOT,self.admin_client,self.media_client)
        self.active_adapter: SourceRecordAdapter | None = None
        self.active_record_meta={"source":"new","id":"","version":0}
        self.record_source_var=tk.StringVar(value="Source: New local draft")
        self.cloud_status_var=tk.StringVar(value="Cloud: Not checked")
        self.auto_merge_after_checks=tk.BooleanVar(value=True)
        self.title("NEB Notes Nepal — Universal Content Studio")
        fit_window_to_screen(self, 1320, 900, min_width=920, min_height=620)
        self.configure(bg="#F7F7F5")
        self.active_context = None
        self.active_content_label = self.content_label.get()
        self._build_ui(); self._default_fields(); self._change_grade()
        recovery=DRAFT_ROOT/"recovery.json"
        if recovery.exists():
            try:
                data=json.loads(recovery.read_text(encoding="utf-8"))
                if has_recoverable_draft_content(data) and messagebox.askyesno("Recover draft", "A recovered draft was saved before the previous session closed. Open it now?", parent=self): self._load_draft(data)
            except Exception: pass

    def _build_ui(self):
        style=ttk.Style(self)
        try: style.theme_use("clam")
        except tk.TclError: pass
        style.configure("TFrame",background="#F7F7F5"); style.configure("TLabel",background="#F7F7F5",foreground="#1D1D1F",font=("Segoe UI",9))
        style.configure("TLabelframe",background="#FFFFFF"); style.configure("TLabelframe.Label",background="#F7F7F5",font=("Segoe UI",9,"bold")); style.configure("TButton",padding=7)
        style.configure("Publish.TButton", padding=(10, 6), font=("Segoe UI", 9, "bold"),
                        foreground="#FFFFFF", background="#176B3A")
        style.map("Publish.TButton", background=[("active", "#12552E"), ("pressed", "#0E4726")],
                  foreground=[("disabled", "#E5E5E5"), ("!disabled", "#FFFFFF")])
        shell=ttk.Frame(self); shell.pack(fill="both",expand=True)
        navigation=ttk.Frame(shell,padding=(12,16),width=205); navigation.pack(side="left",fill="y")
        navigation.pack_propagate(False)
        ttk.Label(navigation,text="NEB NOTES",font=("Segoe UI",14,"bold"),foreground="#176B3A").pack(anchor="w",pady=(0,2))
        ttk.Label(navigation,text="Content Studio V2",font=("Segoe UI",9),foreground="#64748B").pack(anchor="w",pady=(0,16))
        nav_items=(
            ("Home",lambda:self._show_workspace("home")),
            ("Study Content",lambda:self._show_workspace("study")),
            ("Questions and MCQs",self._open_mcq_manager),
            ("Notices and Calendar",self._open_calendar_manager),
            ("Media Library",self._open_media_library),
            ("Website Preview",self._preview),
            ("Publish and Changes",self._publish),
            ("Diagnostics",lambda:self._show_workspace("diagnostics")),
            ("Settings and Updates",lambda:self._show_workspace("settings")),
        )
        self.nav_buttons={}
        for label, callback in nav_items:
            button=ttk.Button(navigation,text=label,command=callback)
            button.pack(fill="x",pady=2)
            self.nav_buttons[label]=button
        ttk.Separator(navigation).pack(fill="x",pady=(14,8))
        ttk.Button(navigation,text="Browse Website Library…",command=self._open_site_library).pack(fill="x",pady=2)
        ttk.Button(navigation,text="Existing CSIT resources…",command=self._open_csit_manager).pack(fill="x",pady=2)
        ttk.Button(navigation,text="Saved Drafts…",command=self._draft_library).pack(fill="x",pady=2)
        ttk.Separator(navigation).pack(fill="x",pady=(10,8))
        ttk.Label(navigation,textvariable=self.cloud_status_var,wraplength=172,justify="left",foreground="#176B3A",font=("Segoe UI",8,"bold")).pack(anchor="w",pady=(0,6))
        ttk.Label(navigation,text="Drafts stay private until published or merged.",wraplength=168,justify="left",foreground="#64748B").pack(anchor="w")
        self.workspace_stack=ttk.Frame(shell); self.workspace_stack.pack(side="left",fill="both",expand=True)
        self.home_panel=HomePanel(
            self.workspace_stack,
            on_navigate=self._home_quick_navigate,
            on_run_health_check=lambda:(self._show_workspace("diagnostics"),self.diagnostics_panel.run_checks()),
        )
        self.diagnostics_panel=DiagnosticsPanel(
            self.workspace_stack,
            repo=ROOT,
            studio_dir=STUDIO_DIR,
            get_draft_root=lambda:DRAFT_ROOT,
            get_website_url=lambda:self.admin_client.base_url,
            is_admin_connected=lambda:self.admin_client.connected,
            is_github_connected=lambda:bool(get_github_token()),
            history_file=DRAFT_ROOT/"publishing-history.json",
        )
        self.settings_panel=SettingsUpdatesPanel(
            self.workspace_stack,
            repo=ROOT,
            studio_dir=STUDIO_DIR,
            get_draft_root=lambda:DRAFT_ROOT,
            on_open_legacy_settings=self._open_settings,
            on_structure_refreshed=self._on_structure_refreshed,
        )
        study_scroll = VerticalScrollFrame(self.workspace_stack)
        self.study_workspace = study_scroll
        study_scroll.pack(fill="both", expand=True)
        root = ttk.Frame(study_scroll.content, padding=12)
        root.pack(fill="x", anchor="n")
        ttk.Label(root,text="NEB Notes Nepal",font=("Segoe UI",21,"bold")).pack(anchor="w")
        ttk.Label(root,textvariable=self.record_source_var,foreground="#176B3A",font=("Segoe UI",9,"bold")).pack(anchor="w",pady=(0,6))
        loc=ttk.LabelFrame(root,text="1 · Curriculum / syllabus location",padding=8); loc.pack(fill="x",pady=(0,7))
        self.location_frame=loc
        row=ttk.Frame(loc); row.pack(fill="x")
        ttk.Label(row,text="Programme").pack(side="left")
        pbox=ttk.Combobox(row,textvariable=self.programme,values=["School Grades 6–12","TU B.Sc. CSIT","IOE / BCE / Other — curriculum not yet registered"],state="readonly",width=43); pbox.pack(side="left",padx=6)
        pbox.bind("<<ComboboxSelected>>",lambda _e:self._programme_changed())
        ttk.Label(loc,text="School = Grades 6–12. TU B.Sc. CSIT = the eight-semester Tribhuvan University course catalogue. Select a course and unit below; the Course ID is assigned automatically from the verified registry.",foreground="#475569",wraplength=1080,justify="left").pack(anchor="w",pady=(4,0))
        self.school_frame=ttk.Frame(loc); self.school_frame.pack(fill="x",pady=(8,0))
        ttk.Label(self.school_frame,text="Grade").pack(side="left")
        g=ttk.Combobox(self.school_frame,textvariable=self.grade,values=[str(n) for n in range(6,13)],state="readonly",width=5); g.pack(side="left",padx=4); g.bind("<<ComboboxSelected>>",lambda _e:self._change_grade())
        ttk.Label(self.school_frame,text="Stream").pack(side="left")
        self.school_stream_box=ttk.Combobox(self.school_frame,textvariable=self.stream_var,values=["all","general","science","management","humanities","education","law"],state="readonly",width=12); self.school_stream_box.pack(side="left",padx=4); self.school_stream_box.bind("<<ComboboxSelected>>",lambda _e:self._change_grade())
        ttk.Label(self.school_frame,text="Subject").pack(side="left")
        self.sbox=ttk.Combobox(self.school_frame,textvariable=self.subject,state="readonly",width=38); self.sbox.pack(side="left",padx=5,fill="x",expand=True); self.sbox.bind("<<ComboboxSelected>>",lambda _e:self._change_subject())
        ttk.Label(self.school_frame,text="Chapter / lesson").pack(side="left")
        self.chbox=ttk.Combobox(self.school_frame,textvariable=self.chapter,state="readonly",width=44); self.chbox.pack(side="left",padx=5,fill="x",expand=True); self.chbox.bind("<<ComboboxSelected>>",lambda _e:self._chapter_selected())
        self.topic_frame=ttk.Frame(loc)
        ttk.Label(self.topic_frame,text="Topic / subtopic location").pack(side="left")
        self.topic_box=ttk.Combobox(self.topic_frame,textvariable=self.topic,state="normal",width=44)
        self.topic_box.pack(side="left",padx=5,fill="x",expand=True)
        self.topic_box.bind("<<ComboboxSelected>>",lambda _e:self._context_changed())
        self.topic_box.bind("<FocusOut>",lambda _e:self._context_changed())
        ttk.Label(self.topic_frame,text="Subtopic").pack(side="left")
        self.subtopic_entry=ttk.Entry(self.topic_frame,textvariable=self.subtopic,width=34)
        self.subtopic_entry.pack(side="left",padx=5,fill="x",expand=True)
        self.subtopic_entry.bind("<FocusOut>",lambda _e:self._context_changed())
        self.bach_frame=ttk.Frame(loc)
        ttk.Label(self.bach_frame,text="Semester").pack(side="left")
        sb=ttk.Combobox(self.bach_frame,textvariable=self.semester,values=[str(n) for n in range(1,9)],state="readonly",width=6); sb.pack(side="left",padx=5); sb.bind("<<ComboboxSelected>>",lambda _e:self._change_semester())
        ttk.Label(self.bach_frame,text="Course").pack(side="left")
        self.cbox=ttk.Combobox(self.bach_frame,textvariable=self.course,state="readonly",width=48); self.cbox.pack(side="left",padx=5,fill="x",expand=True); self.cbox.bind("<<ComboboxSelected>>",lambda _e:self._change_course())
        ttk.Label(self.bach_frame,text="Unit").pack(side="left")
        self.ubox=ttk.Combobox(self.bach_frame,textvariable=self.unit,state="readonly",width=38); self.ubox.pack(side="left",padx=5,fill="x",expand=True); self.ubox.bind("<<ComboboxSelected>>",lambda _e:self._unit_selected())
        row2=ttk.Frame(root); row2.pack(fill="x",pady=(0,7))
        self.content_type_row=row2
        ttk.Label(row2,text="What are you adding?").pack(side="left")
        self.typebox=ttk.Combobox(row2,textvariable=self.content_label,values=list(VISIBLE_CONTENT_LABELS),state="readonly",width=39); self.typebox.pack(side="left",padx=6); self.typebox.bind("<<ComboboxSelected>>",lambda _e:self._type_changed())
        ttk.Label(root,text="School and CSIT: Chapter Notes is a free-form document for theory, definitions, theorems, solved questions and answers, derivations, numericals and inserted media. Optional School importers can create separate question records when you choose. MCQs use the secure separate manager.",foreground="#475569",wraplength=1120,justify="left").pack(anchor="w",pady=(0,6))
        ttk.Button(row2,text="Import Academic Package…",command=self._import_package).pack(side="right",padx=4)
        self.chapter_package_button=ttk.Button(row2,text="Import whole School chapter once…",command=self._open_chapter_package_import)
        self.chapter_package_button.pack(side="right",padx=4)
        self.bulk_qa_button=ttk.Button(row2,text="Paste Q&A bank once…",command=self._open_bulk_qa_import)
        self.bulk_qa_button.pack(side="right",padx=4)
        ttk.Button(row2,text="Export Package…",command=self._export_package).pack(side="right",padx=4)
        ttk.Button(row2,text="Draft Library…",command=self._draft_library).pack(side="right",padx=4)
        ttk.Button(row2,text="This lesson’s drafts…",command=self._drafts_for_current_lesson).pack(side="right",padx=4)
        ttk.Button(row2,text="Authoring guide…",command=self._show_authoring_guide).pack(side="right",padx=4)
        ttk.Button(row2,text="Load existing published…",command=self._load_published).pack(side="right",padx=4)
        portability_row=ttk.Frame(root); portability_row.pack(fill="x",pady=(0,7))
        ttk.Label(portability_row,text="Portability and recovery",foreground="#475569").pack(side="left")
        ttk.Button(portability_row,text="Backup entire draft library…",command=self._backup_draft_library).pack(side="right",padx=3)
        ttk.Button(portability_row,text="Restore private draft backup…",command=self._restore_draft_library).pack(side="right",padx=3)
        ttk.Button(portability_row,text="Convert legacy document…",command=self._import_legacy_document).pack(side="right",padx=3)
        common=ttk.LabelFrame(root,text="2 · Content information",padding=8); common.pack(fill="x",pady=(0,7))
        rr=ttk.Frame(common); rr.pack(fill="x")
        ttk.Label(rr,text="Title").pack(side="left"); ttk.Entry(rr,textvariable=self.title_var,font=("Segoe UI",10)).pack(side="left",fill="x",expand=True,padx=6)
        ttk.Label(rr,text="Summary").pack(side="left"); ttk.Entry(rr,textvariable=self.summary_var,width=28).pack(side="left",padx=6)
        self.prompt_row=ttk.Frame(common)
        ttk.Label(self.prompt_row,text="Question / prompt").pack(side="left")
        self.question_entry = ttk.Entry(self.prompt_row, textvariable=self.question_var)
        self.question_entry.pack(side="left",fill="x",expand=True,padx=6)
        self.media_target = None
        self.question_entry.bind("<FocusIn>", lambda _event: self._set_media_target(self.question_entry))
        self.question_entry.bind("<FocusOut>", lambda _event: self._remember_media_cursor(self.question_entry))
        self.date_row=ttk.Frame(common)
        ttk.Label(self.date_row,text="Date system").pack(side="left")
        self.date_system=tk.StringVar(value="AD")
        ttk.Combobox(self.date_row,textvariable=self.date_system,values=["AD","BS"],state="readonly",width=5).pack(side="left",padx=4)
        ttk.Label(self.date_row,text="Date (YYYY-MM-DD)").pack(side="left"); ttk.Entry(self.date_row,textvariable=self.date_ad,width=14).pack(side="left",padx=4); ttk.Button(self.date_row,text="Convert BS ↔ AD",command=self._convert_date).pack(side="left",padx=4)
        self.notice_audience_row=ttk.Frame(common)
        ttk.Label(self.notice_audience_row,text="Intended audience").pack(side="left")
        self.notice_audience_box=ttk.Combobox(self.notice_audience_row,textvariable=self.notice_audience_var,
            values=["everyone","students","teachers","parents","school-staff"],state="readonly",width=22)
        self.notice_audience_box.pack(side="left",padx=6)
        ttk.Label(self.notice_audience_row,text="Notices remain publicly visible; this labels who the notice is for.",foreground="#666").pack(side="left",padx=5)
        self.notice_source_row=ttk.Frame(common)
        ttk.Label(self.notice_source_row,text="Source / reference (optional)").pack(side="left")
        ttk.Entry(self.notice_source_row,textvariable=self.notice_source_var,width=34).pack(side="left",padx=6)
        ttk.Label(self.notice_source_row,text="Reference URL (optional)").pack(side="left",padx=(8,0))
        ttk.Entry(self.notice_source_row,textvariable=self.notice_source_url_var).pack(side="left",fill="x",expand=True,padx=6)
        self.platform_fields_frame=ttk.LabelFrame(common,text="Event / result details",padding=6)
        self.platform_rows={}
        self.platform_fields={
            "examination":("Examination",["SEE Grade 10","NEB Grade 11","NEB Grade 12","Grade Increment / Supplementary","Retotaling & Rechecking"]),
            "grade":("Grade",["10","11","12"]),
            "academicYearBS":("Academic year (B.S.)",None),
            "academicYearAD":("Academic year (A.D.)",None),
            "publicationStatus":("Result status",["Published","Awaited","Scheduled Window","Notice Issued"]),
            "gradingSystemSummary":("Grading information",None),
            "portalName":("Official portal name",None),
            "portalUrl":("Official portal URL",None),
            "portalDescription":("Official portal description",None),
            "ivrNumber":("IVR number / instructions (optional)",None),
            "category":("Event category",["Board Examinations","Public Holidays","Academic Deadlines","Results","School Events"]),
            "applicableGrade":("Applicable grade",["All","Grade 10 / SEE","Grade 11","Grade 12","Grades 6–10"]),
            "scope":("Event scope",["Nationwide","Provincial / Community","Kathmandu Valley Only","Religious Community Specific"]),
            "status":("Event status",["Confirmed","Scheduled Window","Tentative","Completed","Updated","Postponed"]),
            "officialSource":("Official source (optional)",None),
            "sourceUrl":("Source URL (optional)",None),
            "lastVerifiedDate":("Verification date (optional)",None),
            "startTime":("Start time (optional)",None),
            "endTime":("End time (optional)",None),
            "endDate":("End date (same date system)",None),
            "location":("Location (optional)",None),
        }
        for key,(label,choices) in self.platform_fields.items():
            row=ttk.Frame(self.platform_fields_frame);self.platform_rows[key]=row
            ttk.Label(row,text=label,width=26).pack(side="left")
            variable=tk.StringVar();self.metadata_vars[key]=variable
            if choices:widget=ttk.Combobox(row,textvariable=variable,values=choices,state="readonly")
            else:widget=ttk.Entry(row,textvariable=variable)
            widget.pack(side="left",fill="x",expand=True)
        self.result_instructions_row=ttk.Frame(self.platform_fields_frame)
        ttk.Label(self.result_instructions_row,text="Student instructions (one per line)",width=26).pack(side="left",anchor="n")
        self.result_instructions=tk.Text(self.result_instructions_row,height=3,wrap="word",font=("Segoe UI",9));self.result_instructions.pack(side="left",fill="x",expand=True)
        self.portal_is_official_gov=tk.BooleanVar(value=False)
        ttk.Checkbutton(self.platform_rows["portalDescription"],text="Government portal (confirm before selecting)",variable=self.portal_is_official_gov).pack(side="left",padx=6)
        # Keep the publishing controls above the expanding editor so they remain
        # visible on smaller laptop displays and with Windows display scaling.
        actions=ttk.Frame(root); actions.pack(fill="x",pady=(0,7))
        ttk.Button(actions,text="New item in this lesson",command=self._new).pack(side="left",padx=3)
        ttk.Button(actions,text="Reset current item…",command=self._reset_current_item).pack(side="left",padx=3)
        ttk.Button(actions,text="Save Draft",command=self._save_draft).pack(side="left",padx=3)
        ttk.Button(actions,text="Save to Cloud",command=self._save_cloud_draft).pack(side="left",padx=3)
        ttk.Button(actions,text="Update in D1 (Admin)",command=self._save_to_d1).pack(side="left",padx=3)
        ttk.Button(actions,text="Preview in website renderer",command=self._preview).pack(side="left",padx=3)
        self.mcq_bank_button=ttk.Button(actions,text="MCQ bank for this lesson…",command=self._open_mcq_manager)
        self.mcq_bank_button.pack(side="left",padx=3)
        ttk.Button(actions,text="Publish · Create GitHub PR",style="Publish.TButton",
                   command=self._publish).pack(side="right",padx=3)
        editor=ttk.Panedwindow(root,orient="horizontal"); editor.pack(fill="both",expand=True,pady=(0,7))
        left=ttk.Labelframe(editor,text="3 · Lesson content — write here",padding=7); right=ttk.Labelframe(editor,text="Optional metadata (advanced — usually leave unchanged)",padding=7)
        self.content_frame=left
        self.editor_pane=editor; self.advanced_pane=right; self.show_advanced=tk.BooleanVar(value=False)
        editor.add(left,weight=1)
        self.editor_tabs=ttk.Notebook(left)
        self.editor_tabs.pack(fill="both",expand=True)
        # Markdown + LaTeX is the primary authoring surface. Visual blocks are
        # deliberately secondary and never replace the source unless the user
        # explicitly switches to that tab and edits the blocks.
        self.source_tab=ttk.Frame(self.editor_tabs,padding=4)
        self.blocks_tab=ttk.Frame(self.editor_tabs,padding=4)
        self.editor_tabs.add(self.source_tab,text="Markdown + LaTeX Source")
        self.editor_tabs.add(self.blocks_tab,text="Visual content order (optional)")
        self.editor_tabs.select(self.source_tab)
        self.block_editor=OrderedBlockEditor(
            self.blocks_tab,
            on_blocks_changed=self._on_blocks_changed,
            extracted_media_dir=ROOT/"web/public/images/editor-content",
            repo_root=ROOT,
        )
        self.block_editor.pack(fill="both",expand=True)
        bar=ttk.Frame(self.source_tab); bar.pack(fill="x",pady=(0,2))
        ttk.Label(self.source_tab,text="Recommended: write directly in Markdown + LaTeX. Use the Visual tab only when you prefer adding and moving separate content blocks.",foreground="#475569",wraplength=820).pack(anchor="w",pady=(0,5))
        self.advanced_toggle=ttk.Button(bar,text="Optional metadata ▸",command=self._toggle_advanced)
        self.advanced_toggle.pack(side="right",padx=2)
        ttk.Button(bar,text="Templates…",command=self._insert_template_dialog).pack(side="right",padx=2)
        ttk.Button(bar,text="Expand writing area…",command=self._open_expanded_markdown_editor).pack(side="right",padx=2)
        for label,text in [("H2","\n## Heading\n"),("Bold","**text**"),("Italic","*text*"),("Equation","\n$$\nx = y\n$$\n"),("Table","\n| Column | Value |\n|---|---|\n| Item | Text |\n"),("Code","\n```c\nint main(void) { return 0; }\n```\n"),("Bullets","\n- Item one\n- Item two\n"),("Numbered","\n1. First\n2. Second\n")]: ttk.Button(bar,text=label,command=lambda t=text:self._insert(t)).pack(side="left",padx=2)
        media_bar=ttk.Frame(self.source_tab); media_bar.pack(fill="x",pady=(0,5))
        ttk.Label(media_bar,text="Insert at text cursor:",foreground="#555").pack(anchor="w",pady=(2,3))
        self.media_insert_buttons=[]
        media_files_row=ttk.Frame(media_bar); media_files_row.pack(fill="x",pady=(0,2))
        media_links_row=ttk.Frame(media_bar); media_links_row.pack(fill="x")
        for index, (label, action_name) in enumerate(MEDIA_TOOLBAR_ACTIONS):
            row = media_files_row if index < 5 else media_links_row
            button=ttk.Button(row,text=label,command=getattr(self,action_name)); button.pack(side="left",padx=(0,4),pady=1); self.media_insert_buttons.append(button)
        self.body_hint=ttk.Label(self.source_tab,text="Write in reading order. Text and media stay in that sequence.",foreground="#555",wraplength=690)
        self.body_hint.pack(anchor="w",pady=(0,4))
        ttk.Label(self.source_tab,text="Editable writing area — click inside the large box below and type or paste Markdown / LaTeX.",foreground="#176B3A").pack(anchor="w",pady=(0,4))
        self.media_preview_frame=ttk.Frame(self.source_tab)
        self.media_preview_image=ttk.Label(self.media_preview_frame,text="No image selected",width=22,anchor="center",relief="solid")
        self.media_preview_image.pack(side="left",padx=(0,8),ipadx=5,ipady=3)
        self.media_preview_text=ttk.Label(self.media_preview_frame,text="Image previews appear here after upload. PDFs are shown in the website-renderer preview.",foreground="#555",wraplength=470,justify="left")
        self.media_preview_text.pack(side="left",fill="x",expand=True)
        self.media_preview_photo=None
        self.body_editor_frame=ttk.Frame(self.source_tab, height=360)
        self.body_editor_frame.pack(fill="both",expand=True)
        self.body_editor_frame.pack_propagate(False)
        self.body_scroll=ttk.Scrollbar(self.body_editor_frame,orient="vertical")
        self.body=tk.Text(
            self.body_editor_frame, wrap="word", undo=True, font=("Segoe UI",11),
            padx=12, pady=10, height=20, relief="solid", borderwidth=1,
            highlightthickness=1, highlightbackground="#94A3B8",
            insertbackground="#1D1D1F", yscrollcommand=self.body_scroll.set,
        )
        self.body_scroll.configure(command=self.body.yview)
        self.body_scroll.pack(side="right",fill="y")
        self.body.pack(side="left",fill="both",expand=True)
        self.editor_tabs.bind("<<NotebookTabChanged>>",self._on_editor_tab_changed)
        # Start in the text-first editor; Visual content order is optional.
        self.editor_tabs.select(self.source_tab)
        self._syncing_editor=False
        self.body.bind("<FocusIn>", lambda _event: self._set_media_target(self.body))
        self.body.bind("<FocusOut>", lambda _event: self._remember_media_cursor(self.body))
        self.media_target = self.body
        self.body.mark_set("studio_media_cursor", "insert")
        self.body.mark_gravity("studio_media_cursor", "right")
        self.fields=tk.Text(right,wrap="none",undo=True,font=("Consolas",9),padx=8,pady=8); self.fields.pack(fill="both",expand=True)
        ttk.Label(right,text="Optional technical metadata in JSON. Most authors should leave this panel closed. It controls marks, difficulty, model-paper structure and CSIT resource type. The CSIT author defaults to NEB Notes Nepal; there is no required instructor field in this composer. The optional author value is content attribution only; it is not an instructor account or permission setting. This is not where you write lesson text.",wraplength=430,foreground="#555",justify="left").pack(anchor="w",pady=(5,0))
        ttk.Label(root,textvariable=self.status,foreground="#255F39",wraplength=1200).pack(anchor="w",pady=(8,0))
        for var in (self.title_var,self.summary_var,self.question_var,self.date_ad,self.topic,self.subtopic,self.notice_audience_var,self.notice_source_var,self.notice_source_url_var,*self.metadata_vars.values(),self.portal_is_official_gov): var.trace_add("write",lambda *_:self._queue_autosave())
        self.body.bind("<KeyRelease>",lambda _e:self._queue_autosave())
        self.body.bind("<Control-s>",lambda _e:(self._save_draft(),"break")[1])
        self.body.bind("<Control-Shift-e>",lambda _e:(self._open_expanded_markdown_editor(),"break")[1])
        self.result_instructions.bind("<KeyRelease>",lambda _e:self._queue_autosave())
        self.fields.bind("<KeyRelease>",lambda _e:(self._queue_autosave(),self._sync_metadata_controls(),self._refresh_content_type_ui()))
        self.protocol("WM_DELETE_WINDOW",self._close)
        self._refresh_content_type_ui()

    def _refresh_content_type_ui(self):
        """Show only the controls relevant to the currently selected content type."""
        if hasattr(self, "mcq_bank_button"):
            self.mcq_bank_button.configure(
                state="normal" if self.programme.get().startswith("School") else "disabled"
            )
        is_school = self.programme.get().startswith("School")
        kind=CONTENT_TYPES.get(self.content_label.get(), "")
        if hasattr(self, "chapter_package_button"):
            self.chapter_package_button.configure(state="normal" if is_school else "disabled")
        if hasattr(self, "bulk_qa_button"):
            self.bulk_qa_button.configure(state="normal" if is_school else "disabled")
        try:
            current_fields=self._read_fields()
        except Exception:
            # Fail closed for assignment records: malformed metadata must never
            # allow an attachment to be inserted into a body that may be dropped.
            current_fields=None
        flags=content_type_ui_flags(kind,current_fields)
        for button in getattr(self,"media_insert_buttons",[]):
            button.configure(state="normal" if flags["show_media"] else "disabled")
        if flags["show_curriculum_location"]:
            if not self.location_frame.winfo_manager():
                self.location_frame.pack(fill="x",pady=(0,7),before=self.content_type_row)
        else:
            self.location_frame.pack_forget()
        if flags["show_prompt"]:
            self.prompt_row.pack(fill="x",pady=(6,0))
        else:
            self.prompt_row.pack_forget()
            if getattr(self, "media_target", None) is self.question_entry:
                self.media_target=self.body
        if flags["show_date"]:
            self.date_row.pack(fill="x",pady=(6,0))
        else:
            self.date_row.pack_forget()
        if kind == "notice":
            self.notice_audience_row.pack(fill="x",pady=(6,0))
            self.notice_source_row.pack(fill="x",pady=(6,0))
        else:
            self.notice_audience_row.pack_forget()
            self.notice_source_row.pack_forget()
        if kind == "school-notes":
            title="Chapter / topic notes"
            hint="Chapter Notes is a free-form document. Keep theory, definitions, theorems, worked question-and-answer pairs, derivations, numericals and examples together here in reading order. Insert images/GIFs, video links/files, PDFs, PowerPoint slides and Word files at the cursor. Publishing keeps the complete document as one Chapter Notes item. Use Paste Q&A bank once only when you deliberately want separate question records."
        elif kind in {"school-question", "school-numerical", "school-important"}:
            title="Answer / worked solution"
            hint="Use this type when you want a question to become its own website question record. Paste Q&A bank once can preview each full answer, copy formatted Markdown, append it to Chapter Notes, or deliberately create separate question records. MCQs remain in the secure separate manager."
        elif kind == "school-assignment":
            title="Assignment instructions / solution"
            hint="Use Advanced fields → subQuestions for multiple parts. The Question / prompt and this content box are used for a single-part assignment."
        elif kind == "school-model-paper":
            title="Model paper (structured questions)"
            hint="Model papers are entered in Advanced fields → sections[].questions. A separate answer/content box is not required."
        elif kind == "bachelor-resource":
            title="Course resource content"
            hint="Choose the official semester, course and unit above. Course ID is filled from the verified TU B.Sc. CSIT registry automatically — do not type or invent an ID. Keep the complete unit notes, short/long questions, numerical workings, derivations and solutions together in this one Chapter Notes body using Markdown headings. Use the separate MCQ manager only for MCQs."
        elif kind == "notice":
            title="Notice details"
            hint="Enter the notice text in reading order. Notices are public; use Intended audience to label Everyone, Students, Teachers, Parents or School staff. Insert posters, inline images, PDFs, slide decks and videos where the caret is placed."
        elif kind == "result":
            title="Result details (optional)"
            hint="Result instructions and grading information belong in Advanced fields. A separate answer box is not required."
        elif kind == "calendar-event":
            title="Event description"
            hint="Enter a description here or provide a Summary above. Complete the event dates and source in Advanced fields."
        else:
            title="Academic content"
            hint="Enter the content for the selected record type."
        self.content_frame.configure(text="3 · " + title + " (Markdown + LaTeX)")
        self.body_hint.configure(text=hint)
        self._refresh_platform_form(kind)

    def _refresh_platform_form(self,kind: str):
        self.platform_fields_frame.pack_forget()
        for row in self.platform_rows.values():row.pack_forget()
        self.result_instructions_row.pack_forget()
        if kind=="result":
            self.platform_fields_frame.configure(text="Result details")
            keys=("examination","grade","academicYearBS","academicYearAD","publicationStatus","gradingSystemSummary","portalName","portalUrl","portalDescription","ivrNumber")
            self.platform_fields_frame.pack(fill="x",pady=(6,0))
            for key in keys:self.platform_rows[key].pack(fill="x",pady=2)
            self.result_instructions_row.pack(fill="x",pady=2)
        elif kind=="calendar-event":
            self.platform_fields_frame.configure(text="Calendar event details · source and verification are optional")
            keys=("category","applicableGrade","scope","status","officialSource","sourceUrl","lastVerifiedDate","startTime","endTime","endDate","location")
            self.platform_fields_frame.pack(fill="x",pady=(6,0))
            for key in keys:self.platform_rows[key].pack(fill="x",pady=2)

    def _sync_metadata_controls(self):
        try:fields=self._read_fields()
        except Exception:return
        for key,variable in self.metadata_vars.items():
            if key in {"portalName","portalUrl","portalDescription"}:continue
            variable.set(str(fields.get(key,"")))
        portals=fields.get("officialPortals",[])
        portal=portals[0] if isinstance(portals,list) and portals and isinstance(portals[0],dict) else {}
        self.metadata_vars["portalName"].set(str(portal.get("name","")))
        self.metadata_vars["portalUrl"].set(str(portal.get("url","")))
        self.metadata_vars["portalDescription"].set(str(portal.get("description","")))
        self.portal_is_official_gov.set(bool(portal.get("isOfficialGov",False)))
        self.metadata_vars["endDate"].set(str(fields.get("endDateInput",fields.get("endDate",""))))
        self.result_instructions.delete("1.0","end")
        instructions=fields.get("instructions",[])
        if isinstance(instructions,list):self.result_instructions.insert("1.0","\n".join(str(x) for x in instructions))

    def _programme_changed(self):
        selected_programme = self.programme.get()
        if selected_programme.startswith("IOE"):
            self.status.set("IOE/BCE options are intentionally disabled: no verified programme curriculum is registered in this repository.")
            self.programme.set("School Grades 6–12")
            selected_programme = self.programme.get()

        # A direct programme change must not leave a School question bound to a CSIT unit
        # (or vice versa). Save the previous draft with its captured old context first.
        if not self.suppress_autosave and self.active_context:
            requested_label = compatible_content_label(selected_programme, self.content_label.get())
            if requested_label != self.content_label.get() or (
                selected_programme.startswith("School") and self.active_context.get("programme") == "csit"
            ) or (selected_programme.startswith("TU B.Sc. CSIT") and self.active_context.get("programme") == "school"):
                previous_context = self.active_context
                if not self._persist_before_selection_change(
                    content_label=self.active_content_label,
                    context=previous_context,
                ):
                    self._restore_curriculum_selection(previous_context)
                    return
                self._clear_for_new_selection()

        compatible_label = compatible_content_label(selected_programme, self.content_label.get())
        if compatible_label != self.content_label.get():
            self.content_label.set(compatible_label)
            self.active_content_label = compatible_label
            self._default_fields()
            self._refresh_content_type_ui()

        self.school_frame.pack_forget(); self.bach_frame.pack_forget(); self.topic_frame.pack_forget()
        self.active_context = None
        if selected_programme.startswith("School"):
            self.school_frame.pack(fill="x",pady=(8,0)); self.topic_frame.pack(fill="x",pady=(5,0)); self._change_grade()
        else:
            self.bach_frame.pack(fill="x",pady=(8,0)); self.topic_frame.pack(fill="x",pady=(5,0)); self._change_semester()

    def _change_grade(self):
        grade_value = str(self.grade.get())
        # Grades 6–10 have basic-level subjects, not higher-secondary streams.
        if grade_value in {"6", "7", "8", "9", "10"}:
            self.stream_var.set("general")
            self.school_stream_box["values"] = ["general"]
        else:
            self.school_stream_box["values"] = ["all", "general", "science", "management", "humanities", "education", "law"]
            if self.stream_var.get() == "general":
                self.stream_var.set("all")
        rows = filter_school_subjects_by_grade(self.subjects, grade_value, self.stream_var.get())
        self.subject_map={f"{x.get('name')} ({x.get('code',x.get('id'))})":x for x in rows}; vals=list(self.subject_map)
        self.sbox["values"]=vals; self.subject.set(vals[0] if vals else ""); self._change_subject()
    def _change_subject(self):
        self.topic.set(""); self.subtopic.set("")
        s=self.subject_map.get(self.subject.get()); rows=sorted([x for x in self.chapters if s and x.get("subjectId")==s.get("id")],key=lambda x:(x.get("number",999),x.get("lessonNumber",999),x.get("title","")))
        self.chapter_map={f"{x.get('lessonNumber') or x.get('number') or i}. {x.get('title')}":x for i,x in enumerate(rows,1)}; vals=list(self.chapter_map)
        self.chbox["values"]=vals; self.chapter.set(vals[0] if vals else ""); self._context_changed()
    def _change_semester(self):
        rows=[x for x in self.courses if int(x.get("semesterNumber",0))==int(self.semester.get())]
        self.course_map={f"{x.get('courseCode')} — {x.get('title')}":x for x in rows}; vals=list(self.course_map)
        self.cbox["values"]=vals; self.course.set(vals[0] if vals else ""); self._change_course()
    def _change_course(self):
        self.topic.set(""); self.subtopic.set("")
        c=self.course_map.get(self.course.get()); units=(c or {}).get("units",[])
        self.unit_map={f"Unit {u.get('unitNumber')} — {u.get('title')}":u for u in units}; vals=list(self.unit_map)
        self.ubox["values"]=vals; self.unit.set(vals[0] if vals else ""); self._context_changed()
    def _chapter_selected(self):
        self.topic.set(""); self.subtopic.set("")
        self._context_changed()

    def _unit_selected(self):
        self.topic.set(""); self.subtopic.set("")
        self._context_changed()

    def _refresh_topic_options(self, row: dict | None) -> None:
        values = (row or {}).get("topics", [])
        if not isinstance(values, list): values = []
        values = [str(x) for x in values if isinstance(x, (str, int, float)) and str(x).strip()]
        self.topic_map = {value: value for value in values}
        self.topic_box["values"] = values
        if self.topic.get() and self.topic.get() not in values:
            # Preserve explicitly authored topics, but distinguish them from catalogue-listed topics.
            return

    def _toggle_advanced(self):
        if self.show_advanced.get():
            self.editor_pane.forget(self.advanced_pane)
            self.show_advanced.set(False)
            self.advanced_toggle.configure(text="Optional metadata ▸")
        else:
            self.editor_pane.add(self.advanced_pane,weight=1)
            self.show_advanced.set(True)
            self.advanced_toggle.configure(text="Optional metadata ▾")

    def _show_workspace(self, name: str):
        for panel in (self.home_panel, self.study_workspace, self.diagnostics_panel, self.settings_panel):
            panel.pack_forget()
        if name == "home":
            self._refresh_home_status()
            self.home_panel.pack(fill="both", expand=True)
            self.status.set("Home · real project, sync, draft and update status")
        elif name == "diagnostics":
            self.diagnostics_panel.pack(fill="both", expand=True)
            self.diagnostics_panel.run_checks()
            self.status.set("Diagnostics · connection, manifest and media checks")
        elif name == "settings":
            self.settings_panel.pack(fill="both", expand=True)
            self.status.set("Settings and Updates · refresh website structure or check Studio updates")
        else:
            self.study_workspace.pack(fill="both", expand=True)

    def _home_quick_navigate(self, target: str):
        if target == "study":
            self._show_workspace("study")
        elif target == "mcqs":
            self._open_mcq_manager()
        elif target == "notices":
            self._open_calendar_manager()
        elif target == "media":
            self._open_media_library()
        elif target == "preview":
            self._preview()
        elif target == "publish":
            self._publish()

    def _refresh_home_status(self):
        gh_session = check_github_connection()
        gh_ok = gh_session.connected
        gh_msg = f"{gh_session.username} ({gh_session.repo})" if gh_ok else (gh_session.error or "No token")
        web_ok, _code, web_msg = check_live_website(self.admin_client.base_url)
        manifest = load_local_manifest(ROOT)
        draft_files = [p for p in DRAFT_ROOT.glob("*.json") if p.name not in ("recovery.json", "publishing-history.json")] if DRAFT_ROOT.is_dir() else []
        recent_lines: list[str] = []
        failed_count = 0
        history_file = DRAFT_ROOT / "publishing-history.json"
        if history_file.is_file():
            try:
                rows = json.loads(history_file.read_text(encoding="utf-8"))
                if isinstance(rows, list):
                    failed_count = sum(1 for r in rows if isinstance(r, dict) and r.get("status") == "failed")
                    for r in reversed(rows[-8:]):
                        if isinstance(r, dict):
                            recent_lines.append(f"{r.get('timestamp', '')} · {r.get('status', 'unknown').upper()} · {r.get('title', r.get('id', ''))}")
            except Exception:
                pass
        self.home_panel.refresh({
            "studio_version": read_installed_version(STUDIO_DIR),
            "github": f"Connected ({gh_msg})" if gh_ok else f"Not connected ({gh_msg})",
            "website": web_msg if web_ok else f"Unreachable ({web_msg})",
            "structure": f"Up to date ({len(manifest.get('subjects', []))} subjects, {len(manifest.get('chapters', []))} chapters)" if manifest else "Not synchronized yet",
            "unsaved": "Autosave active in local draft storage",
            "drafts": f"{len(draft_files)} local draft(s)",
            "updates": "Use Settings and Updates -> Check for Updates",
            "failures": f"{failed_count} failed operation(s) in history" if failed_count else "0 failed operations",
            "recent_activity": recent_lines,
        })

    def _on_structure_refreshed(self):
        self.school_catalog = load_school_catalog(ROOT)
        self.subjects = self.school_catalog["subjects"]
        self.chapters = self.school_catalog["chapters"]
        self.courses = load_courses(ROOT)
        self._programme_changed()
        self.status.set("Website structure refreshed from repository registries.")

    def _on_blocks_changed(self, blocks: list[dict]):
        if self._syncing_editor:
            return
        self._syncing_editor = True
        try:
            md = blocks_to_markdown(blocks)
            self.body.delete("1.0", "end")
            self.body.insert("1.0", md)
            self._queue_autosave()
        finally:
            self._syncing_editor = False

    def _on_editor_tab_changed(self, _event=None):
        if self._syncing_editor:
            return
        self._syncing_editor = True
        try:
            selected_widget = self.editor_tabs.nametowidget(self.editor_tabs.select())
            if selected_widget is self.blocks_tab:
                # Remember the exact source and the parsed block baseline.
                # Merely viewing Visual content order must never rewrite Markdown
                # (for example, turning a numbered chapter heading into a list).
                source = self.body.get("1.0", "end-1c")
                self.block_editor.load_from_markdown(source)
                self._visual_source_snapshot = source
                self._visual_blocks_baseline = json.dumps(
                    self.block_editor.blocks, ensure_ascii=False, sort_keys=True
                )
            elif getattr(self, "_visual_blocks_baseline", None) is not None:
                # Commit the active detail editor before comparing. If no block
                # changed, restore the exact original Markdown instead of its
                # parser/serializer approximation. If blocks changed, serialize
                # the edited order. An empty canvas cannot erase existing source.
                self.block_editor._commit_current_detail(silent=True)
                source = getattr(self, "_visual_source_snapshot", "")
                current_blocks = json.dumps(
                    self.block_editor.blocks, ensure_ascii=False, sort_keys=True
                )
                if current_blocks == self._visual_blocks_baseline:
                    md = source
                else:
                    md = self.block_editor.to_markdown()
                if md or not source.strip():
                    self.body.delete("1.0", "end")
                    self.body.insert("1.0", md)
                self._visual_source_snapshot = None
                self._visual_blocks_baseline = None
        finally:
            self._syncing_editor = False

    def _navigate(self, destination: str):
        self._show_workspace("study")
        if destination in {"notice", "calendar", "result"}:
            label={"notice":"Notice / announcement","calendar":"Academic calendar event","result":"Examination result information"}[destination]
            self.content_label.set(label);self._type_changed()
            self.status.set(f"Creating or editing {label.lower()} · platform destination selected")
        elif destination == "school":
            self.programme.set("School Grades 6–12");self.content_label.set("Chapter notes")
            self._programme_changed();self._type_changed();self.status.set("School content · choose grade, subject and chapter")
        elif destination == "bachelor":
            self.programme.set("TU B.Sc. CSIT");self.content_label.set("Bachelor course resource")
            self._programme_changed();self._type_changed();self.status.set("Bachelor / CSIT content · choose semester, course and unit")
        elif destination == "create":
            self.status.set("Create content · select a content type and destination, then write in reading order")
        else:
            self.status.set("Dashboard · your draft autosaves privately on this computer")

    def _insert_template_dialog(self):
        templates = sorted(TEMPLATES_DIR.glob("*.md")) if TEMPLATES_DIR.is_dir() else []
        if not templates:
            messagebox.showinfo("No templates found", f"No starter templates were found in:\n{TEMPLATES_DIR}", parent=self)
            return
        window = tk.Toplevel(self); window.title("Insert starter template"); window.geometry("460x420"); window.transient(self)
        frame = ttk.Frame(window, padding=12); frame.pack(fill="both", expand=True)
        ttk.Label(frame, text="Starter content templates", font=("Segoe UI", 12, "bold")).pack(anchor="w")
        ttk.Label(
            frame,
            text=(
                "Templates are starter text only. Choose the Content type and lesson first. "
                "The selected template is inserted at the text cursor; it does not create a record or publish. "
                "Replace placeholders. For real MCQs use “MCQ bank for this lesson…”; the school-mcq template is only a text starter."
            ),
            foreground="#64748B", wraplength=420, justify="left",
        ).pack(anchor="w", pady=(2, 8))
        listbox = tk.Listbox(frame, exportselection=False, font=("Segoe UI", 9))
        scroll = ttk.Scrollbar(frame, orient="vertical", command=listbox.yview)
        listbox.configure(yscrollcommand=scroll.set)
        listbox.pack(side="left", fill="both", expand=True); scroll.pack(side="right", fill="y")
        categories = {
            "school": "School · Grades 6–12",
            "bachelor": "TU B.Sc. CSIT",
            "calendar": "Academic Calendar",
            "notice": "Notices",
            "result": "Results",
        }
        template_map = []
        for template in templates:
            category, _, name = template.stem.partition("-")
            display = f"{categories.get(category, category.title())} · {name.replace('-', ' ').title()}"
            listbox.insert("end", display)
            template_map.append(template)
        def apply_selected():
            sel = listbox.curselection()
            if not sel:
                return
            chosen = template_map[sel[0]]
            self._insert("\n" + chosen.read_text(encoding="utf-8") + "\n")
            self.status.set(f"Inserted template: {chosen.stem}")
            window.destroy()
        ttk.Button(window, text="Insert selected template", style="Publish.TButton", command=apply_selected).pack(pady=8)

    def _open_site_library(self):
        SiteLibraryWindow(self, self.sync_client, self.admin_client, self.media_client, self.subjects, self.chapters, self.courses, self._open_synced_record)

    def _open_mcq_manager(self, initial_context: dict | None = None):
        """Open the School MCQ editor at the exact selected Grade/Stream/Subject/Chapter."""
        try:
            context = dict(initial_context or self._context())
            if context.get("programme") != "school":
                raise ValueError("The School MCQ bank requires a Grades 6–12 lesson.")
        except Exception as exc:
            messagebox.showinfo("Choose a lesson first", str(exc), parent=self)
            return
        if not self._persist_before_selection_change(
            content_label=self.active_content_label,
            context=self.active_context or context,
        ):
            return
        SchoolMcqManagerWindow(
            self, ROOT, self.sync_client, self.admin_client,
            self._ensure_cloud_store, self.subjects, self.chapters,
            preview_callback=self._preview_draft,
            initial_context=context,
        )

    def _open_csit_mcq_manager(self, initial_context: dict | None = None):
        """Open a dedicated CSIT MCQ queue for one verified course and unit."""
        try:
            context = dict(initial_context or self._context())
            if context.get("programme") != "csit":
                raise ValueError("Choose a TU B.Sc. CSIT Course and Unit first.")
            course = next((row for row in self.courses if row.get("id") == context.get("courseId")), None)
            unit = next((row for row in (course or {}).get("units", []) if row.get("id") == context.get("unitId")), None)
            if not course or not unit:
                raise ValueError("The selected Course/Unit is not present in the verified CSIT curriculum registry.")
        except Exception as exc:
            messagebox.showinfo("Choose a verified CSIT unit", str(exc), parent=self)
            return
        if not self._persist_before_selection_change(
            content_label=self.active_content_label,
            context=self.active_context or context,
        ):
            return
        CsitMcqManagerWindow(
            self,
            course=course,
            unit=unit,
            context=context,
            get_cloud_store=self._ensure_cloud_store,
            on_publish=self._publish_csit_mcqs,
            preview_callback=self._preview_draft,
        )

    def _publish_csit_mcqs(self, questions: list[dict], context: dict) -> dict | None:
        """Create a reviewable public-content PR containing secure, server-graded CSIT MCQs."""
        if not questions:
            raise ValueError("Add at least one MCQ before publishing.")
        course = next((row for row in self.courses if row.get("id") == context.get("courseId")), None)
        unit = next((row for row in (course or {}).get("units", []) if row.get("id") == context.get("unitId")), None)
        if not course or not unit:
            raise ValueError("The selected Course/Unit is no longer in the verified CSIT curriculum.")
        draft = {
            "schemaVersion": 2,
            "id": "draft-csit-mcq-" + uuid.uuid4().hex[:12],
            "contentType": "bachelor-resource",
            "contentLabel": "Bachelor course resource",
            "title": f"{course.get('courseCode')} Unit {unit.get('unitNumber')} MCQ Practice",
            "summary": f"Practice MCQs for {course.get('courseCode')} · Unit {unit.get('unitNumber')}: {unit.get('title')}",
            "question": "",
            "body": "",
            "fields": {
                "resourceType": "mcqs",
                "questions": questions,
                "attachments": [],
                "author": "NEB Notes Nepal",
            },
            "context": context,
            "status": "draft",
            "createdAt": now_iso(),
            "updatedAt": now_iso(),
        }
        DRAFT_ROOT.mkdir(parents=True, exist_ok=True)
        atomic_json(DRAFT_ROOT / (draft["id"] + ".json"), draft)
        atomic_json(DRAFT_ROOT / "recovery.json", draft)
        review = publication_review_summary(draft, self.courses, self.school)
        if not messagebox.askyesno(
            "Publish CSIT MCQs for students",
            "This creates a reviewable GitHub PR for the exact CSIT Course/Unit. "
            "The questions will become public only after the PR is reviewed, merged and deployed.\n\n"
            + review + "\n\nCreate the PR?",
            parent=self,
        ):
            return None
        result = publish_draft(draft, ROOT, auto_merge_after_checks=False)
        self._record_publication(draft, result)
        self.status.set(f"CSIT MCQ PR #{result.get('pr_number')} created for {course.get('courseCode')} Unit {unit.get('unitNumber')}.")
        return result

    def _open_csit_manager(self):
        CsitManagerWindow(self, ROOT, self.admin_client, self.courses)

    def _open_calendar_manager(self):
        CalendarNoticesWindow(self, self.admin_client, lambda sys_name, val: convert_repository_date(ROOT, sys_name, val))

    def _open_synced_record(self, item: dict, record: dict):
        # Preserve any prior draft separately; a website record ID is not a local draft ID.
        if not self._persist_before_selection_change(
            content_label=self.active_content_label or self.content_label.get(),
            context=self.active_context,
        ):
            return
        self.current_id = None
        self.last_loaded = None
        adapter = SourceRecordAdapter.from_fetched(item, record)
        self.active_adapter = adapter
        orig = adapter.original_snapshot
        self.active_record_meta = {
            "source": adapter.source,
            "id": adapter.record_id,
            "version": int(orig.get("version") or 1),
            "contentType": adapter.content_type,
        }
        self.record_source_var.set(
            f"Source: {adapter.source} · ID: {adapter.record_id} · v{self.active_record_meta['version']} · Save route: {adapter.save_route}"
        )
        title = str(orig.get("title") or orig.get("questionText") or adapter.record_id or "")
        summary = str(orig.get("summary") or "")
        self.title_var.set(title[:200])
        self.summary_var.set(summary[:800])
        self.question_var.set(str(orig.get("questionText") or ""))
        self.body.delete("1.0", "end")
        self.body.insert("1.0", adapter.display_text())
        self.status.set(f"Opened {adapter.source} record '{adapter.record_id}' (immutable snapshot retained)")

    def _save_to_d1(self):
        if self.active_adapter:
            route = self.active_adapter.save_route
            if route == "static-pr":
                message = (
                    f"Record '{self.active_adapter.record_id}' comes from {self.active_adapter.source} repository content. "
                    "The generic D1 save is blocked to prevent creating a duplicate. Use the dedicated source manager "
                    "and a reviewed GitHub PR for this registry, or leave it unchanged."
                )
            elif route == "read-only":
                message = (
                    f"Record '{self.active_adapter.record_id}' comes from {self.active_adapter.source} and is read-only "
                    "in this Studio. It will not be copied into D1."
                )
            elif route == "calendar-events":
                message = "Calendar records must be edited in the dedicated Academic Calendar manager, not the generic D1 editor."
            elif route not in {"site-content", "bachelor-resources"}:
                message = f"Unsupported save route '{route}'. No data was written."
            else:
                message = ""
            if message:
                messagebox.showerror("Source-specific save blocked", message, parent=self)
                return
        if not self.admin_client.connected and not prompt_admin_token(self, self.admin_client, self.media_client):
            return
        try:
            draft = self._draft_data()
            scope = "csit" if (self.active_adapter and self.active_adapter.save_route == "bachelor-resources") else "school"
            uploaded_body, uploaded_atts = upload_staged_media_to_d1(
                draft["body"], repo_root=ROOT, media_client=self.media_client, scope=scope,
            )
            draft["body"] = uploaded_body
            if self.active_adapter and self.active_adapter.save_route == "bachelor-resources":
                payload = self.active_adapter.build_bachelor_payload(
                    title=draft["title"], summary=draft["summary"], content=draft["body"],
                )
                res = self.admin_client.save_bachelor_resource(payload)
                saved = res.get("resource") or res
            elif self.active_adapter and self.active_adapter.save_route == "site-content":
                blocks, atts = build_ordered_blocks_from_markdown(draft["body"])
                if uploaded_atts:
                    atts = uploaded_atts
                payload = self.active_adapter.build_site_content_payload(
                    title=draft["title"], summary=draft["summary"], body=draft["body"],
                    blocks=blocks or None, attachments=atts or None,
                )
                res = self.admin_client.save_site_content(payload)
                saved = res.get("item") or {}
            else:
                bundle = build_admin_panel_payload(draft)
                if uploaded_atts:
                    bundle["payload"]["attachments"] = uploaded_atts
                res = self.admin_client.save_site_content(dict(bundle["payload"]))
                saved = res.get("item") or {}
            self.active_record_meta["version"] = int(saved.get("version") or self.active_record_meta.get("version") or 1)
            self.status.set(f"Saved to D1 ({saved.get('id', '')} · v{self.active_record_meta['version']})")
            messagebox.showinfo("Saved to Website D1", f"Record '{saved.get('title', '')}' saved (v{self.active_record_meta['version']}).", parent=self)
        except AdminApiError as exc:
            if exc.status == 409:
                messagebox.showerror("Version Conflict (HTTP 409)", f"{exc}\n\nReload from Site Library before saving.", parent=self)
            else:
                messagebox.showerror("D1 Save Failed", str(exc), parent=self)
        except Exception as exc:
            messagebox.showerror("D1 Save Failed", str(exc), parent=self)

    def _ensure_cloud_store(self) -> GitHubDraftStore:
        if self.cloud_disconnected:
            raise CloudDraftError("Cloud session is disconnected. Click 'Reconnect GitHub' in Settings.")
        if self.cloud_store is not None:
            return self.cloud_store
        token, source = get_github_token_secure()
        if not token:
            self.cloud_status_var.set("Cloud: Not connected")
            raise CloudDraftError("GitHub CLI authentication not found. Run `gh auth login` first.")
        session = check_github_connection(REPO, token)
        if not session.connected:
            self.cloud_status_var.set("Cloud: Auth error")
            raise CloudDraftError(session.error or "Unable to verify GitHub connection.")
        self.cloud_store = GitHubDraftStore(token=token, repo=REPO, branch="python-studio-drafts")
        self.cloud_status_var.set(f"Cloud: @{session.username} ({source})\nBranch: python-studio-drafts")
        return self.cloud_store

    def _save_cloud_draft(self):
        try:
            store = self._ensure_cloud_store()
            draft = self._draft_data(allow_invalid_fields=True)
            if not draft_has_authored_content(draft):
                raise ValueError("Add lesson text, a question, an answer or structured content before saving to cloud.")
            try:
                result = store.create_or_save_draft(draft, expected_sha=self.cloud_sha)
            except ConcurrentEditError as conflict:
                if messagebox.askyesno(
                    "Concurrent cloud edit detected",
                    f"{conflict}\n\nLoad the latest remote version instead? (Cancel to keep your local edits)",
                    parent=self,
                ) and conflict.remote_draft:
                    self._load_draft(conflict.remote_draft)
                    self.cloud_sha = conflict.remote_sha
                    self.status.set("Loaded latest remote cloud version.")
                return
            self.cloud_sha = result["sha"]
            self.current_id = result["draft"]["id"]
            self.status.set(f"Saved to GitHub cloud (python-studio-drafts · rev {result['revision']})")
            messagebox.showinfo(
                "Saved to GitHub Cloud",
                f"Draft '{result['draft']['title'] or result['draft']['id']}' was saved remotely.\n\n"
                f"Branch: {result['branch']}\nRevision: {result['revision']}\nSHA: {result['sha'][:12]}",
                parent=self,
            )
        except Exception as exc:
            self.status.set(f"Cloud save failed (not saved remotely): {exc}")
            messagebox.showerror("Cloud save failed", str(exc), parent=self)

    def _open_cloud_drafts(self):
        try:
            store = self._ensure_cloud_store()
        except Exception as exc:
            messagebox.showerror("Cloud Drafts unavailable", str(exc), parent=self)
            return
        window = tk.Toplevel(self); window.title("Cloud Drafts & Revisions (GitHub python-studio-drafts)"); window.geometry("860x540"); window.transient(self)
        frame = ttk.Frame(window, padding=12); frame.pack(fill="both", expand=True)
        top = ttk.Frame(frame); top.pack(fill="x", pady=(0, 8))
        query_var = tk.StringVar()
        show_arch_var = tk.BooleanVar(value=False)
        ttk.Label(top, text="Search:").pack(side="left")
        ttk.Entry(top, textvariable=query_var, width=36).pack(side="left", padx=6)
        ttk.Checkbutton(top, text="Include archived", variable=show_arch_var).pack(side="left", padx=6)
        tree = ttk.Treeview(frame, columns=("type", "status", "rev", "updated"), show="tree headings", height=15)
        tree.heading("#0", text="Title"); tree.heading("type", text="Type"); tree.heading("status", text="Status"); tree.heading("rev", text="Rev"); tree.heading("updated", text="Updated")
        tree.column("#0", width=290); tree.column("type", width=130); tree.column("status", width=85); tree.column("rev", width=50); tree.column("updated", width=165)
        tree.pack(fill="both", expand=True)
        def refresh():
            tree.delete(*tree.get_children())
            for item in store.list_drafts(query=query_var.get(), include_archived=show_arch_var.get()):
                tree.insert("", "end", iid=item["id"], text=item.get("title", "Untitled"),
                            values=(item.get("contentType", ""), item.get("status", "draft"), item.get("revision", 1), item.get("updatedAt", "")))
        ttk.Button(top, text="Refresh", command=refresh).pack(side="right")
        query_var.trace_add("write", lambda *_: refresh())
        show_arch_var.trace_add("write", lambda *_: refresh())
        refresh()
        btns = ttk.Frame(frame); btns.pack(fill="x", pady=(8, 0))
        def sel_id():
            s = tree.selection()
            return s[0] if s else None
        def open_cloud():
            did = sel_id()
            if not did: return
            d, sha = store.get_draft(did)
            self._load_draft(d)
            self.cloud_sha = sha
            self.status.set(f"Loaded cloud draft '{d.get('title', did)}' (rev {d.get('revision', 1)})")
            window.destroy()
        def archive_or_restore():
            did = sel_id()
            if not did: return
            d, sha = store.get_draft(did)
            if d.get("status") == "archived":
                store.restore_draft(did, expected_sha=sha)
            else:
                store.archive_draft(did, expected_sha=sha)
            refresh()
        def view_revisions():
            did = sel_id()
            if not did: return
            revs = store.list_revisions(did)
            if not revs:
                messagebox.showinfo("No revisions", "No revision snapshots found for this draft.", parent=window)
                return
            rw = tk.Toplevel(window); rw.title(f"Revisions · {did}"); rw.geometry("560x380"); rw.transient(window)
            lb = tk.Listbox(rw, font=("Segoe UI", 9)); lb.pack(fill="both", expand=True, padx=10, pady=10)
            for r in revs: lb.insert("end", r["name"])
            def restore_rev():
                sel = lb.curselection()
                if not sel: return
                res = store.restore_revision(did, revs[sel[0]]["path"])
                self._load_draft(res["draft"])
                self.cloud_sha = res["sha"]
                messagebox.showinfo("Revision restored", f"Restored revision as rev {res['revision']}.", parent=rw)
                rw.destroy(); window.destroy()
            ttk.Button(rw, text="Restore selected revision", style="Publish.TButton", command=restore_rev).pack(pady=(0, 10))
        ttk.Button(btns, text="Open / Edit", style="Publish.TButton", command=open_cloud).pack(side="left")
        ttk.Button(btns, text="Archive / Restore", command=archive_or_restore).pack(side="left", padx=6)
        ttk.Button(btns, text="Version History…", command=view_revisions).pack(side="left")

    def _open_cloud_media(self):
        window = tk.Toplevel(self); window.title("Cloud Media Library (/api/admin/media · D1)"); window.geometry("820x540"); window.transient(self)
        frame = ttk.Frame(window, padding=12); frame.pack(fill="both", expand=True)
        ttk.Label(frame, text="NEB Notes D1 Managed Media Library", font=("Segoe UI", 14, "bold")).pack(anchor="w")
        ttk.Label(frame, text="Backed by Cloudflare D1 MEDIA_DB (20 MiB max per file). Tokens stay in memory only.", foreground="#475569").pack(anchor="w", pady=(2, 8))
        conn_row = ttk.Frame(frame); conn_row.pack(fill="x", pady=(0, 8))
        token_status = tk.StringVar(value="Connected (in-memory token)" if self.media_client.connected else "Not connected (set Admin token)")
        ttk.Label(conn_row, textvariable=token_status).pack(side="left")
        def set_token():
            if prompt_admin_token(window, self.admin_client, self.media_client):
                token_status.set("Connected (in-memory token)")
                refresh_media()
        def clear_token():
            self.media_client.disconnect()
            self.admin_client.disconnect()
            token_status.set("Disconnected")
            tree.delete(*tree.get_children())
        ttk.Button(conn_row, text="Disconnect", command=clear_token).pack(side="right", padx=4)
        ttk.Button(conn_row, text="Connect Admin Token…", command=set_token).pack(side="right")
        search_row = ttk.Frame(frame); search_row.pack(fill="x", pady=(0, 6))
        q_var = tk.StringVar()
        ttk.Label(search_row, text="Search:").pack(side="left")
        ttk.Entry(search_row, textvariable=q_var, width=36).pack(side="left", padx=6)
        tree = ttk.Treeview(frame, columns=("kind", "size", "url"), show="tree headings", height=14)
        tree.heading("#0", text="File"); tree.heading("kind", text="Kind"); tree.heading("size", text="Size"); tree.heading("url", text="URL")
        tree.pack(fill="both", expand=True)
        loaded_assets: list[dict] = []
        def refresh_media():
            if not self.media_client.connected:
                return
            try:
                res = self.media_client.list_media(q_var.get())
                loaded_assets[:] = res.get("assets", [])
                tree.delete(*tree.get_children())
                for idx, a in enumerate(loaded_assets):
                    tree.insert("", "end", iid=str(idx), text=a.get("label", ""), values=(a.get("kind", ""), f"{a.get('size', 0):,} B", a.get("url", "")))
            except Exception as exc:
                messagebox.showerror("Media fetch failed", str(exc), parent=window)
        ttk.Button(search_row, text="Refresh", command=refresh_media).pack(side="right")
        q_var.trace_add("write", lambda *_: refresh_media())
        if self.media_client.connected:
            refresh_media()
        act = ttk.Frame(frame); act.pack(fill="x", pady=(8, 0))
        def upload_new():
            if not self.media_client.connected:
                messagebox.showwarning("Token required", "Connect your Admin Firebase ID token first.", parent=window)
                return
            fp = filedialog.askopenfilename(title="Select media file to upload (<= 20 MiB)", parent=window)
            if not fp: return
            try:
                res = self.media_client.upload_media(Path(fp), existing_assets=loaded_assets)
                if res.get("duplicate"):
                    messagebox.showinfo("Possible duplicate (filename & size)", "A file with the same filename and byte size already exists in your D1 media library.", parent=window)
                else:
                    messagebox.showinfo("Uploaded to D1 Media", f"Uploaded: {res.get('attachment', {}).get('url', '')}", parent=window)
                refresh_media()
            except Exception as exc:
                messagebox.showerror("Upload failed", str(exc), parent=window)
        def delete_selected():
            sel = tree.selection()
            if not sel: return
            asset = loaded_assets[int(sel[0])]
            key = asset.get("storageKey", "")
            if not key: return
            if not messagebox.askyesno("Delete D1 media", f"Delete '{asset.get('label', key)}' from D1 media storage?", parent=window):
                return
            try:
                self.media_client.delete_media(key)
                refresh_media()
            except Exception as exc:
                messagebox.showerror("Delete failed", str(exc), parent=window)
        def insert_selected():
            sel = tree.selection()
            if not sel: return
            asset = loaded_assets[int(sel[0])]
            url = asset.get("url", "")
            kind = asset.get("kind", "document")
            label = asset.get("label", "attachment")
            token = f"![{label}]({url})" if kind == "image" else f"@[{ 'pdf' if kind == 'pdf' else 'video' if kind == 'video' else 'docx' }]({url}|{label})"
            self._insert_media(f"\n\n{token}\n\n")
            window.destroy()
        ttk.Button(act, text="Upload File to D1…", command=upload_new).pack(side="left")
        ttk.Button(act, text="Delete Selected", command=delete_selected).pack(side="left", padx=6)
        ttk.Button(act, text="Insert Selected at Cursor", style="Publish.TButton", command=insert_selected).pack(side="right")

    def _open_settings(self):
        window = tk.Toplevel(self); window.title("Content Studio settings"); window.geometry("660x420"); window.transient(self)
        frame = ttk.Frame(window, padding=14); frame.pack(fill="both", expand=True)
        ttk.Label(frame, text="Cloud & Local Studio Settings", font=("Segoe UI", 13, "bold")).pack(anchor="w")

        ttk.Label(frame, text="GitHub Cloud Drafts (python-studio-drafts branch):", foreground="#475569").pack(anchor="w", pady=(10, 2))
        gh_row = ttk.Frame(frame); gh_row.pack(fill="x", pady=(0, 8))
        ttk.Label(gh_row, textvariable=self.cloud_status_var).pack(side="left")
        def reconnect_gh():
            self.cloud_disconnected = False
            self.cloud_store = None
            try:
                self._ensure_cloud_store()
            except Exception as exc:
                messagebox.showerror("GitHub connection failed", str(exc), parent=window)
        def disconnect_gh():
            self.cloud_disconnected = True
            self.cloud_store = None
            self.media_client.disconnect()
            self.cloud_status_var.set("Cloud: Disconnected")
        ttk.Button(gh_row, text="Disconnect Session", command=disconnect_gh).pack(side="right", padx=4)
        ttk.Button(gh_row, text="Check / Connect GitHub", command=reconnect_gh).pack(side="right")

        ttk.Separator(frame).pack(fill="x", pady=8)
        ttk.Label(frame, text="Active local drafts folder (optional offline cache):", foreground="#475569").pack(anchor="w", pady=(4, 2))
        path_var = tk.StringVar(value=str(DRAFT_ROOT))
        ttk.Entry(frame, textvariable=path_var, state="readonly").pack(fill="x", pady=(0, 8))
        btn_row = ttk.Frame(frame); btn_row.pack(fill="x", pady=(0, 12))
        def choose_folder():
            chosen = filedialog.askdirectory(title="Select local drafts folder", initialdir=str(DRAFT_ROOT), parent=window)
            if chosen:
                updated = save_draft_root_setting(Path(chosen))
                path_var.set(str(updated))
                self.status.set(f"Drafts folder updated: {updated}")
        def reset_folder():
            updated = save_draft_root_setting(None)
            path_var.set(str(updated))
            self.status.set(f"Drafts folder reset to default: {updated}")
        ttk.Button(btn_row, text="Select Drafts Folder…", command=choose_folder).pack(side="left", padx=(0, 6))
        ttk.Button(btn_row, text="Reset to Studio Default", command=reset_folder).pack(side="left")
        ttk.Separator(frame).pack(fill="x", pady=8)
        ttk.Label(
            frame,
            text="Publishing creates a dedicated GitHub branch and Pull Request against master.\nThe Studio never pushes directly to master or deploys production automatically.\nUse 'Export Package…' to generate Admin Panel import files.",
            foreground="#475569", justify="left", wraplength=620
        ).pack(anchor="w")
        ttk.Button(frame, text="Close", command=window.destroy).pack(anchor="e", pady=(12, 0))

    def _open_media_library(self):
        public_root=(ROOT/"web/public").resolve()
        folders=[public_root/"images"/"notes",public_root/"images"/"csit",public_root/"images"/"editor-content",
                 public_root/"documents"/"editor-content",public_root/"videos"/"editor-content",public_root/"notices"]
        allowed={".png",".jpg",".jpeg",".webp",".gif",".pdf",".pptx",".docx",".mp4",".webm"}
        assets=[]
        for folder in folders:
            if folder.is_dir():
                for item in folder.rglob("*"):
                    try:
                        resolved=item.resolve();resolved.relative_to(public_root)
                        if item.is_file() and item.suffix.lower() in allowed:assets.append(resolved)
                    except (OSError,ValueError):continue
        assets=sorted(set(assets),key=lambda p:(p.suffix.lower(),p.name.casefold()))[:2000]
        window=tk.Toplevel(self);window.title("Media library · NEB Notes Nepal");window.geometry("760x530");window.transient(self)
        frame=ttk.Frame(window,padding=14);frame.pack(fill="both",expand=True)
        ttk.Label(frame,text="Managed public media",font=("Segoe UI",15,"bold")).pack(anchor="w")
        ttk.Label(frame,text=f"{len(assets)} supported assets · existing files are never deleted here",foreground="#64748B").pack(anchor="w",pady=(2,10))
        split=ttk.Panedwindow(frame,orient="horizontal");split.pack(fill="both",expand=True)
        listing_frame=ttk.Frame(split);detail_frame=ttk.Frame(split,padding=(12,0,0,0));split.add(listing_frame,weight=3);split.add(detail_frame,weight=2)
        listing=tk.Listbox(listing_frame,exportselection=False,font=("Segoe UI",9));scroll=ttk.Scrollbar(listing_frame,orient="vertical",command=listing.yview);listing.configure(yscrollcommand=scroll.set)
        listing.pack(side="left",fill="both",expand=True);scroll.pack(side="right",fill="y")
        for asset in assets:listing.insert("end",f"{asset.name} · {asset.suffix[1:].upper()} · {asset.stat().st_size:,} bytes")
        detail=tk.StringVar(value="Select an asset to inspect its managed URL.")
        ttk.Label(detail_frame,textvariable=detail,wraplength=230,justify="left").pack(anchor="w",fill="x")
        def selected_asset():
            indices=listing.curselection();return assets[indices[0]] if indices else None
        def show_selected(_event=None):
            asset=selected_asset()
            if asset:detail.set(f"{asset.name}\n\nType: {asset.suffix[1:].upper()}\nSize: {asset.stat().st_size:,} bytes\n\n/{asset.relative_to(public_root).as_posix()}")
        listing.bind("<<ListboxSelect>>",show_selected)
        def insert_selected():
            asset=selected_asset()
            if not asset:return
            try:
                url="/"+asset.relative_to(public_root).as_posix();ext=asset.suffix.lower()
                if ext in {".png",".jpg",".jpeg",".webp",".gif"}:
                    validate_image(asset);alt=simpledialog.askstring("Alternative text","Describe this image for students:",initialvalue=asset.stem,parent=window)
                    if not alt:return
                    token=f"![{alt.replace(']', '')}]({url})"
                elif ext==".pdf":validate_pdf(asset);token=f"@[pdf]({url}|{asset.stem.replace(')', '')})"
                elif ext==".pptx":validate_powerpoint(asset);token=f"@[slides]({url}|{asset.stem.replace(')', '')})"
                elif ext==".docx":validate_word_document(asset);token=f"@[docx]({url}|{asset.stem.replace(')', '')})"
                else:validate_video(asset);token=f"@[video]({url}|{asset.stem.replace(')', '')})"
                self._insert_media("\n\n"+token+"\n\n");self.status.set("Reused existing asset · inserted at the current text cursor");window.destroy()
            except Exception as exc:messagebox.showerror("Asset unavailable",str(exc),parent=window)
        actions=ttk.Frame(frame);actions.pack(fill="x",pady=(10,0))
        ttk.Button(actions,text="Insert selected at cursor",style="Publish.TButton",command=insert_selected).pack(side="right")

    def _record_publication(self,draft: dict,result: dict):
        DRAFT_ROOT.mkdir(parents=True,exist_ok=True);path=DRAFT_ROOT/"publishing-history.json"
        try:payload=json.loads(path.read_text(encoding="utf-8")) if path.is_file() else {"items":[]}
        except (OSError,ValueError):payload={"items":[]}
        rows=payload.get("items",[]) if isinstance(payload,dict) else []
        if not isinstance(rows,list):rows=[]
        rows.insert(0,{"createdAt":now_iso(),"title":draft.get("title",""),"contentType":draft.get("contentType",""),
                       "branch":result.get("branch",""),"commit":result.get("commit",""),"prNumber":result.get("pr_number"),
                       "prUrl":result.get("pr_url"),"status":result.get("state","open")})
        atomic_json(path,{"items":rows[:200]})

    def _open_publishing_history(self):
        path=DRAFT_ROOT/"publishing-history.json"
        try:
            payload=json.loads(path.read_text(encoding="utf-8")) if path.is_file() else {"items":[]}
            rows=payload.get("items",[]) if isinstance(payload,dict) else []
        except (OSError,ValueError):rows=[]
        if not isinstance(rows,list):rows=[]
        window=tk.Toplevel(self);window.title("Publishing history");window.geometry("760x470");window.transient(self)
        frame=ttk.Frame(window,padding=14);frame.pack(fill="both",expand=True)
        ttk.Label(frame,text="GitHub publication history",font=("Segoe UI",15,"bold")).pack(anchor="w")
        ttk.Label(frame,text="A local record of Pull Requests created by this Studio. Nothing here merges or deploys content.",foreground="#64748B").pack(anchor="w",pady=(2,10))
        tree=ttk.Treeview(frame,columns=("type","created","status"),show="tree headings",selectmode="browse")
        tree.heading("#0",text="Content / pull request");tree.heading("type",text="Type");tree.heading("created",text="Created");tree.heading("status",text="Status")
        tree.column("#0",width=310);tree.column("type",width=150);tree.column("created",width=175);tree.column("status",width=90);tree.pack(fill="both",expand=True)
        for i,row in enumerate(rows):tree.insert("","end",iid=str(i),text=f"{row.get('title','Untitled')} · #{row.get('prNumber','?')}",values=(row.get("contentType",""),row.get("createdAt",""),row.get("status","open")))
        def open_selected():
            selection=tree.selection()
            if selection:
                url=rows[int(selection[0])].get("prUrl")
                if isinstance(url,str) and url.startswith("https://github.com/"):webbrowser.open(url)
        ttk.Button(frame,text="Open selected PR",command=open_selected).pack(anchor="e",pady=(8,0))

    def _context(self):
        if self.programme.get().startswith("School"):
            s=self.subject_map.get(self.subject.get()); ch=self.chapter_map.get(self.chapter.get())
            if not s or not ch: raise ValueError("Select a valid grade, subject and chapter")
            self._refresh_topic_options(ch)
            ctx={"programme":"school","grade":self.grade.get(),"subjectId":s["id"],"chapterId":ch["id"],"subjectName":s.get("name"),"chapterTitle":ch.get("title"),"stream":s.get("stream")}
            for k in ("unitNumber","unitTitle","lessonNumber","lessonTitle","section","categoryTitle"):
                if ch.get(k) is not None: ctx[k]=ch[k]
        else:
            c=self.course_map.get(self.course.get()); u=self.unit_map.get(self.unit.get())
            if not c or not u: raise ValueError("Select a valid CSIT semester, course and unit")
            self._refresh_topic_options(u)
            ctx={"programme":"csit","courseId":c["id"],"courseCode":c["courseCode"],"courseTitle":c["title"],"semesterNumber":int(c["semesterNumber"]),"unitId":u["id"],"unitNumber":int(u["unitNumber"]),"unitTitle":u["title"],"label":f"TU B.Sc. CSIT / Semester {c['semesterNumber']} / {c['courseCode']} / Unit {u['unitNumber']}"}
        if self.topic.get().strip():
            ctx["topicTitle"] = self.topic.get().strip()
            ctx["topicIsCurriculumListed"] = self.topic.get().strip() in self.topic_map
        if self.subtopic.get().strip(): ctx["subtopicTitle"] = self.subtopic.get().strip()
        ctx.setdefault("label",f"Grade {ctx.get('grade')} / {ctx.get('subjectName')} / {ctx.get('chapterTitle')}")
        return ctx

    def _snapshot_matches_local_draft(self, data: dict) -> bool:
        """Check whether this exact editor state is already durably autosaved locally."""
        if not isinstance(data, dict) or not data.get("id"):
            return False
        keys = (
            "id", "contentType", "contentLabel", "title", "summary", "question",
            "body", "fields", "fieldsText", "context", "dateInput", "dateSystem",
            "sourcePath",
        )
        candidates = (DRAFT_ROOT / (str(data["id"]) + ".json"), DRAFT_ROOT / "recovery.json")
        for candidate in candidates:
            try:
                saved = json.loads(candidate.read_text(encoding="utf-8"))
            except (OSError, ValueError, TypeError):
                continue
            if isinstance(saved, dict) and all(saved.get(key) == data.get(key) for key in keys):
                return True
        return False

    def _persist_before_selection_change(self, content_label: str | None = None, context: dict | None = None) -> bool:
        """Persist the current editor snapshot before switching; False prevents a destructive switch."""
        if self.suppress_autosave:
            return True
        pending = getattr(self, "autosave_job", None)
        if pending:
            try:
                self.after_cancel(pending)
            except tk.TclError:
                pass
            self.autosave_job = None

        data = None
        try:
            data = self._draft_data(
                context_override=context,
                content_label_override=content_label or self.active_content_label,
                allow_invalid_fields=True,
            )
            if not draft_has_authored_content(data):
                return True
            DRAFT_ROOT.mkdir(parents=True, exist_ok=True)
            # The item-specific file is the primary source of truth.
            atomic_json(DRAFT_ROOT / (data["id"] + ".json"), data)
            self.current_id = data["id"]
        except Exception as exc:
            # Autosave may already have written this exact item moments before a
            # transient file-lock or antivirus error affected the final flush.
            if data and self._snapshot_matches_local_draft(data):
                self.current_id = data.get("id")
                self.status.set("Current item was already autosaved locally; continuing safely.")
                return True
            self.status.set("Previous lesson item could not be saved; selection was not changed: " + str(exc))
            messagebox.showerror(
                "Current item not saved",
                "Python Studio could not verify a saved copy of the item you are editing. "
                "The editor remains open and your text is still visible. Close other apps that may be locking the Drafts folder, "
                "then retry.\n\n" + str(exc),
                parent=self,
            )
            return False

        # recovery.json is only a secondary convenience snapshot. The item
        # file is already safe; a secondary snapshot error must not block a
        # valid switch or make the user believe the primary item was lost.
        try:
            atomic_json(DRAFT_ROOT / "recovery.json", data)
        except Exception as exc:
            self.status.set("Item saved; recovery snapshot could not be refreshed: " + str(exc))
        return True

    def _restore_curriculum_selection(self, context: dict | None) -> None:
        """Restore the visible Grade/Subject/Chapter or Semester/Course/Unit after a failed save."""
        if not isinstance(context, dict):
            return
        previous_suppression = self.suppress_autosave
        self.suppress_autosave = True
        try:
            if context.get("programme") == "school":
                self.programme.set("School Grades 6–12")
                self._programme_changed()
                self.grade.set(str(context.get("grade") or "6"))
                if context.get("stream"):
                    self.stream_var.set(str(context.get("stream")))
                self._change_grade()
                subject_label = next(
                    (label for label, row in self.subject_map.items() if row.get("id") == context.get("subjectId")),
                    None,
                )
                if subject_label:
                    self.subject.set(subject_label)
                    self._change_subject()
                chapter_label = next(
                    (label for label, row in self.chapter_map.items() if row.get("id") == context.get("chapterId")),
                    None,
                )
                if chapter_label:
                    self.chapter.set(chapter_label)
                self.topic.set(str(context.get("topicTitle") or ""))
                self.subtopic.set(str(context.get("subtopicTitle") or ""))
            elif context.get("programme") == "csit":
                self.programme.set("TU B.Sc. CSIT")
                self.semester.set(str(context.get("semesterNumber") or "1"))
                self._programme_changed()
                course_label = next(
                    (label for label, row in self.course_map.items() if row.get("id") == context.get("courseId")),
                    None,
                )
                if course_label:
                    self.course.set(course_label)
                    self._change_course()
                unit_label = next(
                    (label for label, row in self.unit_map.items() if row.get("id") == context.get("unitId")),
                    None,
                )
                if unit_label:
                    self.unit.set(unit_label)
                self.topic.set(str(context.get("topicTitle") or ""))
                self.subtopic.set(str(context.get("subtopicTitle") or ""))
            self.active_context = self._context()
        except Exception as exc:
            self.status.set("Could not restore the previous curriculum selection: " + str(exc))
        finally:
            self.suppress_autosave = previous_suppression

    def _clear_for_new_selection(self):
        """Clear the outgoing editor after it was safely saved, before changing programme."""
        self._clear_editor_preserving_location(self.content_label.get(), None)
        self.active_context = None

    def _clear_media_preview(self) -> None:
        """Remove the previous item thumbnail without deleting its inserted media or asset."""
        if not hasattr(self, "media_preview_frame"):
            return
        self.media_preview_frame.pack_forget()
        self.media_preview_photo = None
        self.media_preview_image.configure(image="", text="No image selected", width=22)
        self.media_preview_text.configure(
            text="Image previews appear here after upload. PDFs are shown in the website-renderer preview."
        )

    def _clear_editor_preserving_location(self, content_label: str, context: dict | None):
        """Start an empty item without changing the selected grade/chapter/course."""
        self.current_id = None
        self.last_loaded = None
        self.active_adapter = None
        if hasattr(self, "record_source_var"):
            self.record_source_var.set("Source: New local draft")
        self._clear_media_preview()
        self.title_var.set("")
        self.summary_var.set("")
        self.question_var.set("")
        self.body.delete("1.0", "end")
        self.date_ad.set("")
        self.content_label.set(content_label)
        self.active_content_label = content_label
        self.active_context = context
        self._default_fields()
        self._refresh_content_type_ui()
        if CONTENT_TYPES.get(content_label) == "school-notes" and isinstance(context, dict):
            self.title_var.set(context.get("chapterTitle") or context.get("unitTitle") or "")

    def _matching_workspace_draft(self, content_label: str, context: dict | None):
        """Find the newest local draft for this exact lesson and content type."""
        kind = CONTENT_TYPES.get(content_label, "")
        if not kind or not DRAFT_ROOT.is_dir():
            return None
        drafts = []
        for path in DRAFT_ROOT.glob("*.json"):
            if path.name in {"recovery.json", "publishing-history.json"}:
                continue
            try:
                payload = json.loads(path.read_text(encoding="utf-8"))
            except (OSError, ValueError):
                continue
            if isinstance(payload, dict):
                drafts.append(payload)
        return find_matching_workspace_draft(
            drafts,
            content_type=kind,
            content_label=content_label,
            context=context,
        )

    def _restore_workspace_draft(self, content_label: str, context: dict | None, *, reason: str):
        """Restore the latest matching draft, or prepare a blank item in the same lesson."""
        if getattr(self, "_restoring_workspace_draft", False):
            return
        self._restoring_workspace_draft = True
        try:
            existing = self._matching_workspace_draft(content_label, context)
            if existing:
                restored = dict(existing)
                # The outgoing item was already saved before the switch. Clear its
                # identity so _load_draft cannot autosave its text under the incoming type.
                self.current_id = None
                self.last_loaded = None
                self.active_adapter = None
                # Upgrade only the in-memory label so the selected editor choice is
                # shown correctly; the saved legacy file is never rewritten in place.
                restored["contentLabel"] = content_label
                self._load_draft(restored)
                self.status.set(
                    f"Restored saved {content_label.lower()} for this lesson · "
                    "your other content types remain separate."
                )
            else:
                self._clear_editor_preserving_location(content_label, context)
                self.status.set(
                    f"No saved {content_label.lower()} exists for this lesson yet. "
                    "A new item is ready; other lesson drafts are unchanged."
                )
        finally:
            self._restoring_workspace_draft = False

    def _context_changed(self):
        current_label = self.content_label.get()
        current_kind = CONTENT_TYPES.get(current_label, "")
        if not (current_kind.startswith("school-") or current_kind == "bachelor-resource"):
            return
        try:
            new_context = self._context()
        except Exception:
            return
        if self.suppress_autosave:
            self.active_context = new_context
            return

        old_context = self.active_context
        if old_context is None:
            self.active_context = new_context
            if not self.current_id and not getattr(self, "_restoring_workspace_draft", False):
                self._restore_workspace_draft(current_label, new_context, reason="curriculum selected")
            return

        if not contexts_match_for_lesson(old_context, new_context):
            if not self._persist_before_selection_change(
                content_label=self.active_content_label or current_label,
                context=old_context,
            ):
                self._restore_curriculum_selection(old_context)
                return
            self.active_context = new_context
            self._restore_workspace_draft(current_label, new_context, reason="lesson changed")
            return

        self.active_context = new_context
        if current_kind == "school-notes" and not self.title_var.get().strip():
            self.title_var.set(new_context.get("chapterTitle") or new_context.get("unitTitle") or "")

    def _type_changed(self):
        new_label = self.content_label.get()
        old_label = self.active_content_label or new_label
        if new_label == old_label:
            self._refresh_content_type_ui()
            return

        # MCQs are a lesson-linked bank, not ordinary long-answer records.
        # Selecting this content type opens the dedicated options/answer editor
        # already bound to the current Grade/Stream/Subject/Chapter or CSIT Unit.
        # The outgoing notes/question draft is saved first, then the selector is
        # returned to its previous content type so no existing editor data is lost.
        if new_label == MCQ_CONTENT_LABEL:
            try:
                launch_context = dict(self.active_context or self._context())
            except Exception as exc:
                self.content_label.set(old_label)
                self.active_content_label = old_label
                self._refresh_content_type_ui()
                messagebox.showinfo("Choose a lesson first", str(exc), parent=self)
                return
            if not self._persist_before_selection_change(
                content_label=old_label,
                context=launch_context,
            ):
                self.content_label.set(old_label)
                self.active_content_label = old_label
                self._refresh_content_type_ui()
                return
            self.content_label.set(old_label)
            self.active_content_label = old_label
            self.active_context = launch_context
            self._refresh_content_type_ui()
            if launch_context.get("programme") == "school":
                self.after_idle(lambda ctx=launch_context: self._open_mcq_manager(initial_context=ctx))
            elif launch_context.get("programme") == "csit":
                self.after_idle(lambda ctx=launch_context: self._open_csit_mcq_manager(initial_context=ctx))
            else:
                messagebox.showinfo("Choose a study programme", "Select a School lesson or TU B.Sc. CSIT Course/Unit before creating MCQs.", parent=self)
            return

        old_context = self.active_context
        if not self._persist_before_selection_change(content_label=old_label, context=old_context):
            self.suppress_autosave = True
            try:
                self.content_label.set(old_label)
                self.active_content_label = old_label
            finally:
                self.suppress_autosave = False
            self._refresh_content_type_ui()
            return

        # Switching programme may rebuild the selectors. Suppress the intermediate
        # callbacks so they cannot autosave a half-selected destination.
        previous_suppression = self.suppress_autosave
        self.suppress_autosave = True
        try:
            new_kind = CONTENT_TYPES[new_label]
            if new_kind.startswith("school-") and not self.programme.get().startswith("School"):
                self.programme.set("School Grades 6–12")
                self._programme_changed()
            elif new_kind == "bachelor-resource" and not self.programme.get().startswith("TU B.Sc. CSIT"):
                self.programme.set("TU B.Sc. CSIT")
                self._programme_changed()
        finally:
            self.suppress_autosave = previous_suppression

        if new_kind.startswith("school-") or new_kind == "bachelor-resource":
            try:
                new_context = self._context()
            except Exception:
                new_context = self.active_context
        else:
            new_context = {"programme": "platform", "label": "NEB Notes Nepal platform registry"}

        self.active_context = new_context
        self.active_content_label = new_label
        self._restore_workspace_draft(new_label, new_context, reason="content type changed")
    def _default_fields(self):
        kind=CONTENT_TYPES[self.content_label.get()]
        defaults={
          "school-notes":{"definitions":[],"formulas":[],"stepByStepExamples":[],"quickRevisionPoints":[],"commonMistakesToAvoid":[],"keyGlossary":[],"sourceReferences":[]},
          "school-question":{"type":question_type_for_label(self.content_label.get()),"difficulty":"medium","marks":5,"givenData":[],"intermediateSteps":[],"finalAnswer":"","sourceReferences":[]},
          "school-numerical":{"type":question_type_for_label(self.content_label.get()),"difficulty":"medium","marks":5,"givenData":[],"toCalculateOrProve":"","relevantFormula":"","intermediateSteps":[],"finalAnswer":"","unit":"","sourceReferences":[]},
          "school-important":{"category":"high_priority","frequencyLabel":"Editorial priority","importanceRating":3,"defensibleBasis":"Curriculum-aligned and exam-relevant","marks":5,"solutionSummary":"","keyPointsNeededForFullMarks":[],"sourceReferences":[]},
          "school-assignment":{"assignmentNumber":1,"totalMarks":10,"suggestedDurationMinutes":30,"subQuestions":[],"sourceReferences":[]},
          "school-model-paper":{"examinationType":"practice_model_set","academicYear":"2083","fullMarks":75,"passMarks":27,"timeAllowedHours":3,"specificationGridNotes":"","sections":[{"sectionName":"Section A","instructions":"Answer all questions.","totalMarks":75,"questions":[]}]},
          "bachelor-resource":{"resourceType":"notes","questions":[],"attachments":[],"author":"NEB Notes Nepal"},
          "notice":{"slug":"new-notice","category":"NEB Notices","publishedAtBS":"","publishedAtAD":"","publishedAtISO":"","audience":"everyone","pinned":False,"status":"active","image":"","attachmentUrl":""},
          "result":{"examination":"NEB Grade 12","grade":"12","academicYearBS":"2083","academicYearAD":"2026","publicationStatus":"Awaited","publishedDateBS":"","publishedDateAD":"","officialPortals":[],"smsInstructions":[],"instructions":[],"gradingSystemSummary":""},
          "calendar-event":{"category":"Academic Deadlines","applicableGrade":"All","scope":"Nationwide","dateBS":"","dateAD":"","isoDate":"","monthBS":1,"yearBS":2083,"status":"Tentative","verificationStatus":"unverified","description":""},
          "school-mcq-draft":{"options":[{"key":"A","text":""},{"key":"B","text":""},{"key":"C","text":""},{"key":"D","text":""}],"correctOptionKey":"A","mcqExplanation":""}
        }
        self.fields.delete("1.0","end"); self.fields.insert("1.0",json.dumps(defaults[kind],ensure_ascii=False,indent=2))
        if kind == "notice": self.notice_audience_var.set("everyone"); self.notice_source_var.set(""); self.notice_source_url_var.set("")
        self._sync_metadata_controls()
        if kind=="school-mcq-draft": self.status.set("Legacy private MCQ draft. Use MCQ bank for this chapter to manage MCQs.")

    def _open_expanded_markdown_editor(self):
        """Open a larger, resizable Markdown + LaTeX editor without losing source."""
        window = tk.Toplevel(self)
        window.title("Expanded writing area — Markdown + LaTeX")
        fit_window_to_screen(window, 1180, 820, min_width=700, min_height=480)
        window.transient(self)
        shell = ttk.Frame(window, padding=10)
        shell.pack(fill="both", expand=True)
        ttk.Label(shell, text="Write the full lesson here. Markdown, LaTeX, tables and media tokens are preserved.", foreground="#475569").pack(anchor="w", pady=(0, 6))
        editor_frame = ttk.Frame(shell)
        editor_frame.pack(fill="both", expand=True)
        editor_scroll = ttk.Scrollbar(editor_frame, orient="vertical")
        editor = tk.Text(editor_frame, wrap="word", undo=True, font=("Segoe UI", 11), padx=12, pady=10, yscrollcommand=editor_scroll.set)
        editor_scroll.configure(command=editor.yview)
        editor_scroll.pack(side="right", fill="y")
        editor.pack(side="left", fill="both", expand=True)
        editor.insert("1.0", self.body.get("1.0", "end-1c"))
        editor.focus_set()
        actions = ttk.Frame(shell)
        actions.pack(fill="x", pady=(8, 0))
        def save_and_close():
            value = editor.get("1.0", "end-1c")
            self.body.delete("1.0", "end")
            self.body.insert("1.0", value)
            self.body.focus_set()
            self._queue_autosave()
            window.destroy()
        ttk.Button(actions, text="Save writing and close", command=save_and_close).pack(side="left")
        ttk.Button(actions, text="Cancel", command=window.destroy).pack(side="right")
        window.bind("<Control-s>", lambda _event: save_and_close())
        window.protocol("WM_DELETE_WINDOW", save_and_close)
    def _insert(self,text):
        self.body.insert("insert",text)
        self.body.focus_set()
        self._queue_autosave()

    def _set_media_target(self, target):
        self.media_target = target
        self._remember_media_cursor(target)

    def _remember_media_cursor(self, target):
        """Keep a stable insertion point while a toolbar or native dialog has focus."""
        if target is self.body:
            target.mark_set("studio_media_cursor", "insert")
            target.mark_gravity("studio_media_cursor", "right")
        elif target is self.question_entry:
            self.media_cursor = target.index("insert")

    def _insert_media(self,text):
        # Media can be placed at the current question prompt or body caret.
        target = getattr(self, "media_target", None) or self.body
        if target is self.question_entry:
            value = " ".join(text.split())
            cursor = getattr(self, "media_cursor", target.index("insert"))
            target.insert(cursor, value)
            target.icursor(cursor + len(value))
            target.focus_set()
        else:
            # A named Tk mark survives focus changes and native file dialogs. The
            # standard `insert` mark alone can be stale when the user resumes
            # typing after a toolbar command, so insert at the remembered mark
            # and explicitly advance both marks to the end of the new block.
            cursor = self.body.index("studio_media_cursor")
            self.body.insert(cursor, text)
            self.body.mark_set("studio_media_cursor", f"{cursor} + {len(text)} chars")
            self.body.mark_gravity("studio_media_cursor", "right")
            self.body.mark_set("insert", "studio_media_cursor")
            self.body.focus_set()
            self.body.see("insert")
        self._queue_autosave()
    def _write_fields(self, fields: dict) -> None:
        self.fields.delete("1.0", "end")
        self.fields.insert("1.0", json.dumps(fields, ensure_ascii=False, indent=2))
        self._sync_metadata_controls()
        self._queue_autosave()

    def _show_image_preview(self, path: Path, message: str = "Image uploaded and ready for preview.") -> None:
        """Show an actual scaled image preview in the Studio, retaining the Tk image reference."""
        try:
            if PILImage is not None and ImageTk is not None:
                with PILImage.open(path) as source:
                    dimensions = source.size
                    # Downscale before converting; converting a full-resolution image
                    # first can allocate a large RGBA copy and stall the Tk interface.
                    source.thumbnail((190, 112), PILImage.Resampling.LANCZOS)
                    thumb = source.convert("RGBA")
                    photo = ImageTk.PhotoImage(thumb)
            else:
                photo = tk.PhotoImage(file=str(path))
                dimensions = (photo.width(), photo.height())
                factor = max(1, (photo.width() + 189) // 190, (photo.height() + 111) // 112)
                if factor > 1: photo = photo.subsample(factor, factor)
            self.media_preview_photo = photo
            self.media_preview_image.configure(image=photo, text="", width=0)
            self.media_preview_text.configure(text=f"{message}\n{path.name} · {dimensions[0]} × {dimensions[1]} px\nThe original file is preserved; the website uses a content-hash filename.")
            if not self.media_preview_frame.winfo_manager():
                self.media_preview_frame.pack(fill="x",pady=(5,0))
        except Exception as exc:
            self.media_preview_photo = None
            self.media_preview_image.configure(image="", text="Preview unavailable", width=22)
            self.media_preview_text.configure(text=f"Image was copied, but the desktop thumbnail could not be rendered: {exc}. Use ‘Preview in website renderer’ to inspect the actual page rendering.")
            if not self.media_preview_frame.winfo_manager():
                self.media_preview_frame.pack(fill="x",pady=(5,0))

    def _show_document_preview(self, path: Path, url: str, media_label: str) -> None:
        self.media_preview_photo = None
        self.media_preview_image.configure(image="", text=media_label, width=22)
        self.media_preview_text.configure(text=f"{path.name} · {path.stat().st_size:,} bytes\nInserted as {url} at the current text cursor. Use ‘Preview in website renderer’ to inspect its published position.")
        if not self.media_preview_frame.winfo_manager():
            self.media_preview_frame.pack(fill="x",pady=(5,0))

    def _show_pdf_preview(self, path: Path, url: str) -> None:
        self._show_document_preview(path, url, "PDF attached")


    def _add_image(self):
        kind=CONTENT_TYPES[self.content_label.get()]
        if not supports_inline_media(kind,self._read_fields()):
            messagebox.showinfo("Inline media unavailable","This content type publishes structured fields instead of the main reading-order body. Add media to a supported Notes / Notice / resource record, or use the matching structured fields.",parent=self);return
        path=choose_media_file("image")
        if not path:return
        try:
            src=Path(path);validate_image(src);kind=CONTENT_TYPES[self.content_label.get()]
            fields=self._read_fields()
            if kind.startswith("school-"):
                ctx=self._context();prefix=f"/images/notes/{ctx['grade']}/{slug(ctx['subjectId'])}/{slug(ctx['chapterId'])}"
            elif kind=="bachelor-resource":
                ctx=self._context();prefix=f"/images/csit/{ctx['courseCode'].lower()}"
            elif kind=="notice":
                choice = messagebox.askyesnocancel(
                    "Add notice image",
                    "YES — insert the image at the text cursor, in the correct reading position.\n\nNO — use this image as the notice poster at the top.\n\nCANCEL — do not add it.",
                    parent=self
                )
                if choice is None: return
                use_poster = not choice
                prefix="/notices" if use_poster else "/images/editor-content"
            else:
                prefix="/images/editor-content"
            alt=simpledialog.askstring("Alternative text","Describe the educational content in this image:",parent=self)
            if not alt or not alt.strip():return
            dest=ROOT/"web/public"/prefix.lstrip("/")
            dest.mkdir(parents=True,exist_ok=True);digest=sha256_file(src)[:10]
            name=f"{slug(src.stem)[:36]}-{digest}{src.suffix.lower()}";target=dest/name
            if not target.exists(): shutil.copy2(src,target)
            public_url=f"{prefix}/{name}"
            if kind=="notice" and prefix=="/notices":
                fields["image"]=public_url
                self._write_fields(fields)
                self._show_image_preview(target,"Notice poster uploaded and assigned to NoticeItem.image.")
                self.status.set("Notice poster uploaded ✓ · preview available · saved with this draft")
            else:
                self._insert_media(f"\n\n![{alt.strip()}]({public_url})\n\n")
                self._show_image_preview(target,"Image uploaded and inserted at the current content cursor.")
                self.status.set("Image uploaded ✓ · inserted at the current cursor · saved with this draft")
        except Exception as exc:messagebox.showerror("Image not accepted",str(exc),parent=self)

    def _add_pdf(self):
        kind=CONTENT_TYPES[self.content_label.get()]
        if not supports_inline_media(kind,self._read_fields()):
            messagebox.showinfo("PDF insertion unavailable","This record type does not publish the main reading-order body. Insert the PDF into a Notes / Notice / resource record instead.",parent=self);return
        path=choose_media_file("pdf")
        if not path:return
        try:
            src=Path(path);validate_pdf(src);dest=ROOT/"web/public/documents/editor-content";dest.mkdir(parents=True,exist_ok=True)
            name=f"{slug(src.stem)[:36]}-{sha256_file(src)[:10]}.pdf";target=dest/name
            if not target.exists(): shutil.copy2(src,target)
            url="/documents/editor-content/"+name
            if kind in {"bachelor-resource", "notice"}:
                fields=self._read_fields()
                if kind=="bachelor-resource":
                    att=fields.get("attachments",[]);att=list(att) if isinstance(att,list) else []
                    att.append({"label":src.stem,"url":url,"fileType":"application/pdf"});fields["attachments"]=att
                else:
                    fields["attachmentUrl"]=url
                self._write_fields(fields)
            self._insert_media("\n\n@[pdf]("+url+"|"+src.stem.replace(")", "")+")\n\n")
            self._show_pdf_preview(target,url)
            self.status.set("PDF uploaded ✓ · attached to the selected record · website preview available")
        except Exception as exc:messagebox.showerror("PDF not accepted",str(exc),parent=self)
    def _add_slides(self):
        """Insert a validated PowerPoint deck at the current text cursor."""
        kind=CONTENT_TYPES[self.content_label.get()]
        if not supports_inline_media(kind,self._read_fields()):
            messagebox.showinfo("PowerPoint slides unavailable","This record type does not publish the main reading-order body. Insert the slide deck into a Notes / Notice / resource record instead.",parent=self);return
        path=choose_media_file("pptx")
        if not path:return
        try:
            src=Path(path);validate_powerpoint(src)
            dest=ROOT/"web/public/documents/editor-content";dest.mkdir(parents=True,exist_ok=True)
            digest=sha256_file(src)[:10]
            name=f"{slug(src.stem)[:32]}-{digest}.pptx";target=dest/name
            if not target.exists():shutil.copy2(src,target)
            caption=simpledialog.askstring("Slide deck caption","Enter a label for these slides:",initialvalue=src.stem,parent=self) or src.stem
            caption=caption.replace(")", "").replace("\n", " ").strip()
            self._insert_media("\n\n@[slides](/documents/editor-content/"+name+"|"+caption+")\n\n")
            self._show_document_preview(target,"/documents/editor-content/"+name,"PowerPoint slides")
            self.status.set("PowerPoint slides uploaded ✓ · inserted in reading order · included in publishing preflight")
        except Exception as exc:messagebox.showerror("PowerPoint not accepted",str(exc),parent=self)

    def _add_word(self):
        """Validate and insert a macro-free Word document at the active caret."""
        kind=CONTENT_TYPES[self.content_label.get()]
        if not supports_inline_media(kind,self._read_fields()):
            messagebox.showinfo("Word document unavailable","This record type does not publish the reading-order body.",parent=self);return
        path=choose_media_file("docx")
        if not path:return
        try:
            src=Path(path);validate_word_document(src)
            dest=ROOT/"web/public/documents/editor-content";dest.mkdir(parents=True,exist_ok=True)
            digest=sha256_file(src)[:10]
            name=f"{slug(src.stem)[:32]}-{digest}.docx";target=dest/name
            if not target.exists():shutil.copy2(src,target)
            caption=(simpledialog.askstring("Word document caption","Enter a label for this document:",initialvalue=src.stem,parent=self) or src.stem).replace(")", "").replace("\n", " ").strip()
            self._insert_media("\n\n@[docx](/documents/editor-content/"+name+"|"+caption+")\n\n")
            self._show_document_preview(target,"/documents/editor-content/"+name,"Word document")
            self.status.set("Word document validated ✓ · inserted at the current cursor · included in publishing review")
        except Exception as exc:messagebox.showerror("Word document not accepted",str(exc),parent=self)

    def _add_video(self):
        kind=CONTENT_TYPES[self.content_label.get()]
        if not supports_inline_media(kind,self._read_fields()):
            messagebox.showinfo("Video insertion unavailable","This record type does not publish the main reading-order body. Insert the video into a Notes / Notice / resource record instead.",parent=self);return
        raw=simpledialog.askstring("Educational video","Paste a YouTube or Vimeo HTTPS URL:",parent=self)
        if not raw:return
        from urllib.parse import urlparse,parse_qs
        u=urlparse(raw.strip());host=(u.hostname or "").lower();vid=""
        if u.scheme!="https" or u.username or u.password:messagebox.showerror("Invalid video URL","Use a normal HTTPS URL.");return
        if host in ("youtube.com","www.youtube.com","m.youtube.com"):vid=parse_qs(u.query).get("v",[""])[0]
        elif host in ("youtu.be","www.youtu.be"):vid=u.path.strip("/").split("/")[0]
        if vid and re.fullmatch(r"[A-Za-z0-9_-]{11}",vid):url="https://www.youtube.com/watch?v="+vid
        elif host in ("vimeo.com","www.vimeo.com") and re.fullmatch(r"[0-9]{1,20}",u.path.strip("/")):url="https://vimeo.com/"+u.path.strip("/")
        else:messagebox.showerror("Invalid video URL","Only valid YouTube and Vimeo links are supported.");return
        self._insert_media("\n\n@[video]("+url+")\n\n")

    def _add_video_file(self):
        kind=CONTENT_TYPES[self.content_label.get()]
        if not supports_inline_media(kind,self._read_fields()):
            messagebox.showinfo("Video insertion unavailable","This record type does not publish the main reading-order body. Insert the video into a Notes / Notice / resource record instead.",parent=self);return
        path=choose_media_file("video")
        if not path:return
        try:
            src=Path(path);validate_video(src);dest=ROOT/"web/public/videos/editor-content";dest.mkdir(parents=True,exist_ok=True)
            name=f"{slug(src.stem)[:32]}-{sha256_file(src)[:10]}{src.suffix.lower()}";shutil.copy2(src,dest/name)
            caption=simpledialog.askstring("Video caption","Enter a short caption for this video:",initialvalue=src.stem,parent=self) or src.stem
            self._insert_media("\n\n@[video](/videos/editor-content/"+name+"|"+caption.replace(")", "")+")\n\n")
        except Exception as exc:messagebox.showerror("Video not accepted",str(exc),parent=self)

    def _read_fields(self):
        data, _raw = decode_structured_fields(self.fields.get("1.0","end-1c"))
        if CONTENT_TYPES.get(self.content_label.get()) == "notice":
            data["audience"] = self.notice_audience_var.get() or data.get("audience", "everyone")
            source=self.notice_source_var.get().strip(); source_url=self.notice_source_url_var.get().strip()
            if source: data["source"]=source
            else: data.pop("source",None)
            if source_url: data["sourceUrl"]=source_url
            else: data.pop("sourceUrl",None)
        return data
    def _draft_data(self, context_override: dict | None = None, content_label_override: str | None = None, *, allow_invalid_fields: bool = False):
        body=normalize_math_markdown(self.body.get("1.0","end-1c"))
        raw_fields=self.fields.get("1.0","end-1c")
        fields, invalid_fields_text=decode_structured_fields(raw_fields, preserve_invalid=allow_invalid_fields)
        selected_label=content_label_override or self.content_label.get()
        kind=CONTENT_TYPES[selected_label]
        if kind == "notice":
            fields["audience"] = self.notice_audience_var.get() or fields.get("audience", "everyone")
            source=self.notice_source_var.get().strip(); source_url=self.notice_source_url_var.get().strip()
            if source: fields["source"]=source
            else: fields.pop("source",None)
            if source_url: fields["sourceUrl"]=source_url
            else: fields.pop("sourceUrl",None)
        elif kind == "result":
            result_keys=("examination","grade","academicYearBS","academicYearAD","publicationStatus","gradingSystemSummary","ivrNumber")
            for key in result_keys:
                value=self.metadata_vars[key].get().strip()
                if value: fields[key]=value
                else: fields.pop(key,None)
            portal={key:self.metadata_vars[control].get().strip() for key,control in (("name","portalName"),("url","portalUrl"),("description","portalDescription"))}
            if all(portal.values()): fields["officialPortals"]=[{**portal,"isOfficialGov":self.portal_is_official_gov.get()}]
            elif any(portal.values()): fields["officialPortals"]=[]
            instructions=[line.strip() for line in self.result_instructions.get("1.0","end-1c").splitlines() if line.strip()]
            if instructions: fields["instructions"]=instructions
            else: fields.pop("instructions",None)
        elif kind == "calendar-event":
            for key in ("category","applicableGrade","scope","status","officialSource","sourceUrl","lastVerifiedDate","startTime","endTime","location"):
                value=self.metadata_vars[key].get().strip()
                if value: fields[key]=value
                else: fields.pop(key,None)
            end_date=self.metadata_vars["endDate"].get().strip()
            if end_date:
                converted_end=self._convert_date_values(end_date,self.date_system.get())
                fields["startIsoDate"]=fields.get("isoDate")
                fields["endIsoDate"]=converted_end["isoDate"]
                fields["endDateInput"]=end_date
            else:
                fields.pop("endIsoDate",None)
                fields.pop("startIsoDate",None)
                fields.pop("endDateInput",None)
        if context_override is not None: ctx=context_override
        else: ctx=self._context() if kind.startswith("school-") or kind=="bachelor-resource" else {"programme":"platform","label":"NEB Notes Nepal platform registry"}
        data={"schemaVersion":1,"id":self.current_id or "draft-"+uuid.uuid4().hex[:12],"contentType":kind,"contentLabel":selected_label,
              "title":self.title_var.get().strip(),"summary":self.summary_var.get().strip(),"question":self.question_var.get().strip(),"body":body,
              "fields":fields,"context":ctx,"dateInput":self.date_ad.get().strip(),"dateSystem":getattr(self,"date_system",tk.StringVar(value="AD")).get(),
              "sourcePath":self.last_loaded.get("sourcePath") if self.last_loaded else None,
              "status":"draft","createdAt":self.last_loaded.get("createdAt",now_iso()) if self.last_loaded else now_iso(),"updatedAt":now_iso()}
        if invalid_fields_text is not None:
            data["fieldsText"]=invalid_fields_text
        return data
    def _queue_autosave(self):
        if self.suppress_autosave:return
        if self.autosave_job:
            try:self.after_cancel(self.autosave_job)
            except tk.TclError:pass
        self.autosave_job=self.after(1200,self._autosave)
    def _autosave(self):
        self.autosave_job=None
        try:
            data=self._draft_data(allow_invalid_fields=True)
            if not draft_has_authored_content(data):return
            DRAFT_ROOT.mkdir(parents=True,exist_ok=True);path=DRAFT_ROOT/(data["id"]+".json");atomic_json(path,data);atomic_json(DRAFT_ROOT/"recovery.json",data)
            self.current_id=data["id"];self.status.set("Autosaved privately on this computer · not visible to students")
        except Exception as exc:self.status.set("Autosave needs attention: "+str(exc))
    def _save_draft(self):
        try:
            d=self._draft_data(allow_invalid_fields=True)
            if not draft_has_authored_content(d):
                raise ValueError("Add lesson text, a question, an answer, a summary or structured content before saving. The default chapter title alone is not content.")
            if not d["title"]:raise ValueError("Enter a title before saving")
            DRAFT_ROOT.mkdir(parents=True,exist_ok=True);atomic_json(DRAFT_ROOT/(d["id"]+".json"),d);atomic_json(DRAFT_ROOT/"recovery.json",d)
            self.current_id=d["id"];self.status.set("Draft saved ✓ · local/private · not published")
        except Exception as exc:messagebox.showerror("Draft not saved",str(exc),parent=self)
    def _load_draft(self,d):
        # Internal lesson-type restore has already saved the outgoing draft.
        # For a Draft Library load, persist any open authored content even if
        # it has not yet been assigned a draft ID.
        if (
            not self.suppress_autosave
            and not getattr(self, "_restoring_workspace_draft", False)
            and self.current_id != d.get("id")
            and not self._persist_before_selection_change(
                content_label=self.active_content_label or self.content_label.get(),
                context=self.active_context,
            )
        ):
            return
        self.active_adapter = None
        self.record_source_var.set("")
        self.suppress_autosave=True
        self.current_id=d.get("id");self.last_loaded=d;self.title_var.set(d.get("title",""));self.summary_var.set(d.get("summary",""));self.question_var.set(d.get("question",""));self.body.delete("1.0","end");self.body.insert("1.0",d.get("body",""));self.fields.delete("1.0","end");self.fields.insert("1.0",d.get("fieldsText") if isinstance(d.get("fieldsText"),str) else json.dumps(d.get("fields",{}),ensure_ascii=False,indent=2));self.date_ad.set(d.get("dateInput",d.get("dateInputAD",""))); self.date_system.set(d.get("dateSystem","AD"))
        self.notice_audience_var.set(str((d.get("fields") or {}).get("audience", "everyone")))
        self.notice_source_var.set(str((d.get("fields") or {}).get("source", "")))
        self.notice_source_url_var.set(str((d.get("fields") or {}).get("sourceUrl", "")))
        try:
            self.content_label.set(display_content_label_for_draft(d) if d.get("contentLabel") in {"Short / long answer", "Numerical / derivation"} else d.get("contentLabel",next((k for k,v in CONTENT_TYPES.items() if v==d.get("contentType")),"Chapter notes")))
            ctx=d.get("context",{})
            if ctx.get("programme")=="school":
                self.programme.set("School Grades 6–12");self._programme_changed();self.grade.set(str(ctx.get("grade","6")));self._change_grade()
                subject=next((k for k,v in self.subject_map.items() if v.get("id")==ctx.get("subjectId")),None)
                if subject:self.subject.set(subject);self._change_subject()
                chapter=next((k for k,v in self.chapter_map.items() if v.get("id")==ctx.get("chapterId")),None)
                if chapter:self.chapter.set(chapter)
                self._refresh_topic_options(self.chapter_map.get(self.chapter.get()))
                self.topic.set(str(ctx.get("topicTitle") or ""))
                self.subtopic.set(str(ctx.get("subtopicTitle") or ""))
            elif ctx.get("programme")=="csit":
                self.programme.set("TU B.Sc. CSIT");self._programme_changed();self.semester.set(str(ctx.get("semesterNumber",1)));self._change_semester()
                course=next((k for k,v in self.course_map.items() if v.get("id")==ctx.get("courseId")),None)
                if course:self.course.set(course);self._change_course()
                unit=next((k for k,v in self.unit_map.items() if v.get("id")==ctx.get("unitId")),None)
                if unit:self.unit.set(unit)
                self._refresh_topic_options(self.unit_map.get(self.unit.get()))
                self.topic.set(str(ctx.get("topicTitle") or ""))
                self.subtopic.set(str(ctx.get("subtopicTitle") or ""))
        except Exception:pass
        if ctx.get("programme") == "platform":
            self.active_context = {"programme":"platform", "label":"NEB Notes Nepal platform registry"}
        else:
            try: self.active_context=self._context()
            except Exception: self.active_context=None
        self.active_content_label=self.content_label.get()
        self._refresh_content_type_ui()
        self._sync_metadata_controls()
        try:
            fields=d.get("fields",{}) if isinstance(d.get("fields"),dict) else {}
            image_url=fields.get("image")
            if isinstance(image_url,str) and image_url.startswith("/") and ".." not in image_url and "//" not in image_url:
                image_path=ROOT/"web/public"/image_url.lstrip("/")
                if image_path.is_file(): self._show_image_preview(image_path,"Existing notice poster loaded from this draft.")
        except Exception:
            pass
        self.suppress_autosave=False;self.status.set("Draft reopened for editing · still private")
    def _package_media_destination(self, kind: str, context: dict, suffix: str) -> tuple[Path, str]:
        """Resolve a media directory using validated catalogue identifiers only."""
        if kind == "image":
            programme = context.get("programme")
            if programme == "school":
                grade = str(context.get("grade") or "")
                subject_id = str(context.get("subjectId") or "")
                chapter_id = str(context.get("chapterId") or "")
                if grade not in {"6", "7", "8", "9", "10", "11", "12"}:
                    raise ValueError("School image imports require a valid Grade 6–12 identifier.")
                if not re.fullmatch(r"[A-Za-z0-9_-]{1,100}", subject_id) or not re.fullmatch(r"[A-Za-z0-9_-]{1,100}", chapter_id):
                    raise ValueError("School image imports require safe registered subject and chapter identifiers.")
                prefix = f"/images/notes/{grade}/{slug(subject_id)}/{slug(chapter_id)}"
            elif programme == "csit":
                course_code = str(context.get("courseCode") or "")
                if not re.fullmatch(r"[A-Za-z0-9_-]{1,40}", course_code):
                    raise ValueError("CSIT image imports require a safe registered course code.")
                prefix = f"/images/csit/{slug(course_code.lower())}"
            else:
                prefix = "/images/editor-content"
            return ROOT / "web/public" / prefix.lstrip("/"), prefix
        if kind == "pdf":
            return ROOT / "web/public/documents/editor-content", "/documents/editor-content"
        if kind == "video":
            return ROOT / "web/public/videos/editor-content", "/videos/editor-content"
        if kind == "slides":
            return ROOT / "web/public/documents/editor-content", "/documents/editor-content"
        if kind == "docx":
            return ROOT / "web/public/documents/editor-content", "/documents/editor-content"
        if kind == "audio":
            return ROOT / "web/public/audio/editor-content", "/audio/editor-content"
        raise ValueError(f"Unsupported academic package asset kind: {kind!r}")

    def _safe_package_media_directory(self, destination: Path) -> Path:
        """Reject repo media directories that traverse or contain symlinks."""
        public_root = ROOT / "web" / "public"
        resolved_root = public_root.resolve()
        try:
            relative = Path(destination).relative_to(public_root)
        except ValueError as exc:
            raise ValueError("Academic package media destination is outside web/public.") from exc
        current = public_root
        if current.is_symlink():
            raise ValueError("The public media root cannot be a symbolic link.")
        for part in relative.parts:
            current = current / part
            if current.is_symlink():
                raise ValueError("The package media destination contains a symbolic link.")
        resolved = current.resolve()
        try:
            resolved.relative_to(resolved_root)
        except ValueError as exc:
            raise ValueError("The package media destination escapes web/public.") from exc
        return resolved

    def _import_package(self, selected_path: str | None = None):
        path = selected_path or filedialog.askopenfilename(
            title="Import NEB Notes academic package",
            filetypes=[("Academic package (ZIP or JSON)", "*.zip *.json"), ("ZIP package", "*.zip"), ("JSON manifest", "*.json"), ("All files", "*.*")]
        )
        if not path:
            return
        created_media: list[Path] = []
        created_drafts: list[Path] = []
        try:
            package_path = Path(path)
            if package_path.suffix.lower() == ".zip":
                with zipfile.ZipFile(package_path, "r") as archive:
                    infos = archive.infolist()
                    if not infos or len(infos) > 1024:
                        raise ValueError("Package must contain 1–1,024 entries.")
                    total = sum(info.file_size for info in infos)
                    if total > 120 * 1024 * 1024:
                        raise ValueError("Academic package exceeds the 120 MB uncompressed size limit.")
                    seen = set()
                    for info in infos:
                        name = info.filename
                        normalized = name.rstrip("/")
                        parts = normalized.split("/")
                        unix_mode = (info.external_attr >> 16) & 0xFFFF
                        unsafe = (
                            not normalized
                            or "\\" in name
                            or ":" in name
                            or name.startswith("/")
                            or any(part in {"", ".", ".."} for part in parts)
                            or normalized in seen
                            or stat.S_ISLNK(unix_mode)
                            or (info.flag_bits & 0x1)
                        )
                        if unsafe:
                            raise ValueError(f"Unsafe or duplicate path in package: {name!r}")
                        seen.add(normalized)
                        if info.is_dir():
                            continue
                        if info.file_size > 60 * 1024 * 1024:
                            raise ValueError(f"Package entry is too large: {name}")
                    bad_member = archive.testzip()
                    if bad_member:
                        raise ValueError(f"Package integrity check failed for {bad_member}.")
                    if "manifest.json" not in seen:
                        raise ValueError("ZIP package is missing manifest.json.")
                    if archive.getinfo("manifest.json").file_size > 60 * 1024 * 1024:
                        raise ValueError("Package manifest exceeds the 60 MB limit.")
                    payload = json.loads(archive.read("manifest.json").decode("utf-8-sig"))
                    if not isinstance(payload, dict):
                        raise ValueError("Package manifest must contain a JSON object.")
                    raw_assets = payload.get("assets", [])
                    if not isinstance(raw_assets, list) or len(raw_assets) > 1022:
                        raise ValueError("Package may contain up to 1,022 referenced media assets.")
                    asset_entries = {}
                    used_asset_paths = set()
                    for asset in raw_assets:
                        if not isinstance(asset, dict):
                            raise ValueError("Each assets entry must be an object.")
                        rel = asset.get("file")
                        if (
                            not isinstance(rel, str)
                            or rel not in seen
                            or rel.startswith("/")
                            or "\\" in rel
                            or ":" in rel
                            or any(part in {"", ".", ".."} for part in rel.split("/"))
                            or rel in used_asset_paths
                        ):
                            raise ValueError(f"Asset file path is invalid or duplicated: {rel!r}")
                        used_asset_paths.add(rel)
                        asset_id = str(asset.get("id") or "")
                        if not re.fullmatch(r"[A-Za-z0-9_-]{1,64}", asset_id) or asset_id in asset_entries:
                            raise ValueError("Asset IDs must be unique and use letters, numbers, underscore or hyphen.")
                        asset_entries[asset_id] = (asset, archive.read(rel))
            else:
                payload = json.loads(package_path.read_text(encoding="utf-8-sig"))
                asset_entries = {}

            if not isinstance(payload, dict) or payload.get("schema") != "nebnotes-academic-package" or payload.get("schemaVersion") not in {1, 2}:
                raise ValueError("Unsupported package. Expected schema 'nebnotes-academic-package' version 1 or 2.")
            records = payload.get("records")
            if not isinstance(records, list) or not records or len(records) > 1000:
                raise ValueError("The package must contain between 1 and 1,000 separate content records.")
            base_context = payload.get("context") or self._context()
            if not isinstance(base_context, dict):
                raise ValueError("Package context must be a JSON object.")
            label_by_type = {value: key for key, value in CONTENT_TYPES.items()}
            created = []
            pending_media: dict[Path, bytes] = {}

            for index, item in enumerate(records, 1):
                if not isinstance(item, dict):
                    raise ValueError(f"records[{index - 1}] must be an object.")
                kind = item.get("contentType")
                if kind not in label_by_type:
                    raise ValueError(f"records[{index - 1}] has an unsupported contentType: {kind!r}")
                requested_label = item.get("contentLabel")
                content_label = (
                    requested_label
                    if isinstance(requested_label, str) and CONTENT_TYPES.get(requested_label) == kind
                    else label_by_type[kind]
                )
                item_context = item.get("context") or {}
                if not isinstance(item_context, dict):
                    raise ValueError(f"records[{index - 1}].context must be a JSON object.")
                context = {**base_context, **item_context}
                if kind.startswith("school-") or kind == "bachelor-resource":
                    if context.get("programme") not in {"school", "csit"}:
                        raise ValueError(f"records[{index - 1}] needs a valid school or CSIT context.")
                record_payload = {
                    "title": str(item.get("title") or "").strip(),
                    "summary": str(item.get("summary") or "").strip(),
                    "question": str(item.get("question") or "").strip(),
                    "body": str(item.get("body") or ""),
                    "fields": item.get("fields") or {},
                }
                if "fieldsText" in item:
                    if not isinstance(item["fieldsText"], str) or len(item["fieldsText"]) > 20 * 1024 * 1024:
                        raise ValueError(f"records[{index - 1}].fieldsText must be text within 20 MB.")
                    record_payload["fieldsText"] = item["fieldsText"]
                for date_key in ("dateInput", "dateSystem"):
                    if date_key in item:
                        if not isinstance(item[date_key], str) or len(item[date_key]) > 100:
                            raise ValueError(f"records[{index - 1}].{date_key} must be short text.")
                        record_payload[date_key] = item[date_key]
                if len(record_payload["title"]) > 200 or len(record_payload["summary"]) > 800:
                    raise ValueError(f"records[{index - 1}] title or summary exceeds the allowed length.")
                if len(record_payload["body"]) > 80000 or len(record_payload["question"]) > 80000:
                    raise ValueError(f"records[{index - 1}] text exceeds the 80,000-character limit.")
                if not isinstance(record_payload["fields"], dict):
                    raise ValueError(f"records[{index - 1}].fields must be an object.")

                record_json = json.dumps(record_payload, ensure_ascii=False)
                for asset_id, (asset, raw_bytes) in asset_entries.items():
                    marker = "{{asset:" + asset_id + "}}"
                    if marker not in record_json:
                        continue
                    asset_kind = asset.get("kind")
                    if asset_kind == "pptx":
                        asset_kind = "slides"
                    suffix = Path(str(asset.get("file"))).suffix.lower()
                    with tempfile.TemporaryDirectory(prefix="nebnotes-package-asset-") as temp:
                        temp_path = Path(temp) / ("upload" + suffix)
                        temp_path.write_bytes(raw_bytes)
                        if asset_kind == "image":
                            validate_image(temp_path)
                        elif asset_kind == "pdf":
                            validate_pdf(temp_path)
                        elif asset_kind == "video":
                            validate_video(temp_path)
                        elif asset_kind == "audio":
                            validate_audio(temp_path)
                        elif asset_kind == "slides":
                            validate_powerpoint(temp_path)
                        elif asset_kind == "docx":
                            validate_word_document(temp_path)
                        else:
                            raise ValueError(f"Unsupported asset type for {asset_id}: {asset_kind!r}")
                    dest_dir, public_prefix = self._package_media_destination(asset_kind, context, suffix)
                    dest_dir = self._safe_package_media_directory(dest_dir)
                    full_digest = hashlib.sha256(raw_bytes).hexdigest()
                    stored_stem = slug(Path(str(asset.get("file"))).stem)[:32]
                    stored_name = f"{stored_stem}-{full_digest[:12]}{suffix}"
                    destination = dest_dir / stored_name
                    if destination.is_symlink():
                        raise ValueError(f"Refusing to reuse a symbolic link at the media destination: {destination.name}")
                    if destination.exists():
                        if not destination.is_file():
                            raise ValueError(f"Media destination is not a regular file: {destination.name}")
                        existing_digest = hashlib.sha256(destination.read_bytes()).hexdigest()
                        if existing_digest != full_digest:
                            raise ValueError(f"Existing media does not match its content-addressed name: {destination.name}")
                    else:
                        pending_media[destination] = raw_bytes
                    public_url = public_prefix + "/" + stored_name
                    caption = str(asset.get("caption") or Path(str(asset.get("file"))).stem).replace(")", "")
                    if asset_kind == "image":
                        alt = str(asset.get("alt") or caption).replace("]", "")
                        token = f"![{alt}]({public_url})"
                    elif asset_kind == "pdf":
                        token = f"@[pdf]({public_url}|{caption})"
                    elif asset_kind == "slides":
                        token = f"@[slides]({public_url}|{caption})"
                    elif asset_kind == "docx":
                        token = f"@[docx]({public_url}|{caption})"
                    elif asset_kind == "audio":
                        token = f"@[audio]({public_url}|{caption})"
                    else:
                        token = f"@[video]({public_url}|{caption})"
                    record_payload = map_nested_strings(record_payload, lambda value: value.replace(marker, token))

                unresolved = sorted(set(re.findall(r"\{\{asset:([^}]+)\}\}", json.dumps(record_payload, ensure_ascii=False))))
                if unresolved:
                    raise ValueError(f"record {index} refers to missing package asset IDs: {', '.join(unresolved)}")
                record_payload["body"] = normalize_math_markdown(record_payload["body"])
                record_payload["question"] = normalize_math_markdown(record_payload["question"])
                draft = {
                    "schemaVersion": 2,
                    "id": "draft-" + uuid.uuid4().hex[:12],
                    "contentType": kind,
                    "contentLabel": content_label,
                    **record_payload,
                    "context": context,
                    "status": "draft",
                    "createdAt": now_iso(),
                    "updatedAt": now_iso(),
                }
                if not draft_has_authored_content(draft):
                    raise ValueError(f"records[{index - 1}] does not contain a complete authored draft.")
                created.append(draft)

            # Validate every record and asset before writing anything to the draft
            # library or public-media tree. Newly created files are rolled back if
            # any subsequent filesystem operation fails.
            DRAFT_ROOT.mkdir(parents=True, exist_ok=True)
            try:
                for destination, raw_bytes in pending_media.items():
                    safe_parent = self._safe_package_media_directory(destination.parent)
                    safe_parent.mkdir(parents=True, exist_ok=True)
                    destination = safe_parent / destination.name
                    digest = hashlib.sha256(raw_bytes).hexdigest()
                    if destination.is_symlink():
                        raise ValueError(f"Refusing a symbolic link at media destination {destination.name}.")
                    try:
                        with destination.open("xb") as handle:
                            handle.write(raw_bytes)
                        created_media.append(destination)
                    except FileExistsError:
                        # Another process may have created the content-addressed
                        # asset after preflight. Reuse it only when bytes match.
                        if destination.is_symlink() or not destination.is_file():
                            raise ValueError(f"Unsafe concurrent media destination: {destination.name}")
                        if hashlib.sha256(destination.read_bytes()).hexdigest() != digest:
                            raise ValueError(f"Concurrent media destination failed integrity verification: {destination.name}")
                for draft in created:
                    draft_path = DRAFT_ROOT / (draft["id"] + ".json")
                    if draft_path.exists():
                        raise FileExistsError("A generated draft ID already exists; retry the import.")
                    atomic_json(draft_path, draft)
                    created_drafts.append(draft_path)
            except Exception:
                for created_path in reversed(created_drafts + created_media):
                    try:
                        created_path.unlink(missing_ok=True)
                    except OSError:
                        pass
                raise

            self._load_draft(created[0])
            media_note = f"\n\n{len(pending_media)} attached media file(s) imported into the local repository." if pending_media else ""
            messagebox.showinfo(
                "Academic package imported",
                f"Imported {len(created)} separate private drafts.{media_note}\n\n"
                "The first draft is open. The remaining drafts are in Draft Library.\n\n"
                "No content has been published.",
                parent=self,
            )
        except Exception as exc:
            messagebox.showerror("Package import failed", str(exc), parent=self)

    def _export_package(self):
        try:
            draft=self._draft_data()
            if not draft["title"] and not draft["body"].strip():raise ValueError("Add a title and content before exporting.")
            path=filedialog.asksaveasfilename(title="Export NEB Notes academic package",defaultextension=".zip",initialfile="nebnotes-academic-package.zip",filetypes=[("Academic package ZIP","*.zip"),("JSON manifest only","*.json")])
            if not path:return
            record_payload = {
                "contentType": draft["contentType"], "title": draft["title"],
                "summary": draft["summary"], "question": draft["question"],
                "body": draft["body"], "fields": draft["fields"],
            }
            refs = media_references(record_payload)
            if Path(path).suffix.lower() == ".json":
                if refs:
                    raise ValueError("This draft references local images, PDFs, PowerPoint decks, Word documents or videos. JSON cannot contain their binary bytes; choose ZIP so the manifest and actual assets are exported together.")
                payload={"schema":"nebnotes-academic-package","schemaVersion":2,
                         "context":draft["context"],"records":[record_payload],"assets":[]}
                Path(path).write_text(json.dumps(payload,ensure_ascii=False,indent=2)+"\n",encoding="utf-8")
            else:
                assets=[]; media_files={}; url_to_asset_id={}
                for index,(kind,url,alt,caption) in enumerate(refs,1):
                    rel=url.lstrip("/")
                    local=(ROOT/"web/public"/rel).resolve()
                    try: local.relative_to((ROOT/"web/public").resolve())
                    except ValueError: raise ValueError(f"Media path escapes web/public: {url}")
                    if not local.is_file(): raise ValueError(f"Referenced media is missing locally: {url}")
                    asset_id=f"asset-{index:03d}"
                    entry=f"assets/{asset_id}{local.suffix.lower()}"
                    assets.append({"id":asset_id,"kind":kind,"file":entry,"alt":alt,"caption":caption or local.stem})
                    media_files[entry]=local.read_bytes()
                    url_to_asset_id[url]=asset_id
                manifest_record=replace_media_references_with_asset_tokens(record_payload,url_to_asset_id)
                manifest={"schema":"nebnotes-academic-package","schemaVersion":2,"context":draft["context"],
                          "records":[manifest_record],"assets":assets}
                admin_bundle=build_admin_panel_payload(draft)
                admin_instructions=build_admin_import_instructions(admin_bundle)
                with zipfile.ZipFile(path,"w",compression=zipfile.ZIP_DEFLATED,compresslevel=6) as archive:
                    archive.writestr("manifest.json",json.dumps(manifest,ensure_ascii=False,indent=2)+"\n")
                    archive.writestr("admin-panel-import.json",json.dumps(admin_bundle,ensure_ascii=False,indent=2)+"\n")
                    archive.writestr("ADMIN_IMPORT_INSTRUCTIONS.txt",admin_instructions)
                    for name,data in media_files.items(): archive.writestr(name,data)
            self.status.set("Academic package exported · text and referenced media bundled · not published")
        except Exception as exc:messagebox.showerror("Package export failed",str(exc),parent=self)

    def _backup_draft_library(self):
        """Export all private lesson drafts and their referenced local media to one ZIP."""
        path = filedialog.asksaveasfilename(
            title="Back up the entire Python Studio draft library",
            defaultextension=".zip",
            initialfile="nebnotes-python-studio-draft-backup.zip",
            filetypes=[("NEB Notes draft library backup", "*.zip")],
        )
        if not path:
            return
        try:
            result = export_draft_library_backup(
                DRAFT_ROOT,
                ROOT / "web" / "public",
                Path(path),
            )
            self.status.set(
                f"Full draft backup verified · {result['drafts']} drafts · "
                f"{result['assets']} media files · private ZIP"
            )
            messagebox.showinfo(
                "Draft library backup created",
                f"Saved and verified the complete draft backup.\n\n"
                f"Draft records: {result['drafts']}\n"
                f"Referenced media files: {result['assets']}\n"
                f"ZIP size: {result['bytes']:,} bytes\n\n"
                "The archive contains private draft copies. It does not publish content.",
                parent=self,
            )
        except Exception as exc:
            messagebox.showerror("Draft library backup failed", str(exc), parent=self)

    def _restore_draft_library(self):
        """Restore a backup as independent private drafts; never replace current files."""
        path = filedialog.askopenfilename(
            title="Select a NEB Notes Python Studio draft backup",
            filetypes=[("NEB Notes ZIP backup", "*.zip"), ("ZIP packages", "*.zip")],
        )
        if not path:
            return
        confirmed = messagebox.askyesno(
            "Restore private draft copies?",
            "The archive will be validated, then imported as NEW private draft copies. "
            "Existing drafts and published content will not be overwritten or deleted. "
            "Nothing will be submitted for review or published. Continue?",
            parent=self,
        )
        if not confirmed:
            return
        self._import_package(path)

    def _import_legacy_document(self):
        """Extract safe text from legacy documents and insert it at the editor cursor."""
        path = filedialog.askopenfilename(
            title="Convert legacy document to editable content",
            filetypes=[
                ("Supported legacy documents", "*.html *.htm *.txt *.pdf *.docx *.pptx"),
                ("HTML pages", "*.html *.htm"),
                ("Text files", "*.txt"),
                ("PDF files", "*.pdf"),
                ("Word documents", "*.docx"),
                ("PowerPoint presentations", "*.pptx"),
                ("All files", "*.*"),
            ],
        )
        if not path:
            return
        source = Path(path)
        suffix = source.suffix.lower()
        try:
            if suffix in {".html", ".htm"}:
                report = import_legacy_html(source)
            elif suffix == ".txt":
                report = import_legacy_text(source)
            elif suffix == ".pdf":
                report = import_pdf(source)
            elif suffix == ".docx":
                report = import_docx(source)
            elif suffix == ".pptx":
                report = import_pptx(source)
            else:
                raise ValueError("Unsupported file type. Choose HTML, TXT, PDF, DOCX or PPTX.")
            if not report.ok:
                messagebox.showerror("Legacy conversion failed", report.summary_text(), parent=self)
                return
            safe_blocks = [
                block for block in report.blocks
                if block.get("type") in {"heading", "paragraph", "list", "table"}
            ]
            markdown = blocks_to_markdown(safe_blocks).strip()
            if not markdown:
                messagebox.showwarning(
                    "No editable text extracted",
                    report.summary_text() + "\n\nThe source file was not changed. Attach the original file separately if needed.",
                    parent=self,
                )
                return
            existing = self.body.get("1.0", "end-1c").strip()
            insertion = ("\n\n" if existing else "") + markdown + "\n\n"
            self.body.insert("insert", insertion)
            self.body.edit_modified(True)
            self.status.set(f"Legacy conversion inserted · {report.kind} · {len(safe_blocks)} editable blocks")
            message = (
                report.summary_text()
                + "\n\nExtracted text was inserted at the current editor cursor. "
                "Review it before saving. The original source file remains unchanged and is not automatically uploaded."
            )
            if report.manual_review_required or report.warnings:
                messagebox.showwarning("Conversion needs manual review", message, parent=self)
            else:
                messagebox.showinfo("Legacy content converted", message, parent=self)
        except Exception as exc:
            messagebox.showerror("Legacy conversion failed", str(exc), parent=self)

    def _draft_library(self):
        DraftLibrary(self, self._load_draft)

    def _show_authoring_guide(self):
        """Show the repository's detailed lesson-first authoring guide inside the desktop app."""
        guide_path = ROOT / "docs" / "PYTHON_STUDIO_USER_GUIDE.md"
        try:
            content = guide_path.read_text(encoding="utf-8")
        except OSError as exc:
            messagebox.showerror("Authoring guide unavailable", str(exc), parent=self)
            return
        window = tk.Toplevel(self)
        window.title("Python Studio — Lesson Authoring Guide")
        window.geometry("920x760")
        window.transient(self)
        frame = ttk.Frame(window, padding=10)
        frame.pack(fill="both", expand=True)
        ttk.Label(
            frame,
            text="Lesson-first workflow · Markdown + LaTeX · Visual Blocks · MCQ Bank · CSIT",
            font=("Segoe UI", 10, "bold"),
        ).pack(anchor="w", pady=(0, 8))
        body = ttk.Frame(frame)
        body.pack(fill="both", expand=True)
        scrollbar = ttk.Scrollbar(body, orient="vertical")
        viewer = tk.Text(body, wrap="word", font=("Segoe UI", 10), yscrollcommand=scrollbar.set)
        scrollbar.configure(command=viewer.yview)
        scrollbar.pack(side="right", fill="y")
        viewer.pack(side="left", fill="both", expand=True)
        viewer.insert("1.0", content)
        viewer.configure(state="disabled")
        ttk.Button(frame, text="Close guide", command=window.destroy).pack(anchor="e", pady=(8, 0))

    def _drafts_for_current_lesson(self):
        try:
            context = self._context()
        except Exception as exc:
            messagebox.showinfo("Choose a lesson first", str(exc), parent=self)
            return
        DraftLibrary(self, self._load_draft, filter_context=context)
    def _new(self):
        """Create another independent item after verifying the current lesson and saving safely."""
        label = self.active_content_label or self.content_label.get()
        try:
            context = dict(self.active_context or self._context())
            snapshot = self._draft_data(
                context_override=context,
                content_label_override=label,
                allow_invalid_fields=True,
            )
        except Exception as exc:
            messagebox.showerror(
                "Cannot start a new item",
                "The selected lesson or current content could not be verified. Nothing was cleared.\n\n" + str(exc),
                parent=self,
            )
            return
        if draft_has_authored_content(snapshot) and not messagebox.askyesno(
            "New item in this lesson",
            "Save the current item as a separate private draft and start a blank item under the same lesson?",
            parent=self,
        ):
            return
        if not self._persist_before_selection_change(content_label=label, context=context):
            return
        self._clear_editor_preserving_location(label, context)
        self.status.set(
            f"New blank {label.lower()} · same lesson retained · previous work is saved privately."
        )

    def _reset_current_item(self):
        """Reset only the open form, keeping its current work as a private draft first."""
        label = self.active_content_label or self.content_label.get()
        try:
            context = dict(self.active_context or self._context())
            snapshot = self._draft_data(
                context_override=context,
                content_label_override=label,
                allow_invalid_fields=True,
            )
        except Exception as exc:
            messagebox.showerror(
                "Cannot reset this item",
                "The selected lesson or current content could not be verified. Nothing was cleared.\n\n" + str(exc),
                parent=self,
            )
            return
        has_content = draft_has_authored_content(snapshot)
        detail = (
            "The current item will first be saved as a private draft, then the open form will be cleared. "
            if has_content else
            "The open form will be cleared. "
        )
        if not messagebox.askyesno(
            "Reset current item?",
            detail + "The selected lesson stays in place. Existing drafts, uploaded files and published website content will not be deleted.",
            parent=self,
        ):
            return
        if not self._persist_before_selection_change(content_label=label, context=context):
            return
        self._clear_editor_preserving_location(label, context)
        self.status.set(
            "Current form reset. Previous authored work remains in the private Draft Library; existing files and published content were not deleted."
        )

    def _open_chapter_package_import(self):
        """Paste a complete School lesson once and split notes/Q&A into typed records."""
        if not self.programme.get().startswith("School"):
            messagebox.showinfo(
                "B.Sc. CSIT uses one Chapter Notes body",
                "For TU B.Sc. CSIT, keep chapter notes, questions and worked solutions together in the selected Chapter Notes resource. This School importer is only for Grades 6–12. MCQs remain separate.",
                parent=self,
            )
            return
        try:
            context = dict(self.active_context or self._context())
            if context.get("programme") != "school":
                raise ValueError("Choose a School Grade, Subject and Chapter first.")
            if not self._persist_before_selection_change(
                content_label=self.active_content_label or self.content_label.get(),
                context=self.active_context or context,
            ):
                return
            base_fields = self._read_fields()
        except Exception as exc:
            messagebox.showerror("Cannot start chapter package import", str(exc), parent=self)
            return

        window = tk.Toplevel(self)
        window.title("Import a complete School chapter — one paste")
        fit_window_to_screen(window, 1000, 780, min_width=720, min_height=520)
        window.transient(self)
        window.grab_set()

        shell = ttk.Frame(window, padding=14)
        shell.pack(fill="both", expand=True)
        ttk.Label(
            shell,
            text="Paste the whole chapter here — the Studio separates it automatically",
            font=("Segoe UI", 16, "bold"),
        ).pack(anchor="w")
        destination_label = context.get("label") or (
            f"Grade {context.get('grade')} · {context.get('subjectName') or context.get('subjectId')} · "
            f"{context.get('chapterTitle') or context.get('chapterId')}"
        )
        ttk.Label(
            shell,
            text=(
                f"Destination: {destination_label}\n"
                "Use clear section headings. Chapter Notes stay in the notes area. Very short, short, long, "
                "numerical/derivation and important Q&A become separate question records under this same lesson. "
                "You can paste the entire chapter at once; you never need to create each question individually. "
                "MCQs are not included here and belong in the separate MCQ manager."
            ),
            wraplength=940, justify="left", foreground="#475569",
        ).pack(anchor="w", pady=(5, 8))

        format_box = ttk.LabelFrame(shell, text="Recommended headings and question format", padding=8)
        format_box.pack(fill="x", pady=(0, 8))
        format_hint = (
            "# Chapter Notes\n"
            "Paste the chapter explanation, definitions, formulas and examples here.\n\n"
            "# Very Short Answer Questions\n"
            "Question 1: Define the term.\n"
            "Answer: The definition goes here.\n\n"
            "# Short Answer Questions\n"
            "Question 1: Explain the concept.\n"
            "Solution:\n"
            "Write the complete answer here.\n\n"
            "# Long Answer Questions\n"
            "Question 1: Discuss the topic in detail.\n"
            "Answer:\n"
            "Write the full answer here.\n\n"
            "# Numericals / Derivations\n"
            "Question 1: Calculate the value.\n"
            "Solution:\n"
            "Given data, formula, working and final answer."
        )
        sample = tk.Text(format_box, height=10, wrap="word", font=("Consolas", 9), padx=8, pady=6)
        sample.pack(fill="x")
        sample.insert("1.0", format_hint)
        sample.configure(state="disabled")

        ttk.Label(
            shell,
            text="Paste your complete chapter package below (Markdown and LaTeX are preserved):",
            font=("Segoe UI", 10, "bold"),
        ).pack(anchor="w", pady=(3, 4))
        paste_area = ttk.Frame(shell)
        paste_area.pack(fill="both", expand=True)
        paste_scroll = ttk.Scrollbar(paste_area, orient="vertical")
        paste_box = tk.Text(
            paste_area, wrap="word", undo=True, font=("Segoe UI", 10),
            padx=10, pady=8, yscrollcommand=paste_scroll.set,
        )
        paste_scroll.configure(command=paste_box.yview)
        paste_scroll.pack(side="right", fill="y")
        paste_box.pack(side="left", fill="both", expand=True)

        preview_frame = ttk.LabelFrame(shell, text="Detected sections", padding=8)
        preview_frame.pack(fill="x", pady=(8, 6))
        preview_status = tk.StringVar(value="Paste the chapter, then click Preview chapter.")
        ttk.Label(preview_frame, textvariable=preview_status, foreground="#176B3A").pack(anchor="w")
        preview_tree = ttk.Treeview(preview_frame, columns=("section", "count", "preview"), show="headings", height=6)
        preview_tree.heading("section", text="Website destination")
        preview_tree.heading("count", text="Detected")
        preview_tree.heading("preview", text="First detected content")
        preview_tree.column("section", width=190, stretch=False)
        preview_tree.column("count", width=95, stretch=False, anchor="center")
        preview_tree.column("preview", width=600, stretch=True)
        preview_tree.pack(fill="x", pady=(4, 0))
        parsed_state = {"package": None}

        def clear_preview(_event=None):
            parsed_state["package"] = None
            preview_status.set("Paste changed. Preview again before creating the review PR.")
            for item_id in preview_tree.get_children():
                preview_tree.delete(item_id)
            publish_button.configure(state="disabled")

        def preview_chapter():
            try:
                package = parse_school_chapter_package_text(paste_box.get("1.0", "end-1c"))
                parsed_state["package"] = package
                for item_id in preview_tree.get_children():
                    preview_tree.delete(item_id)
                if package.get("notes"):
                    note_sample = " ".join(str(package["notes"]).split())
                    note_sample = note_sample[:157] + ("…" if len(note_sample) > 160 else "")
                    preview_tree.insert("", "end", values=("Chapter Notes", "1 record", note_sample))
                names = {
                    "vsa": "Very short answers",
                    "short": "Short answers",
                    "long": "Long answers",
                    "numerical": "Numericals",
                    "derivation": "Derivations / proofs",
                    "important": "Important questions",
                }
                for key, count in package["counts"].items():
                    items = package["question_groups"].get(key) or []
                    sample = " ".join(str(items[0].get("question") or "").split()) if items else ""
                    sample = sample[:157] + ("…" if len(sample) > 160 else "")
                    preview_tree.insert(
                        "", "end",
                        values=(names.get(key, key), f"{count} questions", sample),
                    )
                preview_status.set(
                    f"Detected {1 if package.get('notes') else 0} notes record and "
                    f"{package['total_questions']} question records. All will be attached to {destination_label}."
                )
                publish_button.configure(
                    text=f"Create one review PR for this chapter ({1 if package.get('notes') else 0} notes + {package['total_questions']} questions)",
                    state="normal",
                )
            except Exception as exc:
                parsed_state["package"] = None
                preview_status.set("Chapter package could not be separated safely.")
                for item_id in preview_tree.get_children():
                    preview_tree.delete(item_id)
                publish_button.configure(state="disabled")
                messagebox.showerror(
                    "Check the section headings and Q&A format",
                    str(exc) + "\n\nThe pasted text remains in the window; no content was published.",
                    parent=window,
                )

        def create_chapter_pr():
            package = parsed_state.get("package")
            if not package:
                messagebox.showinfo("Preview first", "Click Preview chapter after pasting the complete package.", parent=window)
                return
            try:
                drafts = build_school_chapter_package_drafts(
                    package, context, base_fields=base_fields,
                    summary=self.summary_var.get().strip(),
                )
                DRAFT_ROOT.mkdir(parents=True, exist_ok=True)
                for draft in drafts:
                    draft_path = DRAFT_ROOT / (draft["id"] + ".json")
                    if draft_path.exists():
                        existing = json.loads(draft_path.read_text(encoding="utf-8"))
                        same = all(existing.get(key) == draft.get(key) for key in (
                            "contentType", "context", "title", "summary", "question", "body", "fields"
                        ))
                        if not same:
                            raise ValueError(
                                f"Private draft ID conflict for {draft['title']}. Existing draft was left unchanged."
                            )
                    else:
                        atomic_json(draft_path, draft)

                self.status.set(
                    f"Saved {len(drafts)} chapter-package drafts privately · preparing one review PR…"
                )
                self.update_idletasks()
                result = publish_drafts_batch(drafts, ROOT)
                for draft in drafts:
                    try:
                        self._record_publication(draft, result)
                    except Exception:
                        pass
                notes_count = sum(1 for item in drafts if item.get("contentType") == "school-notes")
                question_count = len(drafts) - notes_count
                self.status.set(
                    f"Chapter package complete · {notes_count} notes + {question_count} questions in PR #{result.get('pr_number')}"
                )
                messagebox.showinfo(
                    "Complete chapter package prepared",
                    f"Destination: {destination_label}\n"
                    f"Chapter Notes records: {notes_count}\n"
                    f"Separate question / numerical records: {question_count}\n"
                    f"New records in PR: {result.get('published_count', len(drafts))}\n"
                    f"Identical records already on the website: {result.get('skipped_count', 0)}\n\n"
                    f"Review PR: {result.get('pr_url')}\n\n"
                    "The PR contains the note and all typed question records together. "
                    "It is not public until reviewed, merged and deployed. Existing records were not overwritten.",
                    parent=window,
                )
                if result.get("pr_url"):
                    webbrowser.open(result["pr_url"])
                window.destroy()
            except Exception as exc:
                self.status.set("Chapter package was not published: " + str(exc))
                messagebox.showerror(
                    "Chapter package publication failed",
                    "Your pasted text and private drafts have been kept. No direct change was made to master.\n\n" + str(exc),
                    parent=window,
                )

        paste_box.bind("<KeyRelease>", clear_preview)
        action_row = ttk.Frame(shell)
        action_row.pack(fill="x", pady=(6, 0))
        ttk.Button(action_row, text="Preview chapter", command=preview_chapter).pack(side="left")
        publish_button = ttk.Button(action_row, text="Create one review PR", command=create_chapter_pr, state="disabled")
        publish_button.pack(side="left", padx=7)
        ttk.Button(action_row, text="Close", command=window.destroy).pack(side="right")
        paste_box.focus_set()

    def _open_bulk_qa_import(self):
        """Paste a whole School Q&A set once; MCQs remain in their separate manager."""
        if not self.programme.get().startswith("School"):
            messagebox.showinfo("School lesson required", "Bulk Q&A import is for School Grades 6–12. CSIT resources use their dedicated tools.", parent=self)
            return
        try:
            label, kind = resolve_school_bulk_qa_target(self.content_label.get())
        except ValueError as exc:
            messagebox.showinfo("Use the MCQ bank", str(exc), parent=self)
            return
        try:
            context = dict(self.active_context or self._context())
            if not self._persist_before_selection_change(
                content_label=self.active_content_label or label,
                context=self.active_context or context,
            ):
                return
            base_fields = self._read_fields()
            base_fields["type"] = question_type_for_label(label) if kind in {"school-question", "school-numerical"} else base_fields.get("type")
            insert_to_notes_available = self.content_label.get().strip().casefold() == "chapter notes"
        except Exception as exc:
            messagebox.showerror("Cannot start bulk import", str(exc), parent=self)
            return

        window = tk.Toplevel(self)
        window.title("Paste multiple questions and answers")
        fit_window_to_screen(window, 1000, 760, min_width=720, min_height=500)
        window.transient(self)
        window.grab_set()

        shell = ttk.Frame(window, padding=14)
        shell.pack(fill="both", expand=True)
        ttk.Label(shell, text=f"Paste all {label.lower()} items at once", font=("Segoe UI", 16, "bold")).pack(anchor="w")
        ttk.Label(shell, text="Preview each complete question and answer. You can copy formatted Markdown, append the batch to your current Chapter Notes document, or deliberately create separate question records. MCQs use the secure MCQ bank.", foreground="#475569", wraplength=940).pack(anchor="w", pady=(2, 0))
        destination_label = context.get("label") or (
            f"Grade {context.get('grade')} · {context.get('subjectName') or context.get('subjectId')} · "
            f"{context.get('chapterTitle') or context.get('chapterId')}"
        )
        ttk.Label(
            shell,
            text=(
                f"Destination: {destination_label}\n"
                "Paste the entire question-and-answer set here — one question followed by its Answer, Ans or Solution. "
                "Use Question 1:, Q1: or numbered headings such as 1. Each pair is detected automatically; Markdown and LaTeX are preserved. "
                "Preview the count, then create one reviewable GitHub PR. You do not need to edit questions one by one."
            ),
            wraplength=940, justify="left", foreground="#475569",
        ).pack(anchor="w", pady=(5, 8))

        format_box = ttk.LabelFrame(shell, text="Accepted paste format", padding=8)
        format_box.pack(fill="x", pady=(0, 8))
        format_hint = (
            "Question 1: Write the complete question here.\n"
            "Answer:\n"
            "Write the complete answer here. Multiple paragraphs and LaTeX are allowed.\n\n"
            "Question 2: Write the next question here.\n"
            "Solution:\n"
            "Write its answer here."
        )
        sample = tk.Text(format_box, height=6, wrap="word", font=("Consolas", 9), padx=8, pady=6)
        sample.pack(fill="x")
        sample.insert("1.0", format_hint)
        sample.configure(state="disabled")

        ttk.Label(shell, text="Paste your full question-and-answer set below:", font=("Segoe UI", 10, "bold")).pack(anchor="w", pady=(3, 4))
        paste_area = ttk.Frame(shell)
        paste_area.pack(fill="both", expand=True)
        paste_scroll = ttk.Scrollbar(paste_area, orient="vertical")
        paste_box = tk.Text(paste_area, wrap="word", undo=True, font=("Segoe UI", 10), padx=10, pady=8, yscrollcommand=paste_scroll.set)
        paste_scroll.configure(command=paste_box.yview)
        paste_scroll.pack(side="right", fill="y")
        paste_box.pack(side="left", fill="both", expand=True)

        preview_frame = ttk.LabelFrame(shell, text="Import preview", padding=8)
        preview_frame.pack(fill="x", pady=(8, 6))
        preview_status = tk.StringVar(value="Paste your items, then click Preview questions.")
        ttk.Label(preview_frame, textvariable=preview_status, foreground="#176B3A").pack(anchor="w")
        tree_frame = ttk.Frame(preview_frame)
        tree_frame.pack(fill="x", pady=(4, 0))
        preview_tree = ttk.Treeview(tree_frame, columns=("number", "question"), show="headings", height=5)
        preview_tree.heading("number", text="No.")
        preview_tree.heading("question", text="Question detected")
        preview_tree.column("number", width=65, stretch=False)
        preview_tree.column("question", width=800, stretch=True)
        tree_scroll = ttk.Scrollbar(tree_frame, orient="vertical", command=preview_tree.yview)
        preview_tree.configure(yscrollcommand=tree_scroll.set)
        preview_tree.pack(side="left", fill="x", expand=True)
        tree_scroll.pack(side="right", fill="y")

        ttk.Label(preview_frame, text="Selected question and answer", font=("Segoe UI", 9, "bold")).pack(anchor="w", pady=(6, 2))
        detail_frame = ttk.Frame(preview_frame)
        detail_frame.pack(fill="x")
        detail_scroll = ttk.Scrollbar(detail_frame, orient="vertical")
        detail_preview = tk.Text(
            detail_frame, height=5, wrap="word", font=("Segoe UI", 9),
            padx=8, pady=6, yscrollcommand=detail_scroll.set
        )
        detail_scroll.configure(command=detail_preview.yview)
        detail_preview.pack(side="left", fill="x", expand=True)
        detail_scroll.pack(side="right", fill="y")
        detail_preview.configure(state="disabled")
        parsed_state = {"items": None}

        def show_selected_preview(_event=None):
            selection = preview_tree.selection()
            items = parsed_state.get("items") or []
            if not selection:
                return
            try:
                item = items[int(selection[0])]
            except (ValueError, IndexError):
                return
            detail_text = (
                f"Question {item['number']}:\n\n{item['question']}\n\n"
                f"Answer:\n\n{item['answer']}"
            )
            detail_preview.configure(state="normal")
            detail_preview.delete("1.0", "end")
            detail_preview.insert("1.0", detail_text)
            detail_preview.configure(state="disabled")

        def clear_preview(_event=None):
            parsed_state["items"] = None
            preview_status.set("Paste changed. Preview the questions again before copying, inserting or creating a PR.")
            for item_id in preview_tree.get_children():
                preview_tree.delete(item_id)
            detail_preview.configure(state="normal")
            detail_preview.delete("1.0", "end")
            detail_preview.configure(state="disabled")
            copy_button.configure(state="disabled")
            if insert_notes_button is not None:
                insert_notes_button.configure(state="disabled")
            publish_button.configure(state="disabled")

        def preview_questions():
            try:
                items = parse_qa_text(paste_box.get("1.0", "end-1c"))
                parsed_state["items"] = items
                for item_id in preview_tree.get_children():
                    preview_tree.delete(item_id)
                for index, item in enumerate(items):
                    question = " ".join(item["question"].split())
                    preview_tree.insert("", "end", iid=str(index), values=(item["number"], question[:180]))
                if items:
                    preview_tree.selection_set("0")
                    show_selected_preview()
                preview_status.set(
                    f"{len(items)} complete question-and-answer pairs detected. "
                    "Select any row to inspect its full answer."
                )
                copy_button.configure(state="normal")
                if insert_notes_button is not None:
                    insert_notes_button.configure(state="normal")
                publish_button.configure(
                    text=f"Create separate question records — one review PR for {len(items)} items",
                    state="normal",
                )
            except Exception as exc:
                parsed_state["items"] = None
                preview_status.set("Import could not be parsed.")
                for item_id in preview_tree.get_children():
                    preview_tree.delete(item_id)
                detail_preview.configure(state="normal")
                detail_preview.delete("1.0", "end")
                detail_preview.configure(state="disabled")
                copy_button.configure(state="disabled")
                if insert_notes_button is not None:
                    insert_notes_button.configure(state="disabled")
                publish_button.configure(state="disabled")
                messagebox.showerror("Check the pasted format", str(exc), parent=window)

        def copy_formatted_qa():
            items = parsed_state.get("items") or []
            try:
                formatted = format_qa_items_as_markdown(items)
                window.clipboard_clear()
                window.clipboard_append(formatted)
                window.update_idletasks()
                self.status.set(f"Copied {len(items)} question-and-answer items as Markdown.")
                messagebox.showinfo(
                    "Markdown copied",
                    "The complete parsed Q&A batch is copied and ready to paste.",
                    parent=window,
                )
            except Exception as exc:
                messagebox.showerror("Could not copy Q&A", str(exc), parent=window)

        def insert_into_chapter_notes():
            items = parsed_state.get("items") or []
            try:
                if not insert_to_notes_available or self.content_label.get().strip().casefold() != "chapter notes":
                    raise ValueError("Open Paste Q&A bank once… from Chapter Notes to add this batch to the notes document.")
                combined = append_qa_markdown_to_notes(self.body.get("1.0", "end-1c"), items)
                self.body.delete("1.0", "end")
                self.body.insert("1.0", combined)
                self.body.see("end")
                self._queue_autosave()
                self.status.set(
                    f"Added {len(items)} question-and-answer items to Chapter Notes. "
                    "Review, then Publish · Create GitHub PR."
                )
                messagebox.showinfo(
                    "Added to Chapter Notes",
                    f"Added {len(items)} complete question-and-answer items to the current Chapter Notes document.\n\n"
                    "The original notes were preserved. Review the combined Markdown + LaTeX, then publish the Chapter Notes item.",
                    parent=window,
                )
                window.destroy()
            except Exception as exc:
                messagebox.showerror("Could not add Q&A to Chapter Notes", str(exc), parent=window)

        preview_tree.bind("<<TreeviewSelect>>", show_selected_preview)

        def create_batch_pr():
            items = parsed_state.get("items")
            if not items:
                messagebox.showinfo("Preview first", "Click Preview questions after pasting your content.", parent=window)
                return
            try:
                drafts = build_school_qa_drafts(
                    items, context, content_label=label, content_type=kind,
                    base_fields=base_fields,
                    summary=self.summary_var.get().strip(),
                )
                DRAFT_ROOT.mkdir(parents=True, exist_ok=True)
                for draft in drafts:
                    draft_path = DRAFT_ROOT / (draft["id"] + ".json")
                    if draft_path.exists():
                        existing = json.loads(draft_path.read_text(encoding="utf-8"))
                        same = (
                            existing.get("contentType") == draft["contentType"]
                            and existing.get("context") == draft["context"]
                            and existing.get("question") == draft["question"]
                            and existing.get("body") == draft["body"]
                        )
                        if not same:
                            raise ValueError(f"Private draft ID conflict for question {draft['title']}. Existing draft was left unchanged.")
                    else:
                        atomic_json(draft_path, draft)
                self.status.set(f"Saved {len(drafts)} pasted questions privately · preparing one review PR…")
                self.update_idletasks()
                result = publish_drafts_batch(drafts, ROOT)
                for draft in drafts:
                    try:
                        self._record_publication(draft, result)
                    except Exception:
                        pass
                self.status.set(
                    f"Bulk Q&A complete · {result.get('published_count', len(drafts))} new questions in PR #{result.get('pr_number')}"
                )
                messagebox.showinfo(
                    "One bulk Q&A PR created",
                    f"Questions imported: {len(drafts)}\n"
                    f"New records in PR: {result.get('published_count', len(drafts))}\n"
                    f"Identical records already on the website: {result.get('skipped_count', 0)}\n\n"
                    f"Pull request: {result.get('pr_url')}\n\n"
                    "The separate question records and the lesson registry are included in one PR. "
                    "Students will see them only after review, merge and successful website deployment.",
                    parent=window,
                )
                if result.get("pr_url"):
                    webbrowser.open(result["pr_url"])
                window.destroy()
            except Exception as exc:
                self.status.set("Bulk Q&A was not published: " + str(exc))
                messagebox.showerror(
                    "Bulk Q&A publication failed",
                    "Your paste and local private drafts have been kept. No direct change was made to master.\n\n" + str(exc),
                    parent=window,
                )

        paste_box.bind("<KeyRelease>", clear_preview)
        action_row = ttk.Frame(shell)
        action_row.pack(fill="x", pady=(6, 0))
        ttk.Button(action_row, text="Preview questions", command=preview_questions).pack(side="left")
        copy_button = ttk.Button(action_row, text="Copy formatted Q&A", command=copy_formatted_qa, state="disabled")
        copy_button.pack(side="left", padx=7)
        insert_notes_button = None
        if insert_to_notes_available:
            insert_notes_button = ttk.Button(
                action_row, text="Add to Chapter Notes",
                command=insert_into_chapter_notes, state="disabled"
            )
            insert_notes_button.pack(side="left", padx=4)
        publish_button = ttk.Button(
            action_row, text="Create separate question records",
            command=create_batch_pr, state="disabled"
        )
        publish_button.pack(side="left", padx=7)
        ttk.Button(action_row, text="Close", command=window.destroy).pack(side="right")
        paste_box.focus_set()

    def _load_published(self):
        try:
            if not self._persist_before_selection_change(
                content_label=self.active_content_label or self.content_label.get(),
                context=self.active_context,
            ):
                return
            self.active_adapter = None
            self.record_source_var.set("")
            kind=CONTENT_TYPES[self.content_label.get()]
            ctx=self._context() if kind.startswith("school-") or kind=="bachelor-resource" else {"programme":"platform"}
            folders=[]
            if kind.startswith("school-"):
                mapdir={"school-notes":"notes","school-question":"questions","school-numerical":"questions","school-important":"important","school-assignment":"assignments","school-model-paper":"model-papers"}
                if kind == "school-notes": folders=[ROOT/"shared/data/editor-content/school", ROOT/"shared/data/editor-content/universal-studio/school/notes"]
                else: folders=[ROOT/"shared/data/editor-content/school"/mapdir[kind], ROOT/"shared/data/editor-content/universal-studio/school"/mapdir[kind]]
            elif kind=="bachelor-resource":folders=[ROOT/"shared/data/bachelors/editor-content"]
            elif kind in {"notice", "result", "calendar-event"}:
                platform_folder={"notice":"notices", "result":"results", "calendar-event":"calendar"}[kind]
                folders=[ROOT/"shared/data/editor-content/universal-studio/platform"/platform_folder]
            matches=[]
            for folder in folders:
                for path in folder.rglob("*.json") if folder.exists() else []:
                    try:r=json.loads(path.read_text(encoding="utf-8"))
                    except Exception:continue
                    if kind.startswith("school-") and (str(r.get("grade"))!=str(ctx.get("grade")) or r.get("subjectId")!=ctx.get("subjectId") or r.get("chapterId")!=ctx.get("chapterId")):continue
                    if kind=="school-question" and r.get("type")=="mcq": continue
                    if kind=="school-numerical" and r.get("type") not in {"numerical","derivation"}: continue
                    if kind=="bachelor-resource" and (r.get("courseId")!=ctx.get("courseId") or int(r.get("unitNumber",0))!=ctx.get("unitNumber")):continue
                    if kind.startswith("school-") or kind=="bachelor-resource":
                        if r.get("status") not in {"published", "verified"}: continue
                    elif kind == "notice":
                        if r.get("status") not in {"active", "archived", "expired"}: continue
                    elif kind == "result":
                        if not r.get("publicationStatus"): continue
                    elif kind == "calendar-event":
                        if r.get("status") not in {"Confirmed", "Scheduled Window", "Tentative", "Completed", "Updated", "Postponed"}: continue
                    matches.append((path,r))
            if not matches:messagebox.showinfo("No generated content found","No app-generated record of this type is present at the selected location. Legacy static TypeScript records remain read-only here.",parent=self);return
            chosen=simpledialog.askstring("Load published content","Available records:\n"+"\n".join(f"{i+1}. {r.get('title',p.stem)}" for i,(p,r) in enumerate(matches))+"\n\nEnter the number to load:",parent=self)
            if not chosen:return
            n=int(chosen)-1
            if not 0<=n<len(matches):raise ValueError("Choose a valid record number")
            path,r=matches[n];self.current_id=r.get("id",path.stem);self.title_var.set(r.get("title",r.get("questionText","Existing content")));self.summary_var.set(r.get("summary",""));self.question_var.set(r.get("questionText",r.get("question","")));self.body.delete("1.0","end")
            body_value = r.get("lessonText",r.get("content",r.get("fullVerifiedAnswer",r.get("finalAnswer",r.get("instructions",r.get("details",r.get("description",r.get("gradingSystemSummary",""))))))))
            if kind == "notice": body_value = r.get("details", "")
            elif kind == "calendar-event": body_value = r.get("description", "")
            elif kind == "result": body_value = r.get("gradingSystemSummary", r.get("summary", ""))
            self.body.insert("1.0",body_value)
            self.last_loaded={"createdAt":now_iso(),"sourcePath":path.relative_to(ROOT).as_posix()}
            if kind=="school-notes":fields={k:r.get(k) for k in ("definitions","formulas","stepByStepExamples","quickRevisionPoints","commonMistakesToAvoid","keyGlossary","sourceReferences")}
            elif kind=="notice":fields={k:v for k,v in r.items() if k not in {"id","title","summary","details"}}
            elif kind=="result":fields={k:v for k,v in r.items() if k not in {"id","title","summary","gradingSystemSummary"}}
            elif kind=="calendar-event":fields={k:v for k,v in r.items() if k not in {"id","title","description"}}
            else:fields={k:v for k,v in r.items() if k not in {"id","title","summary","lessonText","content","questionText","fullVerifiedAnswer","finalAnswer","status","grade","subjectId","chapterId","stream"}}
            self.fields.delete("1.0","end");self.fields.insert("1.0",json.dumps(fields,ensure_ascii=False,indent=2));self.active_context=ctx;self.active_content_label=self.content_label.get();self.status.set("Loaded an existing generated record. Save as draft, edit and publish a pull request to replace it safely.")
        except Exception as exc:messagebox.showerror("Could not load content",str(exc),parent=self)

    def _preview(self):
        try:
            draft = self._draft_data()
            fields = draft.get("fields", {})
            structured = bool(
                fields.get("sections") or fields.get("subQuestions") or
                fields.get("questions") or fields.get("officialPortals")
            )
            if not draft["title"] or not (draft["body"] or draft["question"] or structured):
                raise ValueError("Enter a title and content or structured questions before previewing.")
            self._preview_draft(draft)
        except Exception as exc:
            messagebox.showerror("Preview could not start", str(exc), parent=self)

    def _preview_draft(self, draft: dict) -> None:
        """Render any private local draft (including a school MCQ) in the website UI."""
        if not isinstance(draft, dict) or not str(draft.get("title") or "").strip():
            raise ValueError("A title is required before opening the website preview.")

        PREVIEW_ROOT.mkdir(parents=True, exist_ok=True)
        preview_id = uuid.uuid4().hex
        preview_payload = dict(draft)
        preview_payload["id"] = preview_id
        atomic_json(PREVIEW_ROOT / (preview_id + ".json"), preview_payload)

        process = getattr(self, "preview_server_process", None)
        port = getattr(self, "preview_server_port", None)
        if process is None or process.poll() is not None or not port:
            port = find_available_loopback_port()
            page_url, draft_url = build_preview_urls(port, preview_id)
            self._start_preview_server(port)
        else:
            page_url, draft_url = build_preview_urls(port, preview_id)

        self.status.set("Starting the local website renderer and verifying this saved draft…")
        self._open_preview_when_ready(page_url, draft_url, preview_id, attempts=120)

    def _start_preview_server(self, port: int) -> None:
        """Start an isolated Next.js development server on a dedicated loopback port."""
        if os.name == "nt":
            # Let cmd.exe resolve npm.cmd through PATH; quoting the full shim path
            # is unreliable when Node is installed beneath Program Files.
            command = [
                os.environ.get("COMSPEC", "cmd.exe"), "/d", "/c",
                f"npm run dev -- --hostname 127.0.0.1 --port {port}",
            ]
        else:
            npm = shutil.which("npm") or "npm"
            command = [
                npm, "run", "dev", "--",
                "--hostname", "127.0.0.1", "--port", str(port),
            ]

        log_path = DRAFT_ROOT / "preview-server.log"
        log_path.parent.mkdir(parents=True, exist_ok=True)
        log_handle = log_path.open("w", encoding="utf-8")
        try:
            process = subprocess.Popen(
                command,
                cwd=ROOT / "web",
                stdout=log_handle,
                stderr=subprocess.STDOUT,
                env=build_preview_server_env(),
                creationflags=getattr(subprocess, "CREATE_NEW_PROCESS_GROUP", 0),
                start_new_session=(os.name != "nt"),
            )
        finally:
            log_handle.close()

        self.preview_server_process = process
        self.preview_server_port = port
        self.preview_server_log = log_path

    def _preview_log_tail(self) -> str:
        path = getattr(self, "preview_server_log", DRAFT_ROOT / "preview-server.log")
        try:
            return "\n".join(path.read_text(encoding="utf-8", errors="replace").splitlines()[-35:])
        except OSError:
            return ""

    def _reuse_existing_preview_server(self, preview_id: str) -> tuple[str, str] | None:
        """Adopt the server named by Next.js, then verify the exact page and draft."""
        port = find_existing_preview_port(self._preview_log_tail())
        if port is None:
            return None
        self.preview_server_process = None
        self.preview_server_port = port
        return build_preview_urls(port, preview_id)

    def _open_preview_when_ready(
        self, page_url: str, draft_url: str, preview_id: str, attempts: int
    ) -> None:
        """Poll the local Next server off the Tk thread so the desktop UI stays responsive."""
        process = getattr(self, "preview_server_process", None)
        if process is not None and process.poll() is not None:
            reused = self._reuse_existing_preview_server(preview_id)
            if reused is None:
                self._show_preview_server_stopped()
                return
            page_url, draft_url = reused

        result = {"done": False, "ready": False}

        def check_server() -> None:
            try:
                result["ready"] = preview_server_ready(page_url, draft_url, preview_id)
            except Exception:
                result["ready"] = False
            finally:
                result["done"] = True

        threading.Thread(
            target=check_server,
            name="NEBNotesPreviewReadiness",
            daemon=True,
        ).start()

        def poll_result() -> None:
            try:
                if not self.winfo_exists():
                    return
            except tk.TclError:
                return

            active_process = getattr(self, "preview_server_process", None)
            if active_process is not None and active_process.poll() is not None:
                reused = self._reuse_existing_preview_server(preview_id)
                if reused is None:
                    self._show_preview_server_stopped()
                else:
                    self._open_preview_when_ready(
                        reused[0], reused[1], preview_id, attempts
                    )
                return

            if not result["done"]:
                self.after(100, poll_result)
                return

            if result["ready"]:
                opened = webbrowser.open(page_url, new=2)
                if opened:
                    self.status.set("Website preview opened · local only · not published")
                else:
                    self.status.set("Preview is ready, but no browser could be opened automatically.")
                    messagebox.showinfo(
                        "Preview is ready",
                        "The website preview is ready. Open this address in your browser:\n\n" + page_url,
                        parent=self,
                    )
                return

            if attempts > 0:
                self.after(
                    900,
                    lambda: self._open_preview_when_ready(
                        page_url, draft_url, preview_id, attempts - 1
                    ),
                )
                return

            self.status.set("Website preview did not become ready.")
            details = self._preview_log_tail()
            message = (
                "The Next.js server did not serve both the preview page and its saved draft. "
                "This can be caused by a Next.js startup/build-cache error or a competing development server; "
                "it does not necessarily mean npm dependencies are missing. "
                "Review the preview-server.log details below. No content was published."
            )
            if details:
                message += "\n\nLatest server output:\n" + details[-5000:]
            messagebox.showerror("Preview unavailable", message, parent=self)

        self.after(100, poll_result)

    def _show_preview_server_stopped(self) -> None:
        self.status.set("Website preview server stopped before it became ready.")
        details = self._preview_log_tail()
        message = "The local Next.js preview server exited before the preview loaded."
        if details:
            message += "\n\nLatest server output:\n" + details[-5000:]
        messagebox.showerror("Preview server stopped", message, parent=self)

    def _convert_date_values(self, raw: str | None = None, system: str | None = None) -> dict:
        return convert_repository_date(ROOT, system or self.date_system.get(), raw if raw is not None else self.date_ad.get())

    def _convert_date(self):
        try:
            converted=self._convert_date_values()
            fields=self._read_fields();kind=CONTENT_TYPES[self.content_label.get()]
            if kind=="notice":fields.update({"publishedAtBS":converted["dateBS"],"publishedAtAD":converted["dateAD"],"publishedAtISO":converted["isoDate"]})
            elif kind=="result":fields.update({"publishedDateBS":converted["dateBS"],"publishedDateAD":converted["dateAD"]})
            elif kind=="calendar-event":fields.update({"dateBS":converted["dateBS"],"dateAD":converted["dateAD"],"isoDate":converted["isoDate"],"yearBS":converted["yearBS"],"monthBS":converted["monthBS"],"dayBS":converted["dayBS"],"yearAD":converted["yearAD"],"monthAD":converted["monthAD"],"dayAD":converted["dayAD"]})
            fields["dateConversionSource"]={"enteredSystem":self.date_system.get(),"enteredValue":self.date_ad.get().strip(),"converter":"repository nepdate-core via calendarEngine"}
            self._write_fields(fields)
            self.status.set(f"Date converted with nepdate-core: {converted['dateBS']} ↔ {converted['dateAD']}")
        except Exception as exc:messagebox.showerror("Date conversion failed",str(exc),parent=self)

    def _prepare_notice_date(self, draft: dict) -> dict:
        """Complete notice publication metadata automatically before validation/publishing."""
        before=dict(draft.get("fields") or {})
        normalized=normalize_notice_publication_fields(draft,ROOT)
        after=normalized.get("fields",{})
        if after != before:
            self._write_fields(after)
            self.status.set("Notice publication date normalized automatically from the date control.")
        return normalized

    def _publish_existing_static_record(self):
        """Update an existing static registry item through a reviewable GitHub PR."""
        adapter = self.active_adapter
        if not adapter or adapter.save_route != "static-pr":
            raise ValueError("Select a repository-backed record before preparing a static update.")
        rel_path = adapter.source_path or find_static_source_module(ROOT, adapter.record_id)
        if not rel_path:
            raise ValueError(
                f"Could not locate the repository source for '{adapter.record_id}'. "
                "The existing record was not modified."
            )
        updated = adapter.build_static_record_update(
            title=self.title_var.get(),
            summary=self.summary_var.get(),
            body=self.body.get("1.0", "end").rstrip("\n"),
        )
        if updated == adapter.original_snapshot:
            raise ValueError("No supported fields changed. The original static record remains unchanged.")
        if not messagebox.askyesno(
            "Prepare existing-record GitHub PR",
            f"Update this exact repository-backed record?\n\n"
            f"ID: {adapter.record_id}\nType: {adapter.content_type}\nSource: {adapter.source}\nFile: {rel_path}\n\n"
            "The original nested fields, attachments, answer keys and metadata are preserved. "
            "A reviewable GitHub PR will be created; master and the live website will not be changed now.",
            parent=self,
        ):
            return
        result = publish_static_record_pr(
            ROOT,
            rel_path,
            updated,
            mode="update",
            commit_message=f"content-studio: update {adapter.content_type} {adapter.record_id}",
        )
        if result.get("prUrl"):
            self.status.set(f"Static update PR prepared for {adapter.record_id}; review required.")
            messagebox.showinfo(
                "Static update PR prepared",
                f"Pull request: {result['prUrl']}\n\n"
                f"Source file: {rel_path}\n"
                "Review the complete diff and preview before merging. The live website has not changed yet.",
                parent=self,
            )
            webbrowser.open(result["prUrl"])
        else:
            messagebox.showwarning(
                "GitHub branch prepared",
                f"Branch: {result.get('branch', '')}\nSource file: {rel_path}\n"
                f"{result.get('prNotice') or 'GitHub CLI did not return a PR URL.'}",
                parent=self,
            )

    def _publish(self):
        try:
            if self.active_adapter:
                route = self.active_adapter.save_route
                if route == "static-pr":
                    self._publish_existing_static_record()
                    return
                if route == "site-content" or route == "bachelor-resources":
                    message = "This is an existing D1-managed record. Use 'Update in D1 (Admin)' so the exact record ID, version and structured fields are preserved."
                elif route == "calendar-events":
                    message = "This is an existing calendar event. Use the dedicated Academic Calendar manager; the generic publisher would create a separate record."
                else:
                    message = "This record is read-only in the current Studio. No copy or duplicate will be published."
                messagebox.showerror("Existing record requires source-specific editing", message, parent=self)
                return
            # Snapshot first, before parsing/validation/network calls. A malformed
            # Advanced-fields JSON edit must never cause the rest of the form to be lost.
            recovery=self._draft_data(allow_invalid_fields=True)
            if not recovery["title"]:raise ValueError("Title is required. Your current form remains open and unchanged.")
            DRAFT_ROOT.mkdir(parents=True,exist_ok=True)
            atomic_json(DRAFT_ROOT/(recovery["id"]+".json"),recovery)
            atomic_json(DRAFT_ROOT/"recovery.json",recovery)
            self.current_id=recovery["id"]
            kind=CONTENT_TYPES[self.content_label.get()]
            if "fieldsText" in recovery:
                raise ValueError("Your content has been saved safely as a private draft. The Structured fields panel is not valid JSON yet; correct that panel before publishing. The rest of your notes have not been removed.")
            d=self._draft_data();kind=CONTENT_TYPES[self.content_label.get()]
            if kind=="notice":
                d=self._prepare_notice_date(d)
                # Persist the completed canonical dates into the private draft before any network operation.
                atomic_json(DRAFT_ROOT/(d["id"]+".json"),d);atomic_json(DRAFT_ROOT/"recovery.json",d)
            if kind=="school-mcq-draft":raise ValueError("MCQ publishing is blocked because QuizPlayer exposes answer keys in client data. The draft remains local/private.")
            if kind not in SUPPORTED:raise ValueError("This content type has no verified student-facing registry adapter")
            review = publication_review_summary(d,self.courses,self.school)
            auto_merge=False
            prompt=("This will validate the content, create a clean worktree from latest origin/master, push a new content branch and open a review-ready GitHub PR. It will not merge or deploy automatically; review the checks and merge it to publish the live website.\n\n" + review + "\n\nContinue?")
            if not messagebox.askyesno("Review exact publishing scope",prompt,parent=self):return
            self.status.set("Private draft saved ✓ · validating and preparing a clean worktree from latest GitHub master…");self.update_idletasks()
            result=publish_draft(d,ROOT,auto_merge_after_checks=auto_merge)
            try:self._record_publication(d,result)
            except Exception as history_error:self.status.set("PR created, but its local history entry could not be saved: "+str(history_error))
            action_label="Existing PR reused" if result.get("existing") else "PR created"
            self.status.set(f"Draft saved ✓ · validation passed ✓ · PR #{result['pr_number']} {action_label.lower()} ✓")
            media_count = len(result.get("media_asset_paths", []))
            staged_count = len(result.get("staged_paths", []))
            messagebox.showinfo("GitHub publication PR",f"GitHub publication workflow completed.\n\nPR: {result['pr_url']}\nBranch: {result['branch']}\nCommit: {result['commit'][:12]}\nRecord: {result.get('published_record_path','')}\nMedia files included: {media_count}\nFiles staged (record + media + required indexes): {staged_count}\n\n{result.get('auto_merge_message','Manual review PR created; not merged.')}\n\nThe Studio never pushes directly to master or bypasses required checks.",parent=self)
            webbrowser.open(result["pr_url"])
        except Exception as exc:
            self.status.set("Publishing failed: "+str(exc));messagebox.showerror("Could not publish",str(exc),parent=self)
    def _stop_preview_server(self) -> None:
        """Stop only the local preview server started by this Studio instance."""
        process = getattr(self, "preview_server_process", None)
        if process is None or process.poll() is not None:
            return
        try:
            if os.name == "nt":
                subprocess.run(
                    ["taskkill", "/PID", str(process.pid), "/T", "/F"],
                    stdout=subprocess.DEVNULL,
                    stderr=subprocess.DEVNULL,
                    check=False,
                    timeout=8,
                    creationflags=getattr(subprocess, "CREATE_NO_WINDOW", 0),
                )
            else:
                import signal
                try:
                    os.killpg(process.pid, signal.SIGTERM)
                except OSError:
                    process.terminate()
                try:
                    process.wait(timeout=3)
                except subprocess.TimeoutExpired:
                    try:
                        os.killpg(process.pid, signal.SIGKILL)
                    except OSError:
                        process.kill()
        except Exception:
            try:
                process.terminate()
            except Exception:
                pass

    def _close(self):
        if getattr(self, "_closing", False):
            return
        saved = self._persist_before_selection_change(
            content_label=self.active_content_label or self.content_label.get(),
            context=self.active_context,
        )
        if not saved:
            close_anyway = messagebox.askyesno(
                "Close Python Studio?",
                "A fresh local save could not be completed or verified. The editor is still open.\n\n"
                "Choose Yes to close Python Studio now. Any text not present in Saved Drafts may be lost.\n"
                "Choose No to keep the editor open and try saving again.",
                parent=self,
            )
            if not close_anyway:
                return
        self._closing = True
        self._stop_preview_server()
        self.destroy()


def main() -> int:
    if sys.version_info < (3, 10):
        raise RuntimeError("NEB Notes Nepal Content Studio requires Python 3.10 or newer")
    migration_error = ""
    try:
        migration = migrate_legacy_drafts()
        if migration["copied"] or migration["conflicts"]:
            print(
                "Legacy draft copy completed: "
                f"{migration['copied']} copied, {migration['unchanged']} identical, "
                f"{migration['conflicts']} name conflicts preserved under Legacy Imports."
            )
    except Exception as exc:
        # A migration failure must not delete originals or prevent the owner
        # from opening the editor. The visible warning identifies the failure.
        migration_error = str(exc)
    app=ContentStudio()
    if migration_error:
        messagebox.showwarning(
            "Legacy draft migration incomplete",
            "Python Studio opened, but one or more legacy draft files could not be copied. "
            "Original folders were not deleted. Back up the draft folders and resolve "
            f"the reported error before relying on the new draft location.\n\n{migration_error}",
            parent=app,
        )
    app.mainloop()
    return 0

if __name__=="__main__":
    try:raise SystemExit(main())
    except Exception as exc:
        try:messagebox.showerror("NEB Notes Nepal — Content Studio",str(exc))
        except Exception:print(exc)
        raise
