#!/usr/bin/env python3
"""One-window, no-AI publisher for school Grades 6–12 and TU B.Sc. CSIT."""
from __future__ import annotations

import hashlib
import json
import os
import re
import shutil
import subprocess
import tempfile
import tkinter as tk
import uuid
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from tkinter import filedialog, messagebox, simpledialog, ttk
from urllib.parse import parse_qs, urlparse

ROOT = Path(__file__).resolve().parents[1]
SCHOOL_CATALOG_FILE = Path.home() / ".nebnotes-notes-editor-catalog.json"
SCHOOL_CATALOG_SCRIPT = Path("scripts/generate_notes_editor_catalog.ts")
SCHOOL_CONTENT = Path("shared/data/editor-content/school")
SCHOOL_INDEX = Path("shared/data/editorGeneratedSchoolNotes.ts")
BACHELOR_CONTENT = Path("shared/data/bachelors/editor-content")
BACHELOR_PUBLIC_INDEX = Path("shared/data/bachelors/editorGeneratedPublic.ts")
BACHELOR_PROTECTED_INDEX = Path("shared/data/bachelors/editorGeneratedProtected.ts")
COURSE_FILES = [
    Path("shared/data/bachelors/csitCoursesSem1to4.ts"),
    Path("shared/data/bachelors/csitCoursesSem5to6.ts"),
    Path("shared/data/bachelors/csitCoursesSem7to8.ts"),
]
DRAFT_ROOT = Path.home() / ".nebnotes-unified-content-editor" / "drafts"
SCHOOL_MODE = "School — Grades 6–12"
BACHELOR_MODE = "Bachelor's — TU B.Sc. CSIT"


def git(cwd: Path, *args: str, check: bool = True):
    result = subprocess.run(
        ["git", *map(str, args)], cwd=str(cwd), text=True,
        encoding="utf-8", errors="replace", capture_output=True,
    )
    if check and result.returncode:
        detail = (result.stderr or result.stdout).strip()
        raise RuntimeError(detail or "Git command failed.")
    return result


def slug(value: str) -> str:
    return re.sub(r"[^a-zA-Z0-9-]+", "-", str(value)).strip("-").lower() or "notes"


def strip_trailing_commas(source: str) -> str:
    output, quoted, quote, escaped, index = [], False, "", False, 0
    while index < len(source):
        char = source[index]
        if quoted:
            output.append(char)
            if escaped:
                escaped = False
            elif char == "\\":
                escaped = True
            elif char == quote:
                quoted = False
            index += 1
            continue
        if char in "\"'":
            quoted, quote = True, char
            output.append(char)
            index += 1
            continue
        if char == ",":
            look = index + 1
            while look < len(source) and source[look].isspace():
                look += 1
            if look < len(source) and source[look] in "]}":
                index += 1
                continue
        output.append(char)
        index += 1
    return "".join(output)


def load_courses(repo: Path) -> list[dict]:
    records = []
    for relative in COURSE_FILES:
        source = (repo / relative).read_text(encoding="utf-8-sig")
        match = re.search(r"=\s*(\[.*\])\s*;\s*$", source, re.S)
        if not match:
            raise RuntimeError("Could not read CSIT course catalogue: " + relative.as_posix())
        rows = json.loads(strip_trailing_commas(match.group(1)))
        if not isinstance(rows, list):
            raise RuntimeError("Unexpected CSIT course catalogue format.")
        records.extend(rows)
    return sorted(records, key=lambda row: (row.get("semesterNumber", 99), row.get("courseCode", "")))


