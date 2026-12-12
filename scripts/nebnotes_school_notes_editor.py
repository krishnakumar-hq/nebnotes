#!/usr/bin/env python3
"""Simple one-box Grade 6–12 Notes & Content publisher for NEB Notes Nepal."""
import hashlib
import json
import os
import re
import shutil
import subprocess
import tkinter as tk
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from tkinter import ttk, filedialog, messagebox

ROOT = Path(__file__).resolve().parents[1]
CATALOG = Path.home() / ".nebnotes-notes-editor-catalog.json"
DRAFTS = Path.home() / ".nebnotes-school-notes-drafts"
CONTENT = Path("shared/data/editor-content/school")
INDEX = Path("shared/data/editorGeneratedSchoolNotes.ts")


def git(*args):
    result = subprocess.run(["git", *args], cwd=ROOT, text=True, encoding="utf-8", errors="replace", capture_output=True)
    if result.returncode:
        raise RuntimeError((result.stderr or result.stdout).strip() or "Git operation failed.")
    return result


def slug(value):
    value = re.sub("[^a-zA-Z0-9-]+", "-", str(value)).strip("-").lower()
    return value or "notes"


def load_catalogue():
    cli = ROOT / "web/node_modules/tsx/dist/cli.mjs"
    if not cli.exists():
        cli = ROOT / "node_modules/tsx/dist/cli.mjs"
    generator = ROOT / "scripts/generate_notes_editor_catalog.ts"
    if not cli.exists() or not generator.exists():
        raise RuntimeError("Node dependencies are missing. Run npm install in the repository folder first.")
    run = subprocess.run(["node", str(cli), str(generator)], cwd=ROOT, text=True, capture_output=True)
    if run.returncode:
        raise RuntimeError((run.stderr or run.stdout).strip() or "Could not load the school curriculum.")
    return json.loads(CATALOG.read_text(encoding="utf-8"))


def image_refs(text):
    return sorted(set(re.findall(r"!\[[^\]]*\]\((/images/notes/[^)\s]+)\)", text)))


def check_image(path):
    raw = path.read_bytes()
    ext = path.suffix.lower()
    if ext not in (".png", ".jpg", ".jpeg", ".webp", ".svg") or not raw or len(raw) > 5 * 1024 * 1024:
        raise ValueError("Use PNG, JPG, WebP or SVG images under 5 MB.")
    if ext == ".png" and not raw.startswith(bytes([137, 80, 78, 71, 13, 10, 26, 10])):
        raise ValueError("Invalid PNG image.")
    if ext in (".jpg", ".jpeg") and not raw.startswith(bytes([255, 216, 255])):
        raise ValueError("Invalid JPEG image.")
    if ext == ".webp" and not (raw.startswith(b"RIFF") and raw[8:12] == b"WEBP"):
        raise ValueError("Invalid WebP image.")
    if ext == ".svg":
        if b"<!DOCTYPE" in raw.upper() or b"<!ENTITY" in raw.upper():
            raise ValueError("Unsafe SVG declarations are blocked.")
        root = ET.fromstring(raw)
        if root.tag.rsplit("}", 1)[-1].lower() != "svg":
            raise ValueError("Invalid SVG image.")
        for node in root.iter():
            if node.tag.rsplit("}", 1)[-1].lower() in ("script", "foreignobject", "iframe", "object", "embed"):
                raise ValueError("Unsafe SVG element detected.")
            for key, value in node.attrib.items():
                value = str(value).lower()
                if key.rsplit("}", 1)[-1].lower().startswith("on") or any(x in value for x in ("javascript:", "http:", "https:", "data:")):
                    raise ValueError("Unsafe SVG reference detected.")


def summary_text(content, title):
    rows = []
    for line in content.splitlines():
        line = line.strip()
        if not line or line.startswith("#") or line.startswith("|") or line.startswith(chr(96) * 3):
            continue
        rows.append(line)
        if len(" ".join(rows)) > 400:
            break
    result = " ".join(" ".join(rows).split()) or title
    return result[:397] + "..." if len(result) > 400 else result


def save_json(path, data):
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(".tmp")
    temp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temp.replace(path)