def save_json(path: Path, data: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temporary = path.with_suffix(path.suffix + ".tmp")
    temporary.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temporary.replace(path)


def image_refs(text: str) -> list[str]:
    return sorted(set(re.findall(r"!\[[^\]]*\]\((/images/(?:notes|csit)/[^)\s]+)\)", text)))


def check_image(path: Path) -> None:
    raw = path.read_bytes()
    extension = path.suffix.lower()
    if extension not in (".png", ".jpg", ".jpeg", ".webp", ".svg") or not raw or len(raw) > 5 * 1024 * 1024:
        raise ValueError("Use PNG, JPG, WebP or SVG images smaller than 5 MB.")
    if extension == ".png" and not raw.startswith(b"\x89PNG\r\n\x1a\n"):
        raise ValueError("The selected PNG file is invalid.")
    if extension in (".jpg", ".jpeg") and not raw.startswith(b"\xff\xd8\xff"):
        raise ValueError("The selected JPEG file is invalid.")
    if extension == ".webp" and not (raw.startswith(b"RIFF") and raw[8:12] == b"WEBP"):
        raise ValueError("The selected WebP file is invalid.")
    if extension == ".svg":
        if b"<!DOCTYPE" in raw.upper() or b"<!ENTITY" in raw.upper():
            raise ValueError("SVG document/entity declarations are blocked.")
        root = ET.fromstring(raw)
        if root.tag.rsplit("}", 1)[-1].lower() != "svg":
            raise ValueError("The selected SVG file is invalid.")
        for node in root.iter():
            if node.tag.rsplit("}", 1)[-1].lower() in ("script", "foreignobject", "iframe", "object", "embed"):
                raise ValueError("The SVG contains an unsafe element.")
            values = [str(value).lower() for value in node.attrib.values()]
            if node.text:
                values.append(node.text.lower())
            if any(key.rsplit("}", 1)[-1].lower().startswith("on") for key in node.attrib):
                raise ValueError("The SVG contains an event handler.")
            for value in values:
                if (
                    "javascript:" in value or "data:" in value
                    or "http://" in value or "https://" in value or "@import" in value
                    or ("url(" in value and not re.search(r"url\(\s*#[\w.:-]+\s*\)", value))
                ):
                    raise ValueError("The SVG contains an unsafe or external reference.")


def summary_text(content: str, title: str) -> str:
    lines = []
    for line in content.splitlines():
        line = line.strip()
        if not line or line.startswith("#") or line.startswith("|") or line.startswith(chr(96) * 3):
            continue
        lines.append(line)
        if len(" ".join(lines)) > 400:
            break
    summary = " ".join(" ".join(lines).split()) or title
    return summary[:397] + "..." if len(summary) > 400 else summary


def make_temp_worktree(base_sha: str) -> Path:
    path = Path(tempfile.gettempdir()) / ("nebnotes-publish-" + uuid.uuid4().hex[:12])
    git(ROOT, "worktree", "add", "--detach", str(path), base_sha)
    return path


def remove_temp_worktree(path: Path | None) -> None:
    if path is None:
        return
    git(ROOT, "worktree", "remove", "--force", str(path), check=False)
    shutil.rmtree(path, ignore_errors=True)


def load_latest_catalogues():
    """Read current catalogues from GitHub master without altering the user's worktree."""
    remote = git(ROOT, "remote", "get-url", "origin").stdout.strip()
    if not re.search(r"github\.com[:/]krishnakumar-hq/nebnotes(?:\.git)?$", remote, re.I):
        raise RuntimeError("This editor must be inside the krishnakumar-hq/nebnotes repository.")
    git(ROOT, "fetch", "origin", "master")
    base = git(ROOT, "rev-parse", "origin/master").stdout.strip()
    snapshot = make_temp_worktree(base)
    try:
        cli_candidates = [
            ROOT / "web/node_modules/tsx/dist/cli.mjs",
            ROOT / "node_modules/tsx/dist/cli.mjs",
        ]
        cli = next((path for path in cli_candidates if path.is_file()), None)
        if cli is None:
            raise RuntimeError("Node/tsx is missing. Install the repository's dependencies before opening the editor.")
        generator = snapshot / SCHOOL_CATALOG_SCRIPT
        if not generator.is_file():
            raise RuntimeError("The latest GitHub curriculum catalogue generator is missing.")
        generated = subprocess.run(
            ["node", str(cli), str(generator)], cwd=str(snapshot), text=True,
            encoding="utf-8", errors="replace", capture_output=True,
        )
        if generated.returncode:
            raise RuntimeError((generated.stderr or generated.stdout).strip() or "Could not load the latest school curriculum.")
        school_data = json.loads(SCHOOL_CATALOG_FILE.read_text(encoding="utf-8"))
        courses = load_courses(snapshot)
        return school_data, courses
    finally:
        remove_temp_worktree(snapshot)


def write_school_registry(repo: Path) -> None:
    files = sorted((repo / SCHOOL_CONTENT).rglob("*.note.json")) if (repo / SCHOOL_CONTENT).exists() else []
    lines = [
        "// Generated by scripts/nebnotes_unified_content_editor.py. Do not edit by hand.",
        "import type { ChapterNote } from '../types';",
    ]
    for index, path in enumerate(files):
        relative = Path(os.path.relpath(path, (repo / SCHOOL_INDEX).parent)).as_posix()
        lines.append(f"import note{index} from './{relative}';")
    lines += ["", "export const EDITOR_SCHOOL_NOTES: ChapterNote[] = ["]
    lines += [f"  note{index} as ChapterNote," for index in range(len(files))]
    lines += ["];", ""]
    target = repo / SCHOOL_INDEX
    target.parent.mkdir(parents=True, exist_ok=True)
    target.write_text("\n".join(lines), encoding="utf-8")


def write_bachelor_registries(repo: Path) -> None:
    courses = load_courses(repo)
    course_map = {course["id"]: course for course in courses}
    public_rows, protected_rows = [], []
    files = sorted((repo / BACHELOR_CONTENT).rglob("*.json")) if (repo / BACHELOR_CONTENT).exists() else []
    for path in files:
        item = json.loads(path.read_text(encoding="utf-8"))
        if item.get("status") not in ("published", "verified"):
            raise RuntimeError("A draft was found in the published CSIT content folder: " + str(path.relative_to(repo)))
        course = course_map.get(item.get("courseId"))
        unit_number = item.get("unitNumber")
        unit = next((row for row in course.get("units", []) if row.get("unitNumber") == unit_number), None) if course else None
        if not unit or unit.get("id") != item.get("unitId"):
            raise RuntimeError("CSIT course/unit ID mismatch in " + str(path.relative_to(repo)))

        (public_rows if unit_number == 1 else protected_rows).append((path, item))

    def write_registry(target: Path, rows: list[tuple[Path, dict]], export: str) -> None:
        lines = [
            "// Generated by scripts/nebnotes_unified_content_editor.py. Do not edit by hand.",
            "import type { BachelorCourseResource } from '../../types/bachelors';",
        ]
        for index, (path, _item) in enumerate(rows):
            relative = Path(os.path.relpath(path, target.parent)).as_posix()
            lines.append(f"import resource{index} from './{relative}';")
        lines += ["", f"export const {export}: BachelorCourseResource[] = ["]
        lines += [f"  resource{index} as BachelorCourseResource," for index in range(len(rows))]
        lines += ["];", ""]
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text("\n".join(lines), encoding="utf-8")

    write_registry(repo / BACHELOR_PUBLIC_INDEX, public_rows, "EDITOR_PUBLIC_BACHELOR_RESOURCES")
    write_registry(repo / BACHELOR_PROTECTED_INDEX, protected_rows, "EDITOR_PROTECTED_BACHELOR_RESOURCES")


class UnifiedContentEditor(tk.Tk):
    def __init__(self):
        super().__init__()
        if not (ROOT / ".git").exists():
            raise RuntimeError("Run this editor from inside your NEB Notes Nepal repository.")
        self.school_data, self.courses = load_latest_catalogues()
        self.school_subjects = self.school_data.get("subjects", [])
        self.school_chapters = self.school_data.get("chapters", [])
        self.school_subject_map, self.school_chapter_map = {}, {}
        self.course_map, self.unit_map = {}, {}
        self.current_resource_rel = None
        self.active_key = None
        self.existing_map = {}
        self.title_text = tk.StringVar()
        self.summary = tk.StringVar()
        self.programme = tk.StringVar(value=SCHOOL_MODE)
        self.school_grade = tk.StringVar(value="6")
        self.school_subject = tk.StringVar()
        self.school_chapter = tk.StringVar()
        self.semester = tk.StringVar(value="1")
        self.course = tk.StringVar()
        self.unit = tk.StringVar()
        self.existing_choice = tk.StringVar()
        self.status = tk.StringVar(value="Choose a programme and chapter/unit, then write one complete Notes & Content document.")
        self.title("NEB Notes Nepal — Unified Content Editor")
        self.geometry("1160x790")
        self.minsize(900, 650)
        self.configure(bg="#F7F7F5")
        self.build_ui()
        self.change_grade()
        self.change_semester()
        self.show_programme()

    def build_ui(self):
        style = ttk.Style(self)
        try:
            style.theme_use("clam")
        except tk.TclError:
            pass
        style.configure("TFrame", background="#F7F7F5")
        style.configure("TLabel", background="#F7F7F5", foreground="#1D1D1F", font=("Segoe UI", 9))
        style.configure("TLabelframe", background="#FFFFFF")
        style.configure("TLabelframe.Label", background="#F7F7F5", font=("Segoe UI", 9, "bold"))
        style.configure("TButton", padding=7)
        style.configure("Publish.TButton", background="#247A3B", foreground="white", padding=(15, 10), font=("Segoe UI", 10, "bold"))
        outer = ttk.Frame(self, padding=14)
        outer.pack(fill="both", expand=True)
        ttk.Label(outer, text="NEB Notes Nepal", font=("Segoe UI", 20, "bold")).pack(anchor="w")
        ttk.Label(
            outer, text="One editor for Grades 6–12 and TU B.Sc. CSIT • No AI • One complete Notes & Content document",
            foreground="#555",
        ).pack(anchor="w", pady=(0, 9))

        selector = ttk.LabelFrame(outer, text="1. Choose programme and curriculum location", padding=9)
        selector.pack(fill="x", pady=(0, 8))
        row = ttk.Frame(selector)
        row.pack(fill="x", pady=(0, 7))
        ttk.Label(row, text="Programme").pack(side="left")
        programme_box = ttk.Combobox(
            row, textvariable=self.programme, values=[SCHOOL_MODE, BACHELOR_MODE],
            state="readonly", width=34,
        )
        programme_box.pack(side="left", padx=7)
        programme_box.bind("<<ComboboxSelected>>", lambda _event: self.show_programme())

        self.school_frame = ttk.Frame(selector)
        ttk.Label(self.school_frame, text="Grade").pack(side="left")
        grade_box = ttk.Combobox(self.school_frame, textvariable=self.school_grade, values=[str(n) for n in range(6, 13)], state="readonly", width=6)
        grade_box.pack(side="left", padx=5)
        grade_box.bind("<<ComboboxSelected>>", lambda _event: self.change_grade())
        ttk.Label(self.school_frame, text="Subject").pack(side="left")
        self.school_subject_box = ttk.Combobox(self.school_frame, textvariable=self.school_subject, state="readonly", width=34)
        self.school_subject_box.pack(side="left", padx=5, fill="x", expand=True)
        self.school_subject_box.bind("<<ComboboxSelected>>", lambda _event: self.change_subject())
        ttk.Label(self.school_frame, text="Chapter").pack(side="left")
        self.school_chapter_box = ttk.Combobox(self.school_frame, textvariable=self.school_chapter, state="readonly", width=39)
        self.school_chapter_box.pack(side="left", padx=5, fill="x", expand=True)
        self.school_chapter_box.bind("<<ComboboxSelected>>", lambda _event: self.context_changed())

        self.bachelor_frame = ttk.Frame(selector)
        ttk.Label(self.bachelor_frame, text="Semester").pack(side="left")
        semester_box = ttk.Combobox(self.bachelor_frame, textvariable=self.semester, values=[str(n) for n in range(1, 9)], state="readonly", width=6)
        semester_box.pack(side="left", padx=5)
        semester_box.bind("<<ComboboxSelected>>", lambda _event: self.change_semester())
        ttk.Label(self.bachelor_frame, text="Course").pack(side="left")
        self.course_box = ttk.Combobox(self.bachelor_frame, textvariable=self.course, state="readonly", width=44)
        self.course_box.pack(side="left", padx=5, fill="x", expand=True)
        self.course_box.bind("<<ComboboxSelected>>", lambda _event: self.change_course())
        ttk.Label(self.bachelor_frame, text="Unit").pack(side="left")
        self.unit_box = ttk.Combobox(self.bachelor_frame, textvariable=self.unit, state="readonly", width=38)
        self.unit_box.pack(side="left", padx=5, fill="x", expand=True)
        self.unit_box.bind("<<ComboboxSelected>>", lambda _event: self.context_changed())

        existing = ttk.LabelFrame(outer, text="2. Existing published notes and local drafts", padding=8)
        existing.pack(fill="x", pady=(0, 8))
        row = ttk.Frame(existing)
        row.pack(fill="x")
        self.existing_box = ttk.Combobox(row, textvariable=self.existing_choice, state="readonly")
        self.existing_box.pack(side="left", fill="x", expand=True)
        ttk.Button(row, text="Load selected", command=self.load_existing).pack(side="left", padx=5)
        ttk.Button(row, text="New content", command=self.new_content).pack(side="left")

        info = ttk.LabelFrame(outer, text="3. Notes information", padding=8)
        info.pack(fill="x", pady=(0, 8))
        row = ttk.Frame(info)
        row.pack(fill="x")
        ttk.Label(row, text="Title").pack(side="left")
        ttk.Entry(row, textvariable=self.title_text, font=("Segoe UI", 10)).pack(side="left", fill="x", expand=True, padx=6)
        ttk.Label(row, text="Short description (optional)").pack(side="left")
        ttk.Entry(row, textvariable=self.summary, width=38).pack(side="left", padx=6)

        content = ttk.LabelFrame(outer, text="4. Notes & Content — paste the complete notes in this single box", padding=8)
        content.pack(fill="both", expand=True, pady=(0, 8))
        toolbar = ttk.Frame(content)
        toolbar.pack(fill="x", pady=(0, 6))
        for label, value in [
            ("Heading", "\n## Heading\n"), ("Bold", "**important text**"),
            ("Equation", "\n$$\nA + B = C\n$$\n"),
            ("Table", "\n| Heading | Details |\n|---|---|\n| Item | Explanation |\n"),
            ("Code / Truth table", "\n" + chr(96) * 3 + "text\nWrite here\n" + chr(96) * 3 + "\n"),
        ]:
            ttk.Button(toolbar, text=label, command=lambda text=value: self.insert_text(text)).pack(side="left", padx=(0, 4))
        ttk.Button(toolbar, text="Insert image at cursor…", command=self.add_image).pack(side="left", padx=4)
        ttk.Button(toolbar, text="Insert YouTube / Vimeo video…", command=self.add_video).pack(side="left", padx=4)
        self.notes = tk.Text(content, wrap="word", undo=True, font=("Segoe UI", 10), padx=10, pady=9)
        self.notes.pack(fill="both", expand=True)
        ttk.Label(content, text="Use Markdown headings, explanations, worked examples, numericals, tables, formulas, diagrams and image references in this one document.", foreground="#555").pack(anchor="w", pady=(5, 0))

        actions = ttk.LabelFrame(outer, text="5. Save draft or publish", padding=8)
        actions.pack(fill="x")
        row = ttk.Frame(actions)
        row.pack(fill="x")
        ttk.Button(row, text="Load latest draft", command=self.load_draft).pack(side="left", padx=3)
        ttk.Button(row, text="Preview", command=self.preview).pack(side="left", padx=3)
        ttk.Button(row, text="Save Draft — local only", command=self.save_draft).pack(side="left", padx=3)
        ttk.Button(row, text="PUBLISH DIRECTLY TO WEBSITE", style="Publish.TButton", command=self.publish).pack(side="right", padx=3)
        ttk.Label(outer, textvariable=self.status, foreground="#286B35", wraplength=1100).pack(anchor="w", pady=(7, 0))
        self.bind_all("<Control-s>", lambda _event: self.save_draft())

    def show_programme(self):
        if self.active_key:
            self.save_draft_for_key(self.active_key)
        self.active_key = None
        self.current_resource_rel = None
        self.new_content()
        if self.programme.get() == SCHOOL_MODE:
            self.bachelor_frame.pack_forget()
            self.school_frame.pack(fill="x")
        else:
            self.school_frame.pack_forget()
            self.bachelor_frame.pack(fill="x")
        self.context_changed()

    def change_grade(self):
        rows = [row for row in self.school_subjects if str(row.get("grade")) == self.school_grade.get()]
        rows.sort(key=lambda row: (row.get("displayOrder", 999), row.get("name", "")))
        self.school_subject_map = {
            f"{row.get('name', 'Subject')} ({row.get('code', row.get('id', ''))})": row
            for row in rows
        }
        values = list(self.school_subject_map)
        self.school_subject_box["values"] = values
        self.school_subject.set(values[0] if values else "")
        self.change_subject()

    def change_subject(self):
        subject = self.school_subject_map.get(self.school_subject.get())
        rows = [row for row in self.school_chapters if subject and row.get("subjectId") == subject.get("id")]
        rows.sort(key=lambda row: (row.get("number", 999), row.get("lessonNumber", 999), row.get("title", "")))
        self.school_chapter_map = {}
        for index, chapter in enumerate(rows, 1):
            number = chapter.get("lessonNumber") or chapter.get("number") or index
            self.school_chapter_map[f"{number}. {chapter.get('title', 'Chapter')}"] = chapter
        values = list(self.school_chapter_map)
        self.school_chapter_box["values"] = values
        self.school_chapter.set(values[0] if values else "")
        self.context_changed()

    def change_semester(self):
        rows = [row for row in self.courses if int(row.get("semesterNumber", 0)) == int(self.semester.get())]
        self.course_map = {f"{row['courseCode']} — {row['title']}": row for row in rows}
        values = list(self.course_map)
        self.course_box["values"] = values
        self.course.set(values[0] if values else "")
        self.change_course()

    def change_course(self):
        course = self.course_map.get(self.course.get())
        units = course.get("units", []) if course else []
        self.unit_map = {f"Unit {row['unitNumber']} — {row['title']}": row for row in units}
        values = list(self.unit_map)
        self.unit_box["values"] = values
        self.unit.set(values[0] if values else "")
        self.context_changed()

    def context(self):
        if self.programme.get() == SCHOOL_MODE:
            subject = self.school_subject_map.get(self.school_subject.get())
            chapter = self.school_chapter_map.get(self.school_chapter.get())
            if not subject or not chapter:
                return None
            identity = self.school_grade.get() + ":" + subject["id"] + ":" + chapter["id"]
            return {
                "kind": "school", "key": "school:" + identity, "grade": self.school_grade.get(),
                "subject": subject, "chapter": chapter,
                "default_title": chapter.get("title", "Notes & Content"),
            }
        course = self.course_map.get(self.course.get())
        unit = self.unit_map.get(self.unit.get())
        if not course or not unit:
            return None
        identity = course["id"] + ":" + str(unit["unitNumber"])
        return {
            "kind": "bachelor", "key": "bachelor:" + identity, "course": course, "unit": unit,
            "default_title": unit.get("title", "Notes & Concepts"),
        }

    def context_changed(self):
        current = self.context()
        if not current:
            return
        if current["key"] == self.active_key:
            return
        if self.active_key:
            self.save_draft_for_key(self.active_key)
        self.active_key = current["key"]
        self.current_resource_rel = None
        self.new_content()
        self.title_text.set(current["default_title"])
        self.refresh_existing()
        self.status.set("Ready: " + self.context_label(current) + ". Paste one complete Notes & Content document.")

    def context_label(self, current=None):
        current = current or self.context()
        if not current:
            return "No curriculum item selected"
        if current["kind"] == "school":
            return f"Grade {current['grade']} • {current['subject'].get('name')} • {current['chapter'].get('title')}"
        return f"TU B.Sc. CSIT • Semester {current['course']['semesterNumber']} • {current['course']['courseCode']} • Unit {current['unit']['unitNumber']}"

    def school_target(self, current) -> Path:
        subject, chapter = current["subject"], current["chapter"]
        note_id = "school-" + hashlib.sha256(
            (current["grade"] + ":" + subject["id"] + ":" + chapter["id"]).encode("utf-8")
        ).hexdigest()[:12]
        return SCHOOL_CONTENT / ("grade-" + current["grade"]) / slug(subject["id"]) / slug(chapter["id"]) / note_id / (note_id + ".note.json")

    def bachelor_folder(self, current) -> Path:
        return BACHELOR_CONTENT / current["course"]["id"] / ("unit-" + str(current["unit"]["unitNumber"]))

    def draft_path(self, key: str) -> Path:
        name = hashlib.sha256(key.encode("utf-8")).hexdigest()[:20] + ".json"
        return DRAFT_ROOT / name

    def draft_data(self) -> dict:
        current = self.context()
        if not current:
            raise ValueError("Select a grade/subject/chapter or semester/course/unit first.")
        title = self.title_text.get().strip()
        content = self.notes.get("1.0", "end-1c").strip()
        if not title or not content:
            raise ValueError("Enter a title and the complete Notes & Content.")
        return {
            "contextKey": current["key"], "programme": current["kind"], "title": title[:250],
            "summary": self.summary.get().strip()[:500], "content": content,
            "savedAt": datetime.now(timezone.utc).isoformat(),
        }

    def save_draft_for_key(self, key: str) -> None:
        content = self.notes.get("1.0", "end-1c").strip()
        title = self.title_text.get().strip()
        if not key or not content or not title:
            return
        save_json(self.draft_path(key), {
            "contextKey": key, "title": title, "summary": self.summary.get().strip(),
            "content": content, "savedAt": datetime.now(timezone.utc).isoformat(),
        })

    def save_draft(self):
        try:
            data = self.draft_data()
            save_json(self.draft_path(data["contextKey"]), data)
            self.status.set("Draft saved locally on this computer. It has not been published.")
            messagebox.showinfo("Draft saved", "Saved on this computer only. Students cannot see it until you publish.")
        except Exception as exc:
            messagebox.showerror("Draft not saved", str(exc))

    def load_draft(self):
        current = self.context()
        if not current:
            messagebox.showinfo("Choose a curriculum item", "Select the grade/chapter or semester/unit first.")
            return
        path = self.draft_path(current["key"])
        if not path.is_file():
            messagebox.showinfo("No saved draft", "There is no local draft for this curriculum item yet.")
            return
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
            self.title_text.set(data.get("title", ""))
            self.summary.set(data.get("summary", ""))
            self.notes.delete("1.0", "end")
            self.notes.insert("1.0", data.get("content", ""))
            self.status.set("Loaded the latest local draft. It has not been published.")
        except Exception as exc:
            messagebox.showerror("Draft load failed", str(exc))

    def remote_json(self, relative: str):
        result = git(ROOT, "show", "origin/master:" + relative, check=False)
        if result.returncode:
            return None
        try:
            return json.loads(result.stdout)
        except json.JSONDecodeError:
            return None

    def remote_json_files(self, folder: Path) -> list[tuple[str, dict]]:
        result = git(ROOT, "ls-tree", "-r", "--name-only", "origin/master", "--", folder.as_posix(), check=False)
        if result.returncode:
            return []
        rows = []
        for relative in result.stdout.splitlines():
            if relative.endswith(".json"):
                item = self.remote_json(relative)
                if item:
                    rows.append((relative, item))
        return rows

    def refresh_existing(self):
        current = self.context()
        if not current:
            return
        self.existing_map = {}
        labels = []
        if current["kind"] == "school":
            relative = self.school_target(current).as_posix()
            item = self.remote_json(relative)
            if item and item.get("status") in ("published", "verified"):
                label = "[PUBLISHED] " + item.get("title", "School Notes & Content")
                self.existing_map[label] = ("published", relative, item)
                labels.append(label)
        else:
            for relative, item in self.remote_json_files(self.bachelor_folder(current)):
                if item.get("resourceType") != "notes" or item.get("status") not in ("published", "verified"):
                    continue
                label = "[PUBLISHED] " + item.get("title", Path(relative).stem)
                self.existing_map[label] = ("published", relative, item)
                labels.append(label)
        draft = self.draft_path(current["key"])
        if draft.is_file():
            try:
                item = json.loads(draft.read_text(encoding="utf-8"))
                label = "[LOCAL DRAFT] " + item.get("title", "Saved draft")
                self.existing_map[label] = ("draft", str(draft), item)
                labels.append(label)
            except Exception:
                pass
        self.existing_box["values"] = labels
        self.existing_choice.set(labels[0] if labels else "")

    def load_existing(self):
        entry = self.existing_map.get(self.existing_choice.get())
        if not entry:
            messagebox.showinfo("Select existing notes", "Choose a published note or local draft first.")
            return
        kind, path, item = entry
        self.title_text.set(item.get("title", ""))
        self.summary.set(item.get("summary", ""))
        self.notes.delete("1.0", "end")
        self.notes.insert("1.0", item.get("lessonText", "") if kind == "published" and self.context()["kind"] == "school" else item.get("content", ""))
        self.current_resource_rel = path if kind == "published" and self.context()["kind"] == "bachelor" else None
        self.status.set("Loaded existing content. Editing it will not publish until you press Publish.")

    def new_content(self):
        self.current_resource_rel = None
        if hasattr(self, "notes"):
            self.notes.delete("1.0", "end")
        if hasattr(self, "summary"):
            self.summary.set("")

    def insert_text(self, text: str):
        self.notes.insert("insert", text)
        self.notes.focus_set()

    def add_image(self):
        try:
            current = self.context()
            if not current:
                raise ValueError("Select the programme and curriculum location first.")
            filename = filedialog.askopenfilename(
                title="Choose an educational image",
                filetypes=[("Supported images", "*.png *.jpg *.jpeg *.webp *.svg")],
            )
            if not filename:
                return
            source = Path(filename)
            check_image(source)
            if current["kind"] == "school":
                subject, chapter = current["subject"], current["chapter"]
                folder = ROOT / "web/public/images/notes" / current["grade"] / slug(subject["id"]) / slug(chapter["id"])
                prefix = f"/images/notes/{current['grade']}/{slug(subject['id'])}/{slug(chapter['id'])}"
            else:
                course = current["course"]
                folder = ROOT / "web/public/images/csit" / course["courseCode"].lower()
                prefix = f"/images/csit/{course['courseCode'].lower()}"
            folder.mkdir(parents=True, exist_ok=True)
            digest = hashlib.sha256(source.read_bytes()).hexdigest()[:10]
            destination = folder / (slug(source.stem)[:40] + "-" + digest + source.suffix.lower())
            if not destination.exists():
                shutil.copy2(source, destination)
            alt = self.ask_alt(source.stem.replace("-", " "))
            if not alt:
                return
            reference = f"{prefix}/{destination.name}"
            self.insert_text("\n\n![" + alt + "](" + reference + ")\n\n")
            self.status.set("Image inserted at the cursor. It will be included when you publish.")
        except Exception as exc:
            messagebox.showerror("Image error", str(exc))

    def add_video(self):
        raw_url = simpledialog.askstring(
            "Insert educational video",
            "Paste a YouTube or Vimeo video URL (HTTPS):",
            parent=self,
        )
        if not raw_url:
            return
        try:
            parsed = urlparse(raw_url.strip())
            host = (parsed.hostname or "").lower()
            if parsed.scheme.lower() != "https" or parsed.username or parsed.password or (parsed.port not in (None, 443)):
                raise ValueError("Use a normal HTTPS YouTube or Vimeo video URL.")

            video_url = ""
            if host in ("youtube.com", "www.youtube.com", "m.youtube.com"):
                parts = [part for part in parsed.path.split("/") if part]
                if parsed.path == "/watch":
                    video_id = parse_qs(parsed.query).get("v", [""])[0]
                elif len(parts) >= 2 and parts[0] in ("shorts", "embed"):
                    video_id = parts[1]
                else:
                    video_id = ""
                if not re.fullmatch(r"[A-Za-z0-9_-]{11}", video_id):
                    raise ValueError("That YouTube URL does not contain a valid video ID.")
                video_url = "https://www.youtube.com/watch?v=" + video_id
            elif host in ("youtu.be", "www.youtu.be"):
                video_id = next((part for part in parsed.path.split("/") if part), "")
                if not re.fullmatch(r"[A-Za-z0-9_-]{11}", video_id):
                    raise ValueError("That YouTube URL does not contain a valid video ID.")
                video_url = "https://www.youtube.com/watch?v=" + video_id
            elif host in ("vimeo.com", "www.vimeo.com"):
                video_id = next((part for part in parsed.path.split("/") if part), "")
                if not re.fullmatch(r"[0-9]{1,20}", video_id):
                    raise ValueError("That Vimeo URL does not contain a valid video ID.")
                video_url = "https://vimeo.com/" + video_id
            else:
                raise ValueError("Only YouTube and Vimeo video links are supported.")
            self.insert_text("\n\n@[video](" + video_url + ")\n\n")
            self.status.set("A safe video link was inserted. Students can open it from the lesson.")
        except ValueError as exc:
            messagebox.showerror("Video link not accepted", str(exc), parent=self)

    def ask_alt(self, default: str):
        window = tk.Toplevel(self)
        window.title("Image description")
        window.geometry("470x145")
        window.transient(self)
        window.grab_set()
        value = tk.StringVar(value=default)
        result = {"text": None}
        ttk.Label(window, text="Describe what students should learn from this image:", padding=10).pack(anchor="w")
        ttk.Entry(window, textvariable=value).pack(fill="x", padx=10)
        def accept():
            if value.get().strip():
                result["text"] = value.get().strip()
                window.destroy()
            else:
                messagebox.showerror("Required", "Enter a short image description.", parent=window)
        row = ttk.Frame(window, padding=10)
        row.pack(fill="x")
        ttk.Button(row, text="Cancel", command=window.destroy).pack(side="right")
        ttk.Button(row, text="Insert", command=accept).pack(side="right", padx=5)
        self.wait_window(window)
        return result["text"]

    def preview(self):
        text = self.notes.get("1.0", "end-1c").strip()
        if not text:
            messagebox.showinfo("Preview", "Write your Notes & Content first.")
            return
        window = tk.Toplevel(self)
        window.title("Notes preview — Markdown source")
        window.geometry("820x670")
        box = tk.Text(window, wrap="word", font=("Segoe UI", 10), padx=12, pady=12)
        box.pack(fill="both", expand=True)
        box.insert("1.0", self.title_text.get().strip() + "\n\n" + text)
        box.configure(state="disabled")

    def validate_image_references(self, current, repo: Path, refs: list[str]) -> None:
        if current["kind"] == "school":
            subject, chapter = current["subject"], current["chapter"]
            prefix = f"/images/notes/{current['grade']}/{slug(subject['id'])}/{slug(chapter['id'])}/"
            asset_root = (repo / "web/public/images/notes" / current["grade"] / slug(subject["id"]) / slug(chapter["id"])).resolve()
        else:
            prefix = f"/images/csit/{current['course']['courseCode'].lower()}/"
            asset_root = (repo / "web/public/images/csit" / current["course"]["courseCode"].lower()).resolve()
        for reference in refs:
            if not reference.startswith(prefix) or "\\" in reference or ".." in Path(reference).parts:
                raise ValueError("An image reference points outside the selected chapter/course: " + reference)
            target = (repo / "web/public" / reference.lstrip("/")).resolve()
            try:
                target.relative_to(asset_root)
            except ValueError:
                raise ValueError("An image reference escapes its approved folder: " + reference)
            if not target.is_file():
                local = (ROOT / "web/public" / reference.lstrip("/")).resolve()
                if local.is_file():
                    target.parent.mkdir(parents=True, exist_ok=True)
                    shutil.copy2(local, target)
            if not target.is_file():
                raise ValueError("An image file is missing: " + reference)
            check_image(target)

    def build_school_note(self, current, title: str, summary: str, content: str, repo: Path) -> tuple[Path, dict]:
        relative = self.school_target(current)
        target = repo / relative
        version = 1
        if target.is_file():
            try:
                version = int(json.loads(target.read_text(encoding="utf-8")).get("version", 0)) + 1
            except Exception:
                version = 1
        description = summary.strip()[:500] or summary_text(content, title)
        subject, chapter = current["subject"], current["chapter"]
        note = {
            "editorKind": "school-note", "id": relative.stem.replace(".note", ""),
            "chapterId": chapter["id"], "subjectId": subject["id"], "grade": current["grade"],
            "title": title[:250], "summary": description, "introduction": description,
            "lessonText": content, "isPrescribedText": False,
            "sections": [], "definitions": [], "formulas": [], "stepByStepExamples": [],
            "quickRevisionPoints": [], "commonMistakesToAvoid": [], "keyGlossary": [],
            "sourceReferences": [], "status": "published", "version": version,
            "author": "NEB Notes Nepal",
            "lastUpdated": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
            "readTimeMinutes": max(1, round(len(content.split()) / 200)),
        }
        if subject.get("stream"):
            note["stream"] = subject["stream"]
        for key in ("unitNumber", "unitTitle", "lessonNumber", "lessonTitle", "section", "categoryTitle"):
            if chapter.get(key) is not None:
                note[key] = chapter[key]
        save_json(target, note)
        return relative, note

    def build_bachelor_note(self, current, title: str, summary: str, content: str, repo: Path) -> Path:
        course, unit = current["course"], current["unit"]
        latest_courses = load_courses(repo)
        latest_course = next((row for row in latest_courses if row.get("id") == course.get("id")), None)
        latest_unit = next((row for row in latest_course.get("units", []) if row.get("unitNumber") == unit.get("unitNumber")), None) if latest_course else None
        if not latest_unit or latest_unit.get("id") != unit.get("id"):
            raise RuntimeError("This CSIT course/unit is not present in the latest GitHub curriculum. Reopen the editor to refresh the catalogue.")
        folder = self.bachelor_folder(current)
        target_relative = Path(self.current_resource_rel) if self.current_resource_rel else (
            folder / ("editor-notes-" + slug(course["id"]) + "-u" + str(unit["unitNumber"]) + ".json")
        )
        if target_relative.is_absolute() or ".." in target_relative.parts or not target_relative.as_posix().startswith(folder.as_posix() + "/"):
            raise ValueError("The selected CSIT resource path is invalid.")
        record = {
            "id": target_relative.stem, "programmeId": "csit",
            "curriculumProfileId": latest_course["curriculumProfileId"],
            "semesterNumber": latest_course["semesterNumber"],
            "courseId": latest_course["id"], "unitId": latest_unit["id"],
            "unitNumber": latest_unit["unitNumber"], "resourceType": "notes",
            "title": title[:250], "content": content, "status": "published",
            "author": "NEB Notes Nepal", "updatedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z"),
        }
        if summary.strip():
            record["summary"] = summary.strip()[:500]
        save_json(repo / target_relative, record)
        return target_relative

    def publish_to_github(self, current, title: str, summary: str, content: str) -> tuple[str, str]:
        remote = git(ROOT, "remote", "get-url", "origin").stdout.strip()
        if not re.search(r"github\.com[:/]krishnakumar-hq/nebnotes(?:\.git)?$", remote, re.I):
            raise RuntimeError("Publishing stopped: Git origin is not krishnakumar-hq/nebnotes.")
        git(ROOT, "fetch", "origin", "master")
        base = git(ROOT, "rev-parse", "origin/master").stdout.strip()
        worktree = make_temp_worktree(base)
        try:
            refs = image_refs(content)
            self.validate_image_references(current, worktree, refs)
            if current["kind"] == "school":
                relative, _note = self.build_school_note(current, title, summary, content, worktree)
                write_school_registry(worktree)
                paths = [relative.as_posix(), SCHOOL_INDEX.as_posix()]
                message = f"Publish Grade {current['grade']} Notes: {title}"
            else:
                relative = self.build_bachelor_note(current, title, summary, content, worktree)
                write_bachelor_registries(worktree)
                paths = [relative.as_posix(), BACHELOR_PUBLIC_INDEX.as_posix(), BACHELOR_PROTECTED_INDEX.as_posix()]
                message = f"Publish CSIT {current['course']['courseCode']} Unit {current['unit']['unitNumber']} Notes: {title}"
            image_paths = [(Path("web/public") / reference.lstrip("/")).as_posix() for reference in refs]
            git(worktree, "add", "--", *paths, *image_paths)
            git(worktree, "diff", "--cached", "--check")
            staged = git(worktree, "diff", "--cached", "--name-only").stdout.splitlines()
            if not staged:
                raise RuntimeError("There are no changes to publish.")
            git(worktree, "commit", "-m", message)
            pushed = git(worktree, "push", "origin", "HEAD:refs/heads/master", check=False)
            if pushed.returncode:
                detail = (pushed.stderr or pushed.stdout).strip()
                if any(token in detail.lower() for token in ("non-fast-forward", "fetch first", "[rejected]", "failed to push some refs")):
                    git(ROOT, "fetch", "origin", "master")
                    rebased = git(worktree, "rebase", "origin/master", check=False)
                    if rebased.returncode:
                        git(worktree, "rebase", "--abort", check=False)
                        raise RuntimeError("GitHub master changed during publishing. No content was pushed. Press Publish again.")
                    pushed = git(worktree, "push", "origin", "HEAD:refs/heads/master", check=False)
                    if pushed.returncode:
                        raise RuntimeError((pushed.stderr or pushed.stdout).strip() or "GitHub rejected the publish.")
                else:
                    raise RuntimeError(detail or "GitHub rejected the publish.")
            commit_sha = git(worktree, "rev-parse", "HEAD").stdout.strip()
            return commit_sha, relative.as_posix()
        finally:
            remove_temp_worktree(worktree)

    def publish(self):
        try:
            current = self.context()
            if not current:
                raise ValueError("Select the grade/chapter or semester/course/unit first.")
            title = self.title_text.get().strip()
            content = self.notes.get("1.0", "end-1c").strip()
            summary = self.summary.get().strip()
            if not title or not content:
                raise ValueError("Enter a title and the complete Notes & Content.")
            if not messagebox.askyesno(
                "Publish Notes & Content",
                "Publish this content directly to GitHub master?\n\n" + self.context_label(current) + "\n\nThe Save Draft button does not publish.",
                parent=self,
            ):
                return
            self.status.set("Publishing from a clean copy of the latest GitHub master…")
            self.update_idletasks()
            commit_sha, relative = self.publish_to_github(current, title, summary, content)
            git(ROOT, "fetch", "origin", "master", check=False)
            self.current_resource_rel = relative if current["kind"] == "bachelor" else None
            self.refresh_existing()
            self.status.set("Pushed to GitHub master: " + commit_sha[:8] + " — Cloudflare deployment pending.")
            messagebox.showinfo(
                "Published to GitHub",
                "GitHub accepted your content and the connected Cloudflare Pages build has been triggered.\n\n"
                "Commit: " + commit_sha[:8] + "\n\n"
                "The live website updates only when Cloudflare completes a Production deployment. "
                "Check the deployment status for this commit. If Cloudflare labels it Preview, set master as the Production branch under "
                "Workers & Pages → nebnotes → Settings → Build → Branch control, enable automatic production deployments, and save.",
                parent=self,
            )
        except Exception as exc:
            self.status.set("Publishing stopped: " + str(exc))
            messagebox.showerror("Could not publish", str(exc), parent=self)


if __name__ == "__main__":
    try:
        UnifiedContentEditor().mainloop()
    except Exception as exc:
        try:
            messagebox.showerror("NEB Notes Nepal — Unified Content Editor", str(exc))
        except Exception:
            print(exc)
        raise