class SchoolNotesEditor(tk.Tk):
    def __init__(self):
        super().__init__()
        if not (ROOT / ".git").exists():
            raise RuntimeError("Run this editor from the NEB Notes Nepal repository.")
        self.catalogue = load_catalogue()
        self.subjects = self.catalogue.get("subjects", [])
        self.chapters = self.catalogue.get("chapters", [])
        self.grade = tk.StringVar(value="6")
        self.subject = tk.StringVar()
        self.chapter = tk.StringVar()
        self.title_text = tk.StringVar()
        self.subject_map, self.chapter_map = {}, {}
        self.status = tk.StringVar(value="Choose the grade, subject and chapter. Paste one complete Notes & Content document below.")
        self.title("NEB Notes Nepal — School Notes & Content")
        self.geometry("1140x790")
        self.minsize(880, 630)
        self.build()
        self.change_grade()

    def build(self):
        style = ttk.Style(self)
        try:
            style.theme_use("clam")
        except tk.TclError:
            pass
        style.configure("TFrame", background="#F7F7F5")
        style.configure("TLabel", background="#F7F7F5", foreground="#1D1D1F")
        style.configure("TLabelframe.Label", background="#F7F7F5", font=("Segoe UI", 9, "bold"))
        style.configure("Publish.TButton", background="#247A3B", foreground="white", padding=(14, 9), font=("Segoe UI", 10, "bold"))
        root = ttk.Frame(self, padding=14)
        root.pack(fill="both", expand=True)
        ttk.Label(root, text="NEB Notes Nepal", font=("Segoe UI", 20, "bold")).pack(anchor="w")
        ttk.Label(root, text="Grades 6–12 • All subjects in the repository curriculum • One Notes & Content box", foreground="#555").pack(anchor="w", pady=(0, 10))

        selector = ttk.LabelFrame(root, text="1. Select grade, subject and chapter", padding=9)
        selector.pack(fill="x", pady=(0, 8))
        row = ttk.Frame(selector)
        row.pack(fill="x")
        ttk.Label(row, text="Grade").pack(side="left")
        grade_box = ttk.Combobox(row, textvariable=self.grade, values=[str(i) for i in range(6, 13)], state="readonly", width=7)
        grade_box.pack(side="left", padx=6)
        grade_box.bind("<<ComboboxSelected>>", lambda _e: self.change_grade())
        ttk.Label(row, text="Subject").pack(side="left")
        self.subject_box = ttk.Combobox(row, textvariable=self.subject, state="readonly", width=35)
        self.subject_box.pack(side="left", padx=6, fill="x", expand=True)
        self.subject_box.bind("<<ComboboxSelected>>", lambda _e: self.change_subject())
        ttk.Label(row, text="Chapter").pack(side="left")
        self.chapter_box = ttk.Combobox(row, textvariable=self.chapter, state="readonly", width=42)
        self.chapter_box.pack(side="left", padx=6, fill="x", expand=True)
        self.chapter_box.bind("<<ComboboxSelected>>", lambda _e: self.chapter_changed())

        title_frame = ttk.LabelFrame(root, text="2. Notes title", padding=9)
        title_frame.pack(fill="x", pady=(0, 8))
        ttk.Entry(title_frame, textvariable=self.title_text, font=("Segoe UI", 11)).pack(fill="x")

        frame = ttk.LabelFrame(root, text="3. Notes & Content — paste the complete notes in this box", padding=9)
        frame.pack(fill="both", expand=True, pady=(0, 8))
        toolbar = ttk.Frame(frame)
        toolbar.pack(fill="x", pady=(0, 6))
        items = [
            ("Heading", "\n## Heading\n"),
            ("Bold", "**important text**"),
            ("Equation", "\n$$\nE = mc^2\n$$\n"),
            ("Table", "\n| Heading | Details |\n|---|---|\n| Item | Explanation |\n"),
            ("Code", "\n" + chr(96) * 3 + "text\ncode here\n" + chr(96) * 3 + "\n"),
        ]
        for label, text in items:
            ttk.Button(toolbar, text=label, command=lambda value=text: self.insert(value)).pack(side="left", padx=(0, 4))
        ttk.Button(toolbar, text="Insert image at cursor…", command=self.add_image).pack(side="left", padx=4)
        self.notes = tk.Text(frame, wrap="word", undo=True, font=("Segoe UI", 10), padx=10, pady=9)
        self.notes.pack(fill="both", expand=True)
        ttk.Label(frame, text="Paste one complete Markdown document. Images are inserted directly at the cursor.", foreground="#555").pack(anchor="w", pady=(5, 0))

        actions = ttk.LabelFrame(root, text="4. Save or publish", padding=8)
        actions.pack(fill="x")
        row = ttk.Frame(actions)
        row.pack(fill="x")
        ttk.Button(row, text="Load latest draft", command=self.load_draft).pack(side="left", padx=3)
        ttk.Button(row, text="Preview text", command=self.preview).pack(side="left", padx=3)
        ttk.Button(row, text="Save Draft", command=self.save_draft).pack(side="left", padx=3)
        ttk.Button(row, text="PUBLISH TO WEBSITE", style="Publish.TButton", command=self.publish).pack(side="right", padx=3)
        ttk.Label(root, textvariable=self.status, foreground="#286B35", wraplength=1080).pack(anchor="w", pady=(7, 0))
        self.bind_all("<Control-s>", lambda _e: self.save_draft())

    def change_grade(self):
        rows = [x for x in self.subjects if str(x.get("grade")) == self.grade.get()]
        rows.sort(key=lambda x: (x.get("displayOrder", 999), x.get("name", "")))
        self.subject_map = {f"{x.get('name', 'Subject')} ({x.get('code', x.get('id', ''))})": x for x in rows}
        values = list(self.subject_map)
        self.subject_box["values"] = values
        self.subject.set(values[0] if values else "")
        self.change_subject()

    def change_subject(self):
        item = self.subject_map.get(self.subject.get())
        rows = [x for x in self.chapters if item and x.get("subjectId") == item.get("id")]
        rows.sort(key=lambda x: (x.get("number", 999), x.get("lessonNumber", 999), x.get("title", "")))
        self.chapter_map = {}
        for index, chapter in enumerate(rows, 1):
            number = chapter.get("lessonNumber") or chapter.get("number") or index
            self.chapter_map[f"{number}. {chapter.get('title', 'Chapter')}"] = chapter
        values = list(self.chapter_map)
        self.chapter_box["values"] = values
        self.chapter.set(values[0] if values else "")
        self.chapter_changed()

    def chapter_changed(self):
        item = self.chapter_map.get(self.chapter.get())
        if not item:
            return

        selection_key = (
            self.grade.get()
            + "-"
            + slug(self.subject_map.get(self.subject.get(), {}).get("id", ""))
            + "-"
            + slug(item.get("id", ""))
        )

        if selection_key == self._last_selection_key:
            return

        # Preserve the previous chapter's unsaved text locally before switching.
        previous_content = self.notes.get("1.0", "end-1c").strip()
        if self._last_selection_key and previous_content:
            draft_folder = DRAFTS / self._last_selection_key
            draft_folder.mkdir(parents=True, exist_ok=True)
            save_json(
                draft_folder / "latest.json",
                {
                    "title": self.title_text.get().strip(),
                    "content": previous_content,
                    "savedAt": datetime.now(timezone.utc).isoformat(),
                },
            )

        self.notes.delete("1.0", "end")
        self.title_text.set(item.get("title", ""))

        # Load this chapter's currently published editor note, when one exists.
        published_path = ROOT / self.target_path()
        if published_path.is_file():
            try:
                published_note = json.loads(published_path.read_text(encoding="utf-8"))
                self.title_text.set(published_note.get("title", self.title_text.get()))
                self.notes.insert("1.0", published_note.get("lessonText", ""))
                self.status.set("Loaded this chapter's published Notes & Content.")
            except Exception as exc:
                self.status.set("Could not load the published note: " + str(exc))
        else:
            self.status.set("Previous chapter text was kept in a local draft. This chapter is ready for new Notes & Content.")

        self._last_selection_key = selection_key

    def context(self):
        subject = self.subject_map.get(self.subject.get())
        chapter = self.chapter_map.get(self.chapter.get())
        if not subject or not chapter:
            raise ValueError("Select a valid grade, subject and chapter.")
        return subject, chapter

    def insert(self, text):
        self.notes.insert("insert", text)
        self.notes.focus_set()

    def add_image(self):
        try:
            subject, chapter = self.context()
            filename = filedialog.askopenfilename(title="Choose an educational image", filetypes=[("Images", "*.png *.jpg *.jpeg *.webp *.svg")])
            if not filename:
                return
            source = Path(filename)
            check_image(source)
            alt = self.ask_alt(source.stem.replace("-", " "))
            if not alt:
                return
            grade = self.grade.get()
            sid, cid = slug(subject["id"]), slug(chapter["id"])
            folder = ROOT / "web/public/images/notes" / grade / sid / cid
            folder.mkdir(parents=True, exist_ok=True)
            digest = hashlib.sha256(source.read_bytes()).hexdigest()[:10]
            dest = folder / (slug(source.stem)[:40] + "-" + digest + source.suffix.lower())
            if not dest.exists():
                shutil.copy2(source, dest)
            ref = f"/images/notes/{grade}/{sid}/{cid}/{dest.name}"
            self.notes.insert("insert", "\n\n![" + alt + "](" + ref + ")\n\n")
            self.notes.focus_set()
            self.status.set("Image inserted at the selected position in your notes.")
        except Exception as exc:
            messagebox.showerror("Image error", str(exc))

    def ask_alt(self, default):
        window = tk.Toplevel(self)
        window.title("Image description")
        window.geometry("460x140")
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

    def target_path(self):
        subject, chapter = self.context()
        note_id = "school-" + hashlib.sha256((self.grade.get() + ":" + subject["id"] + ":" + chapter["id"]).encode("utf-8")).hexdigest()[:12]
        return CONTENT / ("grade-" + self.grade.get()) / slug(subject["id"]) / slug(chapter["id"]) / note_id / (note_id + ".note.json")

    def save_draft(self):
        try:
            subject, chapter = self.context()
            title = self.title_text.get().strip()
            content = self.notes.get("1.0", "end-1c").strip()
            if not title or not content:
                raise ValueError("Enter a title and paste the complete notes.")
            key = self.grade.get() + "-" + slug(subject["id"]) + "-" + slug(chapter["id"])
            folder = DRAFTS / key
            folder.mkdir(parents=True, exist_ok=True)
            save_json(folder / "latest.json", {"title": title, "content": content, "savedAt": datetime.now(timezone.utc).isoformat()})
            self.status.set("Draft saved locally on this computer only.")
            messagebox.showinfo("Draft saved", "Your draft is saved on this computer. It is not visible to students.")
        except Exception as exc:
            messagebox.showerror("Draft not saved", str(exc))

    def load_draft(self):
        try:
            subject, chapter = self.context()
            key = self.grade.get() + "-" + slug(subject["id"]) + "-" + slug(chapter["id"])
            path = DRAFTS / key / "latest.json"
            if not path.exists():
                messagebox.showinfo("No draft", "There is no saved draft for this chapter yet.")
                return
            data = json.loads(path.read_text(encoding="utf-8"))
            self.title_text.set(data.get("title", ""))
            self.notes.delete("1.0", "end")
            self.notes.insert("1.0", data.get("content", ""))
            self.status.set("Your saved draft has been loaded.")
        except Exception as exc:
            messagebox.showerror("Could not load draft", str(exc))

    def preview(self):
        text = self.notes.get("1.0", "end-1c")
        if not text.strip():
            messagebox.showinfo("Preview", "Paste your notes first.")
            return
        window = tk.Toplevel(self)
        window.title("Notes preview — Markdown text")
        window.geometry("820x680")
        box = tk.Text(window, wrap="word", font=("Segoe UI", 10), padx=12, pady=12)
        box.pack(fill="both", expand=True)
        box.insert("1.0", self.title_text.get() + "\n\n" + text)
        box.configure(state="disabled")

    def build_note(self, subject, chapter, title, content):
        target = ROOT / self.target_path()
        version = 1
        if target.exists():
            try:
                version = int(json.loads(target.read_text(encoding="utf-8")).get("version", 0)) + 1
            except Exception:
                pass
        summary = summary_text(content, title)
        note = {
            "editorKind": "school-note",
            "id": self.target_path().stem.replace(".note", ""),
            "chapterId": chapter["id"], "subjectId": subject["id"], "grade": self.grade.get(),
            "title": title, "summary": summary, "introduction": summary,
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
        return note

    def create_registry(self):
        files = sorted((ROOT / CONTENT).rglob("*.note.json")) if (ROOT / CONTENT).exists() else []
        lines = ["// Generated by scripts/nebnotes_school_notes_editor.py. Do not edit by hand.", "import type { ChapterNote } from '../types';"]
        for i, path in enumerate(files):
            relative = Path(os.path.relpath(path, (ROOT / INDEX).parent)).as_posix()
            lines.append(f"import note{i} from './{relative}';")
        lines += ["", "export const EDITOR_SCHOOL_NOTES: ChapterNote[] = ["]
        lines += [f"  note{i} as ChapterNote," for i in range(len(files))]
        lines += ["];", ""]
        (ROOT / INDEX).write_text("\n".join(lines), encoding="utf-8")

    def validate_images(self, content, subject, chapter):
        refs = image_refs(content)
        prefix = f"/images/notes/{self.grade.get()}/{slug(subject['id'])}/{slug(chapter['id'])}/"
        root = (ROOT / "web/public/images/notes" / self.grade.get() / slug(subject["id"]) / slug(chapter["id"])).resolve()
        for ref in refs:
            if "\\" in ref or ".." in Path(ref).parts or not ref.startswith(prefix):
                raise ValueError("Invalid image path for this chapter: " + ref)
            path = (ROOT / "web/public" / ref.lstrip("/")).resolve()
            try:
                path.relative_to(root)
            except ValueError:
                raise ValueError("Image is outside this chapter's image folder.")
            if not path.is_file():
                raise ValueError("Image file is missing: " + ref)
            check_image(path)
        return refs

    def publish(self):
        try:
            subject, chapter = self.context()
            title = self.title_text.get().strip()
            content = self.notes.get("1.0", "end-1c").strip()
            if not title or not content:
                raise ValueError("Enter a title and paste the complete Notes & Content.")
            origin = git("remote", "get-url", "origin").stdout.strip()
            if not re.search(r"github\.com[:/]krishnakumar-hq/nebnotes(?:\.git)?$", origin, re.I):
                raise RuntimeError("Git origin is not the NEB Notes Nepal repository.")
            if git("branch", "--show-current").stdout.strip() != "master":
                raise RuntimeError("Publishing is allowed only from master. Update your repository first.")
            if git("diff", "--cached", "--name-only").stdout.strip():
                raise RuntimeError("Other Git files are already staged. Commit or unstage them before publishing.")
            for line in git("status", "--porcelain").stdout.splitlines():
                name = line[3:].strip().strip('"').replace("\\", "/")
                if name == CONTENT.as_posix() or name.startswith(CONTENT.as_posix() + "/") or name == INDEX.as_posix():
                    raise RuntimeError("Uncommitted changes already exist in the school notes folder: " + name)
            git("fetch", "origin", "master")
            ahead_behind = git("rev-list", "--left-right", "--count", "HEAD...origin/master").stdout.strip().split()
            if len(ahead_behind) == 2 and int(ahead_behind[1]) > 0:
                raise RuntimeError("Your local master is behind GitHub. Run git pull origin master, then publish again.")

            refs = self.validate_images(content, subject, chapter)
            note = self.build_note(subject, chapter, title, content)
            relative = self.target_path()
            save_json(ROOT / relative, note)
            self.create_registry()
            stage = [relative.as_posix(), INDEX.as_posix()]
            for ref in refs:
                stage.append((Path("web/public") / ref.lstrip("/")).as_posix())
            git("add", "--", *stage)
            git("diff", "--cached", "--check")
            git("commit", "-m", "Publish Grade " + self.grade.get() + " Notes: " + title)
            git("push", "origin", "master")
            self.status.set("Pushed to GitHub. Confirm the Cloudflare Pages deployment.")
            messagebox.showinfo("Pushed to GitHub", "Your notes and referenced images were pushed to GitHub. Check Cloudflare Pages and confirm that the production deployment succeeded.")
        except Exception as exc:
            self.status.set("Publishing stopped: " + str(exc))
            messagebox.showerror("Could not publish", str(exc))


if __name__ == "__main__":
    try:
        SchoolNotesEditor().mainloop()
    except Exception as exc:
        try:
            messagebox.showerror("NEB Notes Nepal School Notes Editor", str(exc))
        except Exception:
            print(exc)
        raise
