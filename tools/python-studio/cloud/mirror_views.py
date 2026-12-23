"""Website-mirror Toplevel workspaces for NEB Notes Python Studio:

1. SiteLibraryWindow: Dependent filters (Grade/Stream/Subject/Chapter/Semester/Course/Unit/Type/Status/Source),
   full counts, remote master vs local HEAD SHA, and lossless record open.
2. SchoolMcqManagerWindow: Chapter-linked School MCQ bank with single/batch private Cloud Drafts,
   local/student-style previews and validated public PR publishing through server-only answer keys.
3. CsitManagerWindow: TU B.Sc. CSIT Manager (`/api/admin/bachelor-resources`) preserving `questions`,
   `attachments`, `blocks`, `id`, and `version`.
4. CalendarNoticesWindow: Complete Academic Calendar (`/api/admin/calendar-events`) + Notices & Results (`/api/admin/site-content`).
"""
from __future__ import annotations

import json
import tkinter as tk
import threading
import uuid
import webbrowser
import shutil
from datetime import date, datetime, timezone
from pathlib import Path
from tkinter import filedialog, messagebox, simpledialog, ttk
from typing import Callable

from .d1_admin_client import D1AdminClient
from .mcq_importer import apply_mcq_answer_key_text, parse_mcq_text
from .mcq_drafts import build_private_mcq_draft
from .record_adapters import SourceRecordAdapter
from .site_sync import WebsiteSyncClient
from .static_publisher import build_school_mcq_record, find_static_source_module, parse_optional_positive_question_number, publish_static_mcq_batch_pr, publish_static_record_pr, validate_school_mcq_batch


def fit_window_to_screen(window: tk.Misc, preferred_width: int, preferred_height: int, min_width: int = 760, min_height: int = 520, margin: int = 48) -> tuple[int, int]:
    """Size and centre a Tk window so its working area fits the current display."""
    screen_width = max(640, int(window.winfo_screenwidth()))
    screen_height = max(480, int(window.winfo_screenheight()))
    max_width = max(640, screen_width - margin)
    max_height = max(480, screen_height - margin - 24)
    width = min(max_width, max(min(min_width, max_width), int(preferred_width)))
    height = min(max_height, max(min(min_height, max_height), int(preferred_height)))
    x = max(0, (screen_width - width) // 2)
    y = max(0, (screen_height - height) // 2)
    window.geometry(f"{width}x{height}+{x}+{y}")
    window.minsize(min(min_width, width), min(min_height, height))
    return width, height


def filter_school_subjects_by_grade(subjects: list[dict], grade: str, stream: str | None = None) -> list[dict]:
    """Show all basic-level subjects in Grades 6–10; use stream filters only for 11–12."""
    grade_value = str(grade)
    rows = [row for row in subjects if str(row.get("grade")) == grade_value]
    selected_stream = str(stream or "").strip().lower()
    if grade_value in {"6", "7", "8", "9", "10"} or selected_stream in {"", "all"}:
        filtered = rows
    elif selected_stream == "general":
        filtered = [row for row in rows if row.get("category") == "compulsory"]
    else:
        filtered = [row for row in rows if row.get("stream") == selected_stream or selected_stream in (row.get("applicableStreams") or [])]
    return sorted(filtered, key=lambda row: (row.get("displayOrder", 999), row.get("name", "")))


def prompt_admin_token(parent: tk.Misc, admin_client: D1AdminClient, media_client=None) -> bool:
    tok = simpledialog.askstring(
        "Connect NEB Notes Administrator",
        "Paste the short-lived Firebase ID token from your signed-in NEB Notes primary-owner/admin session.\n\n"
        "This is NOT a Cloudflare API token and NOT a Firebase web API key. It is a temporary sign-in proof "
        "used by protected /api/admin routes to read or update Cloudflare D1 data.\n\n"
        "Python Studio does not sign you in or generate this token. It is kept in memory only and is not saved "
        "to a file. Never paste it into ChatGPT, GitHub, screenshots or source code:",
        show="*",
        parent=parent,
    )
    if not tok or not tok.strip():
        return False
    admin_client.set_token(tok.strip())
    if media_client is not None:
        media_client.set_token(tok.strip())
    return True


class SiteLibraryWindow(tk.Toplevel):
    """Complete Website Sync & Content Library Browser with dependent hierarchy filters."""

    def __init__(
        self,
        master: tk.Misc,
        sync_client: WebsiteSyncClient,
        admin_client: D1AdminClient,
        media_client,
        subjects: list[dict],
        chapters: list[dict],
        courses: list[dict],
        on_open_record: Callable[[dict, dict], None],
    ):
        super().__init__(master)
        self.title("Site Library & Sync — NEB Notes Nepal")
        self.geometry("1120x720")
        self.transient(master)
        self.sync_client = sync_client
        self.admin_client = admin_client
        self.media_client = media_client
        self.subjects = subjects
        self.chapters = chapters
        self.courses = courses
        self.on_open_record = on_open_record
        self.filtered_items: list[dict] = []

        frame = ttk.Frame(self, padding=12)
        frame.pack(fill="both", expand=True)

        header = ttk.Frame(frame)
        header.pack(fill="x", pady=(0, 6))
        ttk.Label(header, text="NEB Notes Website Library", font=("Segoe UI", 15, "bold")).pack(side="left")
        ttk.Button(header, text="Sync Now / Refresh Website", style="Publish.TButton", command=self.sync_now).pack(side="right")
        ttk.Button(header, text="Connect Admin Token…", command=self._connect_token).pack(side="right", padx=6)

        self.summary_var = tk.StringVar(value="Click 'Sync Now / Refresh Website' to load live counts and records.")
        ttk.Label(frame, textvariable=self.summary_var, foreground="#334155", wraplength=1080, justify="left").pack(anchor="w", pady=(0, 4))

        self.sources_var = tk.StringVar(value="")
        ttk.Label(frame, textvariable=self.sources_var, foreground="#64748B", font=("Segoe UI", 8), wraplength=1080, justify="left").pack(anchor="w", pady=(0, 8))

        # Row 1 filters: School hierarchy
        f1 = ttk.Frame(frame); f1.pack(fill="x", pady=2)
        self.q_var = tk.StringVar()
        self.grade_var = tk.StringVar(value="")
        self.stream_var = tk.StringVar(value="")
        self.subject_var = tk.StringVar(value="")
        self.chapter_var = tk.StringVar(value="")
        ttk.Label(f1, text="Search:").pack(side="left")
        ttk.Entry(f1, textvariable=self.q_var, width=22).pack(side="left", padx=4)
        ttk.Label(f1, text="Grade:").pack(side="left")
        gcb = ttk.Combobox(f1, textvariable=self.grade_var, values=["", "6", "7", "8", "9", "10", "11", "12"], state="readonly", width=4)
        gcb.pack(side="left", padx=3); gcb.bind("<<ComboboxSelected>>", lambda _e: self._on_school_filter_change())
        ttk.Label(f1, text="Stream:").pack(side="left")
        scb = ttk.Combobox(f1, textvariable=self.stream_var, values=["", "general", "science", "management", "humanities", "education", "law"], state="readonly", width=12)
        scb.pack(side="left", padx=3); scb.bind("<<ComboboxSelected>>", lambda _e: self._on_school_filter_change())
        ttk.Label(f1, text="Subject:").pack(side="left")
        self.sub_cb = ttk.Combobox(f1, textvariable=self.subject_var, state="readonly", width=26)
        self.sub_cb.pack(side="left", padx=3); self.sub_cb.bind("<<ComboboxSelected>>", lambda _e: self._on_subject_change())
        ttk.Label(f1, text="Chapter:").pack(side="left")
        self.ch_cb = ttk.Combobox(f1, textvariable=self.chapter_var, state="readonly", width=24)
        self.ch_cb.pack(side="left", padx=3); self.ch_cb.bind("<<ComboboxSelected>>", lambda _e: self.refresh_table())

        # Row 2 filters: CSIT, Type, Status, Source
        f2 = ttk.Frame(frame); f2.pack(fill="x", pady=(2, 8))
        self.sem_var = tk.StringVar(value="")
        self.course_var = tk.StringVar(value="")
        self.unit_var = tk.StringVar(value="")
        self.type_var = tk.StringVar(value="")
        self.status_var = tk.StringVar(value="")
        self.source_var = tk.StringVar(value="")

        ttk.Label(f2, text="Sem:").pack(side="left")
        sem_cb = ttk.Combobox(f2, textvariable=self.sem_var, values=["", "1", "2", "3", "4", "5", "6", "7", "8"], state="readonly", width=4)
        sem_cb.pack(side="left", padx=3); sem_cb.bind("<<ComboboxSelected>>", lambda _e: self._on_sem_change())
        ttk.Label(f2, text="Course:").pack(side="left")
        self.course_cb = ttk.Combobox(f2, textvariable=self.course_var, state="readonly", width=18)
        self.course_cb.pack(side="left", padx=3); self.course_cb.bind("<<ComboboxSelected>>", lambda _e: self.refresh_table())
        ttk.Label(f2, text="Unit:").pack(side="left")
        ttk.Combobox(f2, textvariable=self.unit_var, values=["", "1", "2", "3", "4", "5", "6", "7", "8", "9", "10"], state="readonly", width=4).pack(side="left", padx=3)
        ttk.Label(f2, text="Type:").pack(side="left")
        ttk.Combobox(
            f2, textvariable=self.type_var,
            values=["", "note", "question", "mcq", "important_question", "assignment", "model_paper", "flashcard", "resource_document", "notice", "result", "calendar", "csit:notes", "csit:mcqs", "csit:solved_questions"],
            width=16,
        ).pack(side="left", padx=3)
        ttk.Label(f2, text="Status:").pack(side="left")
        ttk.Combobox(f2, textvariable=self.status_var, values=["", "published", "draft", "needs_review", "unpublished", "expired", "archived", "verified"], state="readonly", width=12).pack(side="left", padx=3)
        ttk.Label(f2, text="Source:").pack(side="left")
        ttk.Combobox(f2, textvariable=self.source_var, values=["", "static", "server-static", "cloudflare-d1", "legacy-firestore"], state="readonly", width=14).pack(side="left", padx=3)
        ttk.Button(f2, text="Apply", command=self.refresh_table).pack(side="left", padx=6)

        self.tree = ttk.Treeview(frame, columns=("type", "source", "dest", "status", "ver", "att", "updated"), show="tree headings", height=18)
        self.tree.heading("#0", text="Title / ID"); self.tree.heading("type", text="Type"); self.tree.heading("source", text="Source")
        self.tree.heading("dest", text="Destination"); self.tree.heading("status", text="Status"); self.tree.heading("ver", text="Ver")
        self.tree.heading("att", text="Att"); self.tree.heading("updated", text="Updated")
        self.tree.column("#0", width=290); self.tree.column("type", width=115); self.tree.column("source", width=105)
        self.tree.column("dest", width=155); self.tree.column("status", width=90); self.tree.column("ver", width=42)
        self.tree.column("att", width=40); self.tree.column("updated", width=150)
        self.tree.pack(fill="both", expand=True)

        actions = ttk.Frame(frame); actions.pack(fill="x", pady=(8, 0))
        ttk.Button(actions, text="Open Selected in Editor", style="Publish.TButton", command=self.open_selected).pack(side="left")
        ttk.Button(actions, text="View D1 History", command=self.view_history).pack(side="left", padx=6)
        ttk.Button(actions, text="Close", command=self.destroy).pack(side="right")

        self.q_var.trace_add("write", lambda *_: self.refresh_table())
        self._on_school_filter_change()
        self._on_sem_change()
        self.sync_now()

    def _on_school_filter_change(self):
        g, st = self.grade_var.get(), self.stream_var.get()
        subs = [
            s.get("id", "") for s in self.subjects
            if (not g or str(s.get("grade")) == g) and (not st or s.get("stream") == st or st in (s.get("applicableStreams") or []) or (st == "general" and s.get("category") == "compulsory"))
        ]
        self.sub_cb["values"] = ["", *subs]
        if self.subject_var.get() not in subs:
            self.subject_var.set("")
        self._on_subject_change()

    def _on_subject_change(self):
        sid = self.subject_var.get()
        chs = [c.get("id", "") for c in self.chapters if not sid or c.get("subjectId") == sid]
        self.ch_cb["values"] = ["", *chs]
        if self.chapter_var.get() not in chs:
            self.chapter_var.set("")
        self.refresh_table()

    def _on_sem_change(self):
        sem = self.sem_var.get()
        cs = [c.get("id", "") for c in self.courses if not sem or str(c.get("semesterNumber")) == sem]
        self.course_cb["values"] = ["", *cs]
        if self.course_var.get() not in cs:
            self.course_var.set("")
        self.refresh_table()

    def _connect_token(self):
        if prompt_admin_token(self, self.admin_client, self.media_client):
            self.sync_now()

    def sync_now(self):
        snap = self.sync_client.sync_now()
        c = snap.counts()
        self.summary_var.set(
            f"Synced at {snap.synced_at} · Local HEAD: {snap.repo_commit_sha or '?'} · Remote master: {snap.remote_master_sha or '?'} | "
            f"Total: {c['total']} · Published: {c['published']} · Draft: {c['draft']} · "
            f"Review: {c['needs_review']} · Unpublished: {c['unpublished']} · Expired: {c['expired']} · Archived: {c['archived']} · MCQs: {c['mcqs']}"
        )
        src_parts = [f"[{'OK' if s.ok else 'UNAVAILABLE'}] {k}: {s.count if s.ok else s.error}" for k, s in snap.sources.items()]
        self.sources_var.set(" | ".join(src_parts))
        self.refresh_table()

    def refresh_table(self):
        self.filtered_items = self.sync_client.filter_items(
            grade=self.grade_var.get(),
            stream=self.stream_var.get(),
            subject_id=self.subject_var.get(),
            chapter_id=self.chapter_var.get(),
            semester_number=self.sem_var.get(),
            course_id=self.course_var.get(),
            unit_number=self.unit_var.get(),
            content_type=self.type_var.get(),
            status=self.status_var.get(),
            source=self.source_var.get(),
            query=self.q_var.get(),
        )
        self.tree.delete(*self.tree.get_children())
        for idx, item in enumerate(self.filtered_items):
            dest = item.get("chapterId") or item.get("subjectId") or item.get("courseId") or "-"
            self.tree.insert(
                "", "end", iid=str(idx),
                text=f"{item.get('title', item.get('id'))} ({item.get('id')})",
                values=(
                    item.get("contentType", ""), item.get("source", ""), dest,
                    item.get("status", ""), item.get("version", 1),
                    item.get("attachmentCount", 0), item.get("updatedAt", ""),
                ),
            )

    def _selected_item(self) -> dict | None:
        sel = self.tree.selection()
        return self.filtered_items[int(sel[0])] if sel else None

    def open_selected(self):
        item = self._selected_item()
        if not item:
            return
        record = item.get("_rawRecord")
        if record is None and self.admin_client.connected:
            try:
                res = self.admin_client.fetch_studio_record(item["id"], item["contentType"])
                record = res.get("record")
            except Exception as exc:
                messagebox.showerror("Fetch record failed", str(exc), parent=self)
                return
        if record is None:
            messagebox.showinfo("Connect Admin Token", "Connect your Admin Firebase ID token to fetch live D1 or server-static records.", parent=self)
            return
        self.on_open_record(item, record)
        self.destroy()

    def view_history(self):
        item = self._selected_item()
        if not item or not self.admin_client.connected:
            messagebox.showinfo("Admin token required", "Select a D1 record and connect your Admin Firebase ID token.", parent=self)
            return
        try:
            ctype = item.get("contentType", "")
            if ctype.startswith("csit:"):
                rows = self.admin_client.get_bachelor_history(item["id"])
            elif ctype == "calendar":
                rows = self.admin_client.get_calendar_history(item["id"])
            else:
                rows = self.admin_client.get_site_content_history(item["id"])
        except Exception as exc:
            messagebox.showerror("History error", str(exc), parent=self)
            return
        if not rows:
            messagebox.showinfo("No D1 history", "No D1 revision history rows found.", parent=self)
            return
        win = tk.Toplevel(self); win.title(f"D1 History · {item['id']}"); win.geometry("620x380")
        lb = tk.Listbox(win, font=("Segoe UI", 9)); lb.pack(fill="both", expand=True, padx=10, pady=10)
        for r in rows:
            lb.insert("end", f"v{r.get('version')} · {r.get('action')} · {r.get('actor_email') or 'admin'} · {r.get('created_at')}")


class SchoolMcqManagerWindow(tk.Toplevel):
    """Dedicated School MCQ Management (`SolvedQuestion` `type: 'mcq'`) with private Cloud Drafts, batch import and local preview."""

    def __init__(
        self,
        master: tk.Misc,
        repo: Path,
        sync_client: WebsiteSyncClient,
        admin_client: D1AdminClient,
        get_cloud_store: Callable[[], object],
        subjects: list[dict],
        chapters: list[dict],
        preview_callback: Callable[[dict], None] | None = None,
        initial_context: dict | None = None,
    ):
        super().__init__(master)
        self.title("School MCQ Bank — linked to a Grade 6–12 lesson")
        fit_window_to_screen(self, 1080, 700, min_width=780, min_height=560)
        self.transient(master)
        self.repo = repo
        self.sync_client = sync_client
        self.admin_client = admin_client
        self.get_cloud_store = get_cloud_store
        self.subjects = subjects
        self.chapters = chapters
        self.preview_callback = preview_callback
        self.initial_context = dict(initial_context or {})
        self.mcqs: list[dict] = []
        self.loaded_record: dict | None = None
        self.is_new_mcq = True

        root = ttk.Panedwindow(self, orient="horizontal")
        root.pack(fill="both", expand=True, padx=10, pady=10)
        left = ttk.Frame(root, padding=6); right = ttk.Frame(root, padding=6)
        root.add(left, weight=2); root.add(right, weight=3)

        self.grade_var = tk.StringVar(value="11")
        self.stream_var = tk.StringVar(value="")
        self.subject_var = tk.StringVar()
        self.chapter_var = tk.StringVar()
        self.subject_map: dict[str, dict] = {}
        self.chapter_map: dict[str, dict] = {}

        f1 = ttk.Frame(left); f1.pack(fill="x", pady=2)
        ttk.Label(f1, text="Grade:").pack(side="left")
        gcb = ttk.Combobox(f1, textvariable=self.grade_var, values=["6", "7", "8", "9", "10", "11", "12"], state="readonly", width=5)
        gcb.pack(side="left", padx=4); gcb.bind("<<ComboboxSelected>>", lambda _e: self._on_grade())
        ttk.Label(f1, text="Stream:").pack(side="left")
        self.stream_combo = ttk.Combobox(f1, textvariable=self.stream_var, values=["", "general", "science", "management", "humanities", "education", "law"], state="readonly", width=13)
        self.stream_combo.pack(side="left", padx=4); self.stream_combo.bind("<<ComboboxSelected>>", lambda _e: self._on_grade())

        self.sub_cb = ttk.Combobox(left, textvariable=self.subject_var, state="readonly")
        self.sub_cb.pack(fill="x", pady=2); self.sub_cb.bind("<<ComboboxSelected>>", lambda _e: self._on_subject())
        self.ch_cb = ttk.Combobox(left, textvariable=self.chapter_var, state="readonly")
        self.ch_cb.pack(fill="x", pady=2); self.ch_cb.bind("<<ComboboxSelected>>", lambda _e: self._on_chapter())
        ttk.Label(left, text="Every MCQ inherits the selected Grade / Stream / Subject / Chapter and optional Topic / Subtopic. Import batch accepts all questions/options first, then a separate answer-key and explanation sheet matched by question number. A complete batch creates one reviewable PR; individual edits can still be saved as private drafts.", foreground="#475569", wraplength=280, justify="left").pack(anchor="w", pady=(2,5))

        self.listbox = tk.Listbox(left, font=("Segoe UI", 9))
        self.listbox.pack(fill="both", expand=True, pady=6)
        self.listbox.bind("<<ListboxSelect>>", self._on_select_mcq)

        lbtns = ttk.Frame(left); lbtns.pack(fill="x")
        ttk.Button(lbtns, text="Next MCQ", command=self._next_mcq).pack(side="left")
        ttk.Button(lbtns, text="↑ Up", width=5, command=lambda: self._move_mcq(-1)).pack(side="left", padx=2)
        ttk.Button(lbtns, text="↓ Down", width=6, command=lambda: self._move_mcq(1)).pack(side="left", padx=2)
        ttk.Button(lbtns, text="Delete", command=self._delete_selected_mcq).pack(side="left", padx=2)
        lbtns2 = ttk.Frame(left); lbtns2.pack(fill="x", pady=(4, 0))
        ttk.Button(lbtns2, text="Sync published", command=self._sync_mcqs).pack(side="left")
        ttk.Button(lbtns2, text="Load private drafts", command=self._load_private_drafts).pack(side="left", padx=4)
        ttk.Button(lbtns2, text="Import batch…", command=self._import_mcq_text).pack(side="left", padx=4)
        ttk.Button(lbtns2, text="Export JSON…", command=self._export_json).pack(side="right")

        self.id_var = tk.StringVar()
        self.num_var = tk.StringVar(value="")
        self.topic_var = tk.StringVar()
        self.subtopic_var = tk.StringVar()
        self.cref_var = tk.StringVar()
        self.marks_var = tk.StringVar(value="1")
        self.diff_var = tk.StringVar(value="medium")
        self.correct_var = tk.StringVar(value="A")
        self.status_var = tk.StringVar(value="published")
        self.opt_vars = {k: tk.StringVar() for k in ("A", "B", "C", "D")}
        self.source_info_var = tk.StringVar(value="Mode: New MCQ (SolvedQuestion schema)")

        ttk.Label(right, textvariable=self.source_info_var, foreground="#176B3A", font=("Segoe UI", 9, "bold")).pack(anchor="w", pady=(0, 4))
        meta = ttk.Frame(right); meta.pack(fill="x", pady=(0, 6))
        ttk.Label(meta, text="ID:").pack(side="left"); ttk.Entry(meta, textvariable=self.id_var, width=20).pack(side="left", padx=4)
        ttk.Label(meta, text="Q#:").pack(side="left"); ttk.Entry(meta, textvariable=self.num_var, width=4).pack(side="left", padx=4)
        ttk.Label(meta, text="Marks:").pack(side="left"); ttk.Entry(meta, textvariable=self.marks_var, width=4).pack(side="left", padx=4)
        ttk.Label(meta, text="Difficulty:").pack(side="left"); ttk.Combobox(meta, textvariable=self.diff_var, values=["easy", "medium", "hard"], state="readonly", width=8).pack(side="left", padx=4)
        ttk.Label(meta, text="Status:").pack(side="left"); ttk.Combobox(meta, textvariable=self.status_var, values=["published", "draft", "needs_review"], state="readonly", width=12).pack(side="left", padx=4)

        ttk.Label(right, text="Question statement (Markdown + LaTeX):").pack(anchor="w")
        question_area = ttk.Frame(right)
        question_area.pack(fill="x", pady=(2, 6))
        question_scroll = ttk.Scrollbar(question_area, orient="vertical")
        self.q_text = tk.Text(question_area, height=7, wrap="word", font=("Segoe UI", 10), yscrollcommand=question_scroll.set)
        question_scroll.configure(command=self.q_text.yview)
        question_scroll.pack(side="right", fill="y")
        self.q_text.pack(side="left", fill="both", expand=True)

        for k in ("A", "B", "C", "D"):
            r = ttk.Frame(right); r.pack(fill="x", pady=2)
            ttk.Label(r, text=f"Option {k}:", width=9).pack(side="left")
            ttk.Entry(r, textvariable=self.opt_vars[k]).pack(side="left", fill="x", expand=True)

        ans_row = ttk.Frame(right); ans_row.pack(fill="x", pady=6)
        ttk.Label(ans_row, text="Correct Answer:").pack(side="left")
        ttk.Combobox(ans_row, textvariable=self.correct_var, values=["A", "B", "C", "D"], state="readonly", width=5).pack(side="left", padx=4)
        ttk.Button(ans_row, text="Insert Image Token…", command=self._insert_image_token).pack(side="right")
        location_row = ttk.Frame(right); location_row.pack(fill="x", pady=(0, 6))
        ttk.Label(location_row, text="Topic:").pack(side="left")
        ttk.Entry(location_row, textvariable=self.topic_var, width=22).pack(side="left", padx=4)
        ttk.Label(location_row, text="Subtopic:").pack(side="left", padx=(8, 2))
        ttk.Entry(location_row, textvariable=self.subtopic_var, width=22).pack(side="left", padx=4)
        ttk.Label(location_row, text="Ref:").pack(side="left")
        ttk.Entry(location_row, textvariable=self.cref_var, width=16).pack(side="left", padx=4)

        ttk.Label(right, text="Answer explanation (LaTeX supported):").pack(anchor="w")
        explanation_area = ttk.Frame(right)
        explanation_area.pack(fill="both", expand=True, pady=(2, 6))
        explanation_scroll = ttk.Scrollbar(explanation_area, orient="vertical")
        self.exp_text = tk.Text(explanation_area, height=7, wrap="word", font=("Segoe UI", 9), yscrollcommand=explanation_scroll.set)
        explanation_scroll.configure(command=self.exp_text.yview)
        explanation_scroll.pack(side="right", fill="y")
        self.exp_text.pack(side="left", fill="both", expand=True)

        rbtns = ttk.Frame(right); rbtns.pack(fill="x")
        ttk.Button(rbtns, text="Preview as Student", command=self._preview_student).pack(side="left", padx=(0, 6))
        ttk.Button(rbtns, text="Preview in Website Renderer", command=self._preview_website).pack(side="left", padx=4)
        ttk.Button(rbtns, text="Save Private Draft", command=self._save_private_cloud_draft).pack(side="left", padx=4)
        publish_row = ttk.Frame(right); publish_row.pack(fill="x", pady=(5, 0))
        ttk.Button(publish_row, text="Publish this MCQ", style="Publish.TButton", command=self._publish_public_mcq).pack(side="left", padx=(0, 6))
        ttk.Button(publish_row, text="Publish all lesson MCQs", style="Publish.TButton", command=self._publish_lesson_mcq_batch).pack(side="left", padx=4)
        ttk.Label(right, text="Publish this MCQ creates one reviewable PR. Publish all lesson MCQs collects every private draft for this exact Grade / Stream / Subject / Chapter and publishes the batch in one PR. Students receive questions only after review, merge and deployment; correct answers stay server-side.", foreground="#475569", wraplength=650, justify="left").pack(anchor="w", pady=(5,0))

        self._on_grade()
        self._apply_initial_context()
        self._new_mcq()

    def _preview_student(self):
        q = self.q_text.get("1.0", "end-1c").strip()
        if not q:
            messagebox.showinfo("Empty MCQ", "Enter a question statement to preview.", parent=self)
            return
        win = tk.Toplevel(self)
        win.title("Student MCQ Preview")
        win.geometry("620x460")
        win.transient(self)
        frm = ttk.Frame(win, padding=16)
        frm.pack(fill="both", expand=True)
        ttk.Label(frm, text=f"Question ({self.marks_var.get()} mark · {self.diff_var.get()})", foreground="#6E6E73", font=("Segoe UI", 9, "bold")).pack(anchor="w")
        ttk.Label(frm, text=q, wraplength=560, font=("Segoe UI", 11, "bold")).pack(anchor="w", pady=(6, 12))
        choice_var = tk.StringVar(value="")
        for k in ("A", "B", "C", "D"):
            txt = self.opt_vars[k].get().strip() or "(empty option)"
            ttk.Radiobutton(frm, text=f"{k}. {txt}", variable=choice_var, value=k).pack(anchor="w", pady=3)
        feedback_var = tk.StringVar(value="Select an option and click Check Answer.")
        ttk.Label(frm, textvariable=feedback_var, wraplength=560, foreground="#176B3A", font=("Segoe UI", 9, "bold")).pack(anchor="w", pady=(12, 8))
        def check():
            sel = choice_var.get()
            if not sel:
                feedback_var.set("Please choose an option first.")
                return
            corr = self.correct_var.get().strip().upper()
            if corr not in ("A", "B", "C", "D"):
                feedback_var.set("The answer key is missing. Review this question before publishing.")
                return
            exp = self.exp_text.get("1.0", "end-1c").strip()
            if sel == corr:
                feedback_var.set(f"Correct! Option {corr}.\n{exp}".strip())
            else:
                feedback_var.set(f"Incorrect. Correct option is {corr}.\n{exp}".strip())
        ttk.Button(frm, text="Check Answer", style="Publish.TButton", command=check).pack(anchor="w")

    def _preview_website(self):
        """Open the current MCQ in the exact website UI; never publishes the answer key."""
        try:
            if not self.preview_callback:
                raise RuntimeError("Website preview is unavailable. Launch the canonical Python Studio.")
            question = self.q_text.get("1.0", "end-1c").strip()
            if not question:
                raise ValueError("Enter the MCQ question before previewing.")
            record_options = [
                {"key": key, "text": self.opt_vars[key].get().strip()}
                for key in ("A", "B", "C", "D")
            ]
            subject = self.subject_map.get(self.subject_var.get()) or {}
            chapter = self.chapter_map.get(self.chapter_var.get()) or {}
            context_label = " / ".join([
                f"Grade {self.grade_var.get()}",
                str(subject.get("name") or "Subject"),
                str(chapter.get("title") or "Chapter"),
            ])
            draft = {
                "schemaVersion": 1,
                "contentType": "school-mcq-draft",
                "contentLabel": "Multiple-choice question",
                "title": "MCQ Website Preview",
                "summary": context_label,
                "question": question,
                "body": "",
                "context": {
                    "programme": "school",
                    "grade": self.grade_var.get(),
                    "stream": self.stream_var.get(),
                    "subjectId": subject.get("id", ""),
                    "chapterId": chapter.get("id", ""),
                    "subjectName": subject.get("name", ""),
                    "chapterTitle": chapter.get("title", ""),
                    "topicTitle": self.topic_var.get().strip(),
                    "subtopicTitle": self.subtopic_var.get().strip(),
                    "label": context_label,
                },
                "fields": {
                    "questionText": question,
                    "options": record_options,
                    "correctOptionKey": self.correct_var.get().strip().upper(),
                    "mcqExplanation": self.exp_text.get("1.0", "end-1c").strip(),
                    "marks": int(self.marks_var.get() or 1),
                    "difficulty": self.diff_var.get(),
                },
                "status": "draft",
            }
            self.preview_callback(draft)
        except Exception as exc:
            messagebox.showerror("Website MCQ preview failed", str(exc), parent=self)

    def _import_mcq_text(self):
        win = tk.Toplevel(self)
        win.title("Import MCQs — questions first, answer key second")
        fit_window_to_screen(win, 920, 800, min_width=760, min_height=500)
        win.transient(self)
        frm = ttk.Frame(win, padding=12)
        frm.pack(fill="both", expand=True)
        ttk.Label(
            frm,
            text="First paste all numbered questions and their A–D options. Correct answers and explanations can be pasted separately in the second box below.",
            font=("Segoe UI", 9, "bold"),
            wraplength=710,
        ).pack(anchor="w")
        question_paste_area = ttk.Frame(frm)
        question_paste_area.pack(fill="x", pady=(8, 4))
        question_paste_scroll = ttk.Scrollbar(question_paste_area, orient="vertical")
        txt = tk.Text(question_paste_area, height=8, wrap="word", font=("Segoe UI", 9), yscrollcommand=question_paste_scroll.set)
        question_paste_scroll.configure(command=txt.yview)
        question_paste_scroll.pack(side="right", fill="y")
        txt.pack(side="left", fill="both", expand=True)

        ttk.Label(
            frm,
            text="Second paste — answer key and explanations (optional until you have them):",
            font=("Segoe UI", 9, "bold"),
        ).pack(anchor="w", pady=(4, 0))
        answer_paste_area = ttk.Frame(frm)
        answer_paste_area.pack(fill="x", pady=(4, 8))
        answer_paste_scroll = ttk.Scrollbar(answer_paste_area, orient="vertical")
        answer_txt = tk.Text(answer_paste_area, height=7, wrap="word", font=("Segoe UI", 9), yscrollcommand=answer_paste_scroll.set)
        answer_paste_scroll.configure(command=answer_txt.yview)
        answer_paste_scroll.pack(side="right", fill="y")
        answer_txt.pack(side="left", fill="both", expand=True)
        ttk.Label(
            frm,
            text="Example: Answer Key / 1. B / 2. D, then Explanations / 1. Explanation for Q1 / 2. Explanation for Q2. Matching uses question numbers, not paste order.",
            foreground="#475569", wraplength=760,
        ).pack(anchor="w", pady=(0, 6))

        result_frame = ttk.LabelFrame(frm, text="Imported question queue — all parsed questions are retained")
        result_frame.pack(fill="both", expand=True, pady=(2, 8))
        result_list = tk.Listbox(result_frame, height=11, font=("Segoe UI", 9), exportselection=False)
        result_scroll = ttk.Scrollbar(result_frame, orient="vertical", command=result_list.yview)
        result_list.configure(yscrollcommand=result_scroll.set)
        result_list.pack(side="left", fill="both", expand=True, padx=(8, 0), pady=8)
        result_scroll.pack(side="right", fill="y", padx=(0, 8), pady=8)

        parsed_items = []
        details_var = tk.StringVar(value="Paste source text, then click Parse MCQs.")
        ttk.Label(frm, textvariable=details_var, foreground="#475569", wraplength=710).pack(anchor="w", pady=(0, 8))

        def show_selected(_event=None):
            selection = result_list.curselection()
            if not selection:
                return
            item = parsed_items[int(selection[0])]
            reasons = "; ".join(item.review_reasons) if item.review_reasons else "No parser warnings."
            details_var.set(
                f"Question {item.number}: {item.question_text[:260]}\n"
                f"Options found: {len(item.options)}/4 · Answer key: {item.correct_key or 'missing'} · "
                f"Marks: {item.marks} · {reasons}"
            )

        def parse_batch():
            parsed_items.clear()
            result_list.delete(0, "end")
            try:
                parsed_items.extend(parse_mcq_text(txt.get("1.0", "end-1c")))
                answer_source = answer_txt.get("1.0", "end-1c")
                if answer_source.strip():
                    apply_mcq_answer_key_text(parsed_items, answer_source)
            except Exception as exc:
                details_var.set("The pasted source could not be matched safely.")
                messagebox.showerror(
                    "MCQ import could not be parsed",
                    str(exc) + "\n\nYour pasted question and answer text remains in this window.",
                    parent=win,
                )
                return
            if not parsed_items:
                details_var.set("No questions were recognized. Check numbering and A–D option labels.")
                messagebox.showwarning("No MCQs Found", "No questions were recognized. Your pasted source remains in this window.", parent=win)
                return
            for index, item in enumerate(parsed_items, start=1):
                state = "NEEDS REVIEW" if item.needs_review else "READY"
                question = " ".join(item.question_text.split())
                result_list.insert("end", f"{index}. [{state}] Q{item.number}: {question[:88]}")
            result_list.selection_set(0)
            show_selected()
            review_count = sum(1 for item in parsed_items if item.needs_review)
            details_var.set(
                f"Parsed {len(parsed_items)} MCQ(s); {review_count} need manual review. "
                "The full question list is kept together. Paste the separate answer sheet before publishing; items marked NEEDS REVIEW are blocked."
            )

        def load_selected():
            selection = result_list.curselection()
            if not selection:
                messagebox.showinfo("Select a question", "Choose a question from the import queue first.", parent=win)
                return
            item = parsed_items[int(selection[0])]
            self._new_mcq()
            self.q_text.insert("1.0", item.question_text)
            for key in ("A", "B", "C", "D"):
                self.opt_vars[key].set(item.options.get(key, ""))
            self.correct_var.set(item.correct_key if item.correct_key in ("A", "B", "C", "D") else "")
            if item.explanation:
                self.exp_text.insert("1.0", item.explanation)
            self.num_var.set(str(item.number) if item.number else "")
            self.marks_var.set(str(item.marks))
            self.status_var.set("needs_review" if item.needs_review else "draft")
            self.source_info_var.set(
                f"Imported Q{item.number} · {len(item.options)}/4 options · "
                f"{'manual review required' if item.needs_review else 'parser checks passed'}"
            )
            details_var.set(f"Loaded Q{item.number}. The source queue remains intact; select another item when ready.")

        def publish_imported_batch():
            if not parsed_items:
                messagebox.showinfo("Parse the source first", "Paste the questions and options, add the answer key/explanations, then click Parse before publishing.", parent=win)
                return
            subject = self.subject_map.get(self.subject_var.get()) or {}
            chapter = self.chapter_map.get(self.chapter_var.get()) or {}
            if not subject.get("id") or not chapter.get("id"):
                messagebox.showerror("Lesson not selected", "Choose the exact Grade, Subject and Chapter before publishing MCQs.", parent=win)
                return

            # Require the two source sheets to be reconciled before any public PR.
            review_items = [
                item for item in parsed_items
                if item.needs_review or item.review_reasons
                or item.correct_key not in ("A", "B", "C", "D")
                or not str(item.explanation or "").strip()
            ]
            if review_items:
                examples = ", ".join(f"Q{item.number}" for item in review_items[:12])
                messagebox.showerror(
                    "MCQ batch needs answers or review",
                    f"{len(review_items)} MCQ(s) are incomplete or flagged: {examples}.\n\n"
                    "Paste the separate answer key and explanations into the second box, click Parse again, "
                    "and resolve any missing options or warnings. No PR was created.",
                    parent=win,
                )
                return

            numbers = []
            records = []
            for item in parsed_items:
                try:
                    number = int(item.number)
                except (TypeError, ValueError):
                    messagebox.showerror("Invalid MCQ number", "Every imported MCQ must have a positive question number.", parent=win)
                    return
                if number < 1 or number in numbers:
                    messagebox.showerror(
                        "Duplicate or invalid question number",
                        f"Question number {number} is missing, invalid or duplicated. Correct the question paste before publishing.",
                        parent=win,
                    )
                    return
                numbers.append(number)
                record = build_school_mcq_record(
                    mcq_id=f"mcq-{uuid.uuid4().hex[:12]}",
                    grade=self.grade_var.get(),
                    stream=self.stream_var.get(),
                    subject_id=subject["id"],
                    chapter_id=chapter["id"],
                    question_text=item.question_text,
                    options=item.options,
                    correct_key=item.correct_key,
                    explanation=item.explanation,
                    marks=item.marks,
                    difficulty="medium",
                    topic_title=self.topic_var.get().strip(),
                    curriculum_ref="",
                    status="published",
                )
                record["sourceQuestionNumber"] = number
                record["subtopicTitle"] = self.subtopic_var.get().strip()
                records.append(record)

            try:
                ordered_records = validate_school_mcq_batch(records)
            except Exception as exc:
                messagebox.showerror("MCQ batch validation failed", str(exc), parent=win)
                return
            question_preview = "\n".join(
                f"{index}. Q{record.get('sourceQuestionNumber')}: {str(record.get('questionText') or '').strip()[:140]}"
                for index, record in enumerate(ordered_records, start=1)
            )
            if not messagebox.askyesno(
                "Create one public MCQ PR",
                f"This creates one reviewable pull request for {len(ordered_records)} MCQ(s).\n\n"
                f"Lesson: Grade {self.grade_var.get()} / {self.stream_var.get()} / "
                f"{subject.get('name')} / {chapter.get('title')}\n\n"
                f"{question_preview}\n\n"
                "Every question has A–D options, a matching answer key and an explanation. "
                "Correct answers are written through the server-side answer-key generator. "
                "Students will not see the questions until the PR is reviewed, merged and deployed.",
                parent=win,
            ):
                return

            try:
                result = publish_static_mcq_batch_pr(self.repo, ordered_records)
                if result.get("prUrl"):
                    details_var.set(
                        f"Created one MCQ content PR for {result.get('count', len(ordered_records))} new questions; "
                        f"{result.get('skippedCount', 0)} unchanged published questions were skipped."
                    )
                    self.source_info_var.set(
                        f"One MCQ batch PR created · Grade {self.grade_var.get()} / "
                        f"{subject.get('name')} / {chapter.get('title')}."
                    )
                    messagebox.showinfo(
                        "MCQ batch PR created",
                        f"One PR contains {result.get('count', len(ordered_records))} new question(s).\n"
                        f"Unchanged questions skipped: {result.get('skippedCount', 0)}\n\n"
                        f"{result['prUrl']}\n\n"
                        "This is not live yet. The PR must pass checks, be reviewed, merged and deployed.",
                        parent=win,
                    )
                    webbrowser.open(result["prUrl"])
                    win.destroy()
                else:
                    messagebox.showwarning(
                        "MCQ branch created; PR needs attention",
                        f"Branch: {result.get('branch', '')}\n"
                        f"{', '.join(result.get('modifiedPaths') or [])}\n"
                        f"{result.get('prNotice') or 'GitHub CLI did not return a PR URL.'}",
                        parent=win,
                    )
            except Exception as exc:
                messagebox.showerror(
                    "MCQ batch publication failed",
                    str(exc) + "\n\nYour pasted questions and answer key remain in this window. No direct change was made to master.",
                    parent=win,
                )


        controls = ttk.Frame(frm)
        controls.pack(fill="x")
        ttk.Button(controls, text="Parse questions + options + answer sheet", style="Publish.TButton", command=parse_batch).pack(side="left")
        ttk.Button(controls, text="Load Selected into Editor", command=load_selected).pack(side="left", padx=8)
        ttk.Button(controls, text="Create one public MCQ PR", style="Publish.TButton", command=publish_imported_batch).pack(side="left", padx=4)
        ttk.Button(controls, text="Close Queue", command=win.destroy).pack(side="right")

        def invalidate_queue(_event=None):
            parsed_items.clear()
            result_list.delete(0, "end")
            details_var.set("Source text changed. Parse the questions and answer sheet again before saving.")
        txt.bind("<KeyRelease>", invalidate_queue)
        answer_txt.bind("<KeyRelease>", invalidate_queue)

    def _apply_initial_context(self):
        """Select the exact curriculum destination passed by the lesson composer."""
        ctx = self.initial_context
        if not ctx or ctx.get("programme") != "school":
            return
        grade = str(ctx.get("grade") or "")
        if grade in {str(n) for n in range(6, 13)}:
            self.grade_var.set(grade)
        self.stream_var.set(str(ctx.get("stream") or ""))
        self._on_grade()
        subject_label = next(
            (label for label, row in self.subject_map.items() if row.get("id") == ctx.get("subjectId")),
            None,
        )
        if subject_label:
            self.subject_var.set(subject_label)
            self._on_subject()
        chapter_label = next(
            (label for label, row in self.chapter_map.items() if row.get("id") == ctx.get("chapterId")),
            None,
        )
        if chapter_label:
            self.chapter_var.set(chapter_label)
            self._refresh_mcqs()
        if hasattr(self, "topic_var"):
            self.topic_var.set(str(ctx.get("topicTitle") or ""))
        if hasattr(self, "subtopic_var"):
            self.subtopic_var.set(str(ctx.get("subtopicTitle") or ""))
        self.source_info_var.set(
            f"Lesson link: Grade {self.grade_var.get()} · {self.subject_var.get()} · {self.chapter_var.get()}. "
            "Every saved MCQ will use these exact curriculum IDs."
        )

    def _on_grade(self):
        # Grades 6–10 are basic-level grades and must not inherit a senior stream filter.
        g = self.grade_var.get()
        if g in {"6", "7", "8", "9", "10"}:
            self.stream_var.set("general")
            self.stream_combo["values"] = ["general"]
        else:
            self.stream_combo["values"] = ["", "general", "science", "management", "humanities", "education", "law"]
            if self.stream_var.get() == "general":
                self.stream_var.set("")
        self.topic_var.set("")
        self.subtopic_var.set("")
        rows = filter_school_subjects_by_grade(self.subjects, g, self.stream_var.get())
        self.subject_map = {f"{s.get('name')} ({s.get('id')})": s for s in rows}
        vals = list(self.subject_map)
        self.sub_cb["values"] = vals; self.subject_var.set(vals[0] if vals else ""); self._on_subject()

    def _on_subject(self):
        # A Subject change invalidates topic/subtopic text from the old subject.
        self.topic_var.set("")
        self.subtopic_var.set("")
        s = self.subject_map.get(self.subject_var.get())
        rows = [c for c in self.chapters if s and c.get("subjectId") == s.get("id")]
        self.chapter_map = {f"{c.get('title')} ({c.get('id')})": c for c in rows}
        vals = list(self.chapter_map)
        self.ch_cb["values"] = vals; self.chapter_var.set(vals[0] if vals else ""); self._refresh_mcqs()

    def _on_chapter(self):
        # Do not carry a topic label from one chapter into another.
        self.topic_var.set("")
        self.subtopic_var.set("")
        self._refresh_mcqs()

    def _sync_mcqs(self):
        if not self.admin_client.connected:
            prompt_admin_token(self, self.admin_client)
        self.sync_client.sync_now(); self._refresh_mcqs()

    def _refresh_mcqs(self):
        s = self.subject_map.get(self.subject_var.get())
        c = self.chapter_map.get(self.chapter_var.get())
        # Never keep an old lesson's question loaded after changing Grade/Stream/Subject/Chapter.
        loaded = self.loaded_record if isinstance(self.loaded_record, dict) else None
        if loaded:
            selected_grade = self.grade_var.get()
            selected_stream = str(self.stream_var.get() or "").strip()
            loaded_stream = str(loaded.get("stream") or "").strip()
            wrong_lesson = (
                str(loaded.get("grade") or "") != selected_grade
                or (loaded.get("subjectId") or "") != (s.get("id", "") if s else "")
                or (loaded.get("chapterId") or "") != (c.get("id", "") if c else "")
                or (
                    selected_stream and loaded_stream
                    and selected_stream != loaded_stream
                )
            )
            if wrong_lesson:
                if self._has_unsaved_mcq_edits():
                    save_first = messagebox.askyesnocancel(
                        "Unsaved MCQ edits",
                        "You have unsaved edits in the current MCQ. Save as a private draft before switching lessons?\n\n"
                        "Yes = Save private draft & switch\nNo = Discard edits & switch\nCancel = Stay",
                        parent=self,
                    )
                    if save_first is True:
                        self._save_private_cloud_draft()
                    elif save_first is None:
                        return
                self._new_mcq()
        self.mcqs = self.sync_client.filter_items(
            grade=self.grade_var.get(), subject_id=s.get("id", "") if s else "",
            chapter_id=c.get("id", "") if c else "", content_type="mcq",
        )
        self._render_mcq_listbox()
        if getattr(self, "is_new_mcq", False) and hasattr(self, "num_var") and not self._has_unsaved_mcq_edits():
            self.num_var.set(str(self._next_question_number(self.mcqs)))

    def _has_unsaved_mcq_edits(self) -> bool:
        q = self.q_text.get("1.0", "end-1c").strip()
        exp = self.exp_text.get("1.0", "end-1c").strip()
        opts = [v.get().strip() for v in self.opt_vars.values()]
        if not self.loaded_record:
            return bool(q or exp or any(opts))
        rec = self.loaded_record
        if q != str(rec.get("questionText") or "").strip():
            return True
        if exp != str(rec.get("mcqExplanation") or "").strip():
            return True
        rec_opts = {str(o.get("key") or "").upper(): str(o.get("text") or "").strip() for o in (rec.get("options") or [])}
        if any(self.opt_vars[k].get().strip() != rec_opts.get(k, "") for k in ("A", "B", "C", "D")):
            return True
        expected_number = rec.get("sourceQuestionNumber") or rec.get("questionNumber")
        if self.num_var.get().strip() != (str(expected_number) if expected_number is not None else ""):
            return True
        comparisons = (
            (self.correct_var.get().strip().upper(), str(rec.get("correctOptionKey") or "A").strip().upper()),
            (self.topic_var.get().strip(), str(rec.get("topicTitle") or "").strip()),
            (self.subtopic_var.get().strip(), str(rec.get("subtopicTitle") or "").strip()),
            (self.cref_var.get().strip(), str(rec.get("curriculumRef") or "").strip()),
            (self.marks_var.get().strip(), str(rec.get("marks", 1))),
            (self.diff_var.get().strip(), str(rec.get("difficulty", "medium"))),
            (self.status_var.get().strip(), str(rec.get("status", "published"))),
        )
        return any(current != saved for current, saved in comparisons)

    def _render_mcq_listbox(self, select_index: int | None = None):
        self.listbox.delete(0, "end")
        for idx, row in enumerate(self.mcqs, 1):
            source = "[PRIVATE DRAFT] " if row.get("_cloudDraft") else "[PUBLISHED] "
            title = row.get("title") or row.get("questionText") or row.get("id", "MCQ")
            self.listbox.insert("end", f"{idx}. {source}{row.get('id')} · {str(title)[:60]}")
        if select_index is not None and 0 <= select_index < len(self.mcqs):
            self.listbox.selection_set(select_index)
            self.listbox.see(select_index)

    def _move_mcq(self, delta: int):
        sel = self.listbox.curselection()
        if not sel:
            messagebox.showinfo("Select an MCQ", "Select an MCQ in the list to reorder it.", parent=self)
            return
        idx = int(sel[0])
        target = idx + delta
        if target < 0 or target >= len(self.mcqs):
            return
        if self._has_unsaved_mcq_edits():
            choice = messagebox.askyesnocancel(
                "Unsaved MCQ edits",
                "Save the current MCQ as a private draft before reordering?\n\n"
                "Yes = Save & continue\nNo = Discard current edits & continue\nCancel = Stay",
                parent=self,
            )
            if choice is None:
                return
            if choice:
                try:
                    self._save_current_private_record()
                except Exception as exc:
                    messagebox.showerror(
                        "MCQ not saved",
                        "The current question could not be saved, so its order was not changed.\n\n" + str(exc),
                        parent=self,
                    )
                    return
            else:
                self._new_mcq()
        self.mcqs[idx], self.mcqs[target] = self.mcqs[target], self.mcqs[idx]
        self._render_mcq_listbox(select_index=target)
        try:
            self._persist_private_mcq_order()
            self.source_info_var.set("Private MCQ order saved to cloud drafts.")
        except Exception as exc:
            messagebox.showerror(
                "MCQ order not saved",
                "The visible order changed in this window, but cloud persistence failed. "
                "Do not close the editor until you retry.\n\n" + str(exc),
                parent=self,
            )

    def _persist_private_mcq_order(self):
        """Persist the current relative order of private lesson MCQs across sessions."""
        private_rows = [
            row for row in self.mcqs
            if row.get("_cloudDraft") and row.get("_cloudDraftId")
        ]
        if not private_rows:
            return
        store = self.get_cloud_store()
        for order, row in enumerate(private_rows, 1):
            raw = dict(row.get("_rawRecord") or {})
            if raw.get("sortOrder") == order:
                continue
            raw["sortOrder"] = order
            row["_rawRecord"] = raw
            payload = {
                "id": str(row["_cloudDraftId"]),
                "contentType": "school-mcq-draft",
                "title": str(raw.get("questionText") or "Untitled MCQ")[:120],
                "record": raw,
                "context": {
                    "programme": "school",
                    "grade": str(raw.get("grade") or self.grade_var.get()),
                    "stream": str(raw.get("stream") or self.stream_var.get()),
                    "subjectId": str(raw.get("subjectId") or ""),
                    "chapterId": str(raw.get("chapterId") or ""),
                    "topicTitle": str(raw.get("topicTitle") or ""),
                    "subtopicTitle": str(raw.get("subtopicTitle") or ""),
                },
                "status": str(raw.get("status") or "draft"),
            }
            result = store.create_or_save_draft(payload)
            row["_cloudRevision"] = result.get("revision")

    def _delete_selected_mcq(self):
        sel = self.listbox.curselection()
        if not sel:
            messagebox.showinfo("Select an MCQ", "Select an MCQ in the list first.", parent=self)
            return
        idx = int(sel[0])
        item = self.mcqs[idx]
        label = item.get("title") or item.get("questionText") or item.get("id", "MCQ")
        if not messagebox.askyesno(
            "Confirm Delete MCQ",
            f"Delete this MCQ from the current list?\n\n{str(label)[:140]}",
            parent=self,
        ):
            return
        if item.get("_cloudDraft") and item.get("_cloudDraftId"):
            try:
                store = self.get_cloud_store()
                store.archive_draft(str(item["_cloudDraftId"]))
            except Exception as exc:
                messagebox.showerror("Cloud draft delete failed", str(exc), parent=self)
                return
        del self.mcqs[idx]
        self._render_mcq_listbox()
        self._new_mcq()
        self.source_info_var.set("Deleted selected MCQ.")

    def _insert_image_token(self):
        path = filedialog.askopenfilename(
            title="Select image for MCQ",
            filetypes=[("Images", "*.png *.jpg *.jpeg *.webp"), ("All files", "*.*")],
            parent=self,
        )
        if not path:
            return
        try:
            src = Path(path).resolve(strict=True)
            if not src.is_file() or src.suffix.lower() not in {".png", ".jpg", ".jpeg", ".webp"}:
                raise ValueError("Choose a PNG, JPG, JPEG or WebP image.")
            if src.stat().st_size > 20 * 1024 * 1024:
                raise ValueError("The selected image is larger than the 20 MB authoring limit.")

            repo_root = Path(self.repo).resolve()
            public_root = (repo_root / "web" / "public").resolve()
            asset_dir = (public_root / "images" / "editor-content" / "mcqs").resolve()
            asset_dir.relative_to(public_root)
            asset_dir.mkdir(parents=True, exist_ok=True)
            destination = asset_dir / f"mcq-{uuid.uuid4().hex}{src.suffix.lower()}"
            shutil.copy2(src, destination)

            alt = " ".join(src.stem.replace("_", " ").replace("-", " ").split())
            alt = alt.replace("[", "").replace("]", "").replace("(", "").replace(")", "") or "Diagram"
            public_path = f"/images/editor-content/mcqs/{destination.name}"
            token = f"\n![{alt}]({public_path})\n"
            self.q_text.insert("insert", token)
        except Exception as exc:
            messagebox.showerror("Could not add MCQ image", str(exc), parent=self)

    def _next_mcq(self):
        """Protect an unfinished MCQ before clearing the editor for the next item."""
        if self._has_unsaved_mcq_edits():
            choice = messagebox.askyesnocancel(
                "Unsaved MCQ",
                "The current MCQ has unsaved changes. What should happen before opening the next one?\n\n"
                "Yes = Save as a private draft, then continue\n"
                "No = Discard these edits and continue\n"
                "Cancel = Stay on this MCQ",
                parent=self,
            )
            if choice is None:
                return
            if choice:
                try:
                    self._save_current_private_record()
                except Exception as exc:
                    messagebox.showerror(
                        "MCQ not saved",
                        "The current question is still open. It was not cleared because the private draft could not be saved.\n\n"
                        + str(exc),
                        parent=self,
                    )
                    return
        self._new_mcq()

    @staticmethod
    def _next_question_number(records: list[dict] | None) -> int:
        """Return max existing source/question number + 1, tolerating legacy records."""
        used_numbers: list[int] = []
        for item in records or []:
            if not isinstance(item, dict):
                continue
            raw = item.get("_rawRecord")
            record = raw if isinstance(raw, dict) else item
            value = (record.get("sourceQuestionNumber") or record.get("questionNumber")
                     or item.get("sourceQuestionNumber") or item.get("questionNumber"))
            try:
                number = int(value)
            except (TypeError, ValueError):
                continue
            if number > 0:
                used_numbers.append(number)
        return max(used_numbers, default=0) + 1

    def _new_mcq(self):
        self.is_new_mcq = True
        self.loaded_record = None
        self.id_var.set(f"mcq-{uuid.uuid4().hex[:10]}")
        self.num_var.set(str(self._next_question_number(getattr(self, "mcqs", None))))
        self.q_text.delete("1.0", "end"); self.exp_text.delete("1.0", "end")
        for v in self.opt_vars.values(): v.set("")
        self.correct_var.set("A")
        self.marks_var.set("1")
        self.diff_var.set("medium")
        self.status_var.set("draft")
        # Keep the lesson topic and subtopic when starting another MCQ in
        # the same chapter. Only the per-question reference is cleared.
        self.cref_var.set("")
        self.source_info_var.set("New MCQ · save as a private draft; select the lesson on the left.")

    def _on_select_mcq(self, _event=None):
        sel = self.listbox.curselection()
        if not sel: return
        item = self.mcqs[sel[0]]
        rec = item.get("_rawRecord")
        if rec is None and self.admin_client.connected:
            try:
                rec = self.admin_client.fetch_studio_record(item["id"], "mcq").get("record")
            except Exception as exc:
                messagebox.showerror("Fetch MCQ failed", str(exc), parent=self); return
        if not isinstance(rec, dict): return
        self.is_new_mcq = bool(item.get("_cloudDraft"))
        self.loaded_record = rec
        self.id_var.set(str(rec.get("id", "")))
        self.q_text.delete("1.0", "end"); self.q_text.insert("1.0", rec.get("questionText", ""))
        for opt in rec.get("options") or []:
            k = str(opt.get("key", "")).upper()
            if k in self.opt_vars: self.opt_vars[k].set(str(opt.get("text", "")))
        self.correct_var.set(str(rec.get("correctOptionKey") or "A"))
        self.exp_text.delete("1.0", "end"); self.exp_text.insert("1.0", rec.get("mcqExplanation", ""))
        q_num = rec.get("sourceQuestionNumber") or rec.get("questionNumber")
        self.num_var.set(str(q_num) if q_num is not None else "")
        self.marks_var.set(str(rec.get("marks", 1)))
        self.diff_var.set(str(rec.get("difficulty", "medium")))
        self.topic_var.set(str(rec.get("topicTitle", "")))
        self.subtopic_var.set(str(rec.get("subtopicTitle", "")))
        self.cref_var.set(str(rec.get("curriculumRef", "")))
        self.status_var.set(str(rec.get("status", "published")))
        if item.get("_cloudDraft"):
            self.source_info_var.set(
                f"Editing private cloud draft · {item.get('_cloudDraftId')} · "
                f"revision {item.get('_cloudRevision') or '?'} · not visible to students."
            )
        else:
            mod = find_static_source_module(self.repo, str(rec.get("id", "")))
            self.source_info_var.set(f"Editing published source: {mod or 'static'} · unrelated fields preserved")

    def _build_current(self) -> dict:
        s = self.subject_map.get(self.subject_var.get()) or {}
        c = self.chapter_map.get(self.chapter_var.get()) or {}
        record = build_school_mcq_record(
            mcq_id=self.id_var.get(),
            grade=self.grade_var.get(), stream=self.stream_var.get(),
            subject_id=s.get("id", ""), chapter_id=c.get("id", ""),
            question_text=self.q_text.get("1.0", "end"),
            options={k: v.get() for k, v in self.opt_vars.items()},
            correct_key=self.correct_var.get(), explanation=self.exp_text.get("1.0", "end"),
            marks=int(self.marks_var.get() or 1), difficulty=self.diff_var.get(),
            topic_title=self.topic_var.get(), curriculum_ref=self.cref_var.get(),
            status=self.status_var.get(), existing_record=self.loaded_record,
        )
        record["subtopicTitle"] = self.subtopic_var.get().strip()
        num_val = parse_optional_positive_question_number(self.num_var.get())
        if num_val is not None:
            record["sourceQuestionNumber"] = num_val
        return record

    def _private_draft_list_item(self, draft: dict, revision: int | None = None) -> dict:
        record = draft.get("record") if isinstance(draft.get("record"), dict) else {}
        return {
            "id": str(record.get("id") or draft.get("id", "")),
            "title": str(draft.get("title") or record.get("questionText") or "Untitled MCQ"),
            "questionText": str(record.get("questionText") or ""),
            "contentType": "mcq",
            "status": str(record.get("status") or draft.get("status") or "draft"),
            "_rawRecord": record,
            "_cloudDraft": True,
            "_cloudDraftId": str(draft.get("id") or ""),
            "_cloudRevision": revision,
        }

    def _append_mcq_list_item(self, item: dict):
        existing_index = next(
            (i for i, current in enumerate(self.mcqs)
             if current.get("id") == item.get("id") and current.get("_cloudDraft") == item.get("_cloudDraft")),
            None,
        )
        if existing_index is None:
            self.mcqs.append(item)
        else:
            self.mcqs[existing_index] = item
        self._render_mcq_listbox()

    def _load_private_drafts(self):
        try:
            subject = self.subject_map.get(self.subject_var.get()) or {}
            chapter = self.chapter_map.get(self.chapter_var.get()) or {}
            if not subject.get("id") or not chapter.get("id"):
                raise ValueError("Choose the Grade, Subject and Chapter before loading MCQ drafts.")
            store = self.get_cloud_store()
            index = store.list_drafts(include_archived=False)
            candidates = [row for row in index if row.get("contentType") == "school-mcq-draft"]
            loaded = 0
            for entry in candidates[:250]:
                try:
                    payload, _sha = store.get_draft(str(entry.get("id") or ""))
                except Exception:
                    continue
                ctx = payload.get("context") if isinstance(payload.get("context"), dict) else {}
                selected_topic = self.topic_var.get().strip()
                saved_topic = str(ctx.get("topicTitle") or "").strip()
                selected_subtopic = self.subtopic_var.get().strip()
                saved_subtopic = str(ctx.get("subtopicTitle") or "").strip()
                if (
                    str(ctx.get("grade") or "") != self.grade_var.get()
                    or ctx.get("subjectId") != subject.get("id")
                    or ctx.get("chapterId") != chapter.get("id")
                    or (
                        str(ctx.get("stream") or "").strip()
                        and str(self.stream_var.get() or "").strip()
                        and str(ctx.get("stream") or "").strip() != str(self.stream_var.get() or "").strip()
                    )
                    or (selected_topic and saved_topic and selected_topic != saved_topic)
                    or (selected_subtopic and saved_subtopic and selected_subtopic != saved_subtopic)
                ):
                    continue
                self._append_mcq_list_item(self._private_draft_list_item(payload, payload.get("revision")))
                loaded += 1
            private_rows = [row for row in self.mcqs if row.get("_cloudDraft")]
            published_rows = [row for row in self.mcqs if not row.get("_cloudDraft")]

            def _private_order(row):
                record = row.get("_rawRecord") if isinstance(row.get("_rawRecord"), dict) else {}
                for key in ("sortOrder", "sourceQuestionNumber", "questionNumber"):
                    try:
                        value = int(record.get(key))
                        if value > 0:
                            return (0 if key == "sortOrder" else 1, value, str(row.get("id") or ""))
                    except (TypeError, ValueError):
                        pass
                return (2, 0, str(row.get("id") or ""))

            private_rows.sort(key=_private_order)
            self.mcqs = published_rows + private_rows
            self._render_mcq_listbox()
            if self.is_new_mcq and not self._has_unsaved_mcq_edits():
                self.num_var.set(str(self._next_question_number(self.mcqs)))
            self.source_info_var.set(
                f"Loaded {loaded} private MCQ draft(s) for {chapter.get('title')}. "
                "Private drafts are not yet visible to students."
            )
            if loaded == 0:
                messagebox.showinfo(
                    "No saved MCQ drafts",
                    f"No private MCQ drafts were found for Grade {self.grade_var.get()} / "
                    f"{subject.get('name')} / {chapter.get('title')}.",
                    parent=self,
                )
        except Exception as exc:
            messagebox.showerror("Could not load private MCQ drafts", str(exc), parent=self)

    def _save_private_cloud_draft(self):
        """Save a private draft regardless of the current publication-status selector."""
        self.status_var.set("draft")
        self._save_cloud_draft()

    def _publish_public_mcq(self):
        """The public action sets publication status; users do not have to discover a hidden status rule."""
        self.status_var.set("published")
        self._prepare_static_pr()

    def _save_current_private_record(self) -> tuple[dict, dict]:
        """Save the open MCQ to the private branch and return its record and revision response."""
        rec = self._build_current()
        if not rec.get("sortOrder"):
            existing_orders = [
                int((row.get("_rawRecord") or {}).get("sortOrder") or 0)
                for row in self.mcqs if row.get("_cloudDraft")
            ]
            rec["sortOrder"] = max(existing_orders, default=0) + 1
        store = self.get_cloud_store()
        payload = {
            "id": f"mcq-draft-{rec['id']}",
            "contentType": "school-mcq-draft",
            "title": rec["questionText"][:120],
            "record": rec,
            "context": {
                "programme": "school",
                "grade": rec["grade"],
                "stream": rec.get("stream", ""),
                "subjectId": rec["subjectId"],
                "chapterId": rec["chapterId"],
                "topicTitle": rec.get("topicTitle", ""),
                "subtopicTitle": rec.get("subtopicTitle", ""),
            },
        }
        res = store.create_or_save_draft(payload)
        self._append_mcq_list_item(self._private_draft_list_item(res["draft"], res["revision"]))
        return rec, res

    def _save_cloud_draft(self):
        try:
            rec, res = self._save_current_private_record()
            self.source_info_var.set(
                f"Saved private MCQ draft · revision {res['revision']} · {rec['chapterId']}. "
                "Not visible to students."
            )
            messagebox.showinfo(
                "Saved private MCQ draft",
                f"Saved revision {res['revision']} to the private python-studio-drafts branch.\n"
                f"Lesson: Grade {rec['grade']} / {rec['subjectId']} / {rec['chapterId']}\n\n"
                "Use Load private drafts to reopen it later. Nothing was published.",
                parent=self,
            )
        except Exception as exc:
            messagebox.showerror("Cloud draft save failed", str(exc), parent=self)

    def _prepare_static_pr(self):
        try:
            rec = self._build_current()
            subject = self.subject_map.get(self.subject_var.get()) or {}
            chapter = self.chapter_map.get(self.chapter_var.get()) or {}
            if rec.get("status") != "published":
                raise ValueError("Set Status to Published before creating a public MCQ PR.")
            if not rec.get("id") or not rec.get("grade") or not rec.get("subjectId") or not rec.get("chapterId"):
                raise ValueError("Select the exact Grade, Subject and Chapter and provide a stable MCQ ID.")
            if not subject.get("id") or not chapter.get("id"):
                raise ValueError("The selected subject and chapter must resolve to valid curriculum records.")
            if not str(rec.get("mcqExplanation") or "").strip():
                raise ValueError("Add a clear explanation. Students will see it after submitting an answer.")
            if rec.get("correctOptionKey") not in ("A", "B", "C", "D"):
                raise ValueError("A valid correct answer is required.")
            options = rec.get("options") or []
            if len(options) != 4 or any(not str(option.get("text") or "").strip() for option in options):
                raise ValueError("All four A-D options must contain text.")
            if rec.get("needsReview") or rec.get("reviewReasons"):
                raise ValueError("This MCQ is flagged for review. Resolve its review warnings before publication.")

            result = publish_static_record_pr(
                self.repo,
                "shared/data/publishedMcqs.json",
                rec,
                mode="create" if self.is_new_mcq else "upsert",
                commit_message=(
                    f"content-studio: publish MCQ {rec['id']} · "
                    f"Grade {rec['grade']} / {rec['subjectId']} / {rec['chapterId']}"
                ),
            )
            if result.get("prUrl"):
                messagebox.showinfo(
                    "Public MCQ PR created",
                    "The MCQ and server-side answer key are in the PR.\n\n"
                    f"PR: {result['prUrl']}\n\n"
                    "It is not live yet. The PR must pass required checks, be reviewed and merged, and the website deployment must succeed.",
                    parent=self,
                )
                webbrowser.open(result["prUrl"])
            else:
                messagebox.showwarning(
                    "MCQ branch created; PR needs attention",
                    f"Branch: {result.get('branch', '')}\n"
                    f"Files: {', '.join(result.get('modifiedPaths') or [])}\n"
                    f"{result.get('prNotice') or 'GitHub CLI did not return a PR URL.'}",
                    parent=self,
                )
        except Exception as exc:
            messagebox.showerror("Public MCQ PR failed", str(exc), parent=self)

    def _publish_lesson_mcq_batch(self):
        """Publish all private MCQs belonging to the currently selected exact lesson in one PR."""
        try:
            # Save the active editor first only when it contains a question. This
            # guarantees unsaved edits are included without trying to save an empty form.
            if self.q_text.get("1.0", "end-1c").strip():
                if not self.is_new_mcq:
                    raise ValueError("The batch action is for new private MCQs. Use 'Publish this MCQ' to update an already-published question.")
                self._save_current_private_record()

            subject = self.subject_map.get(self.subject_var.get()) or {}
            chapter = self.chapter_map.get(self.chapter_var.get()) or {}
            if not subject.get("id") or not chapter.get("id"):
                raise ValueError("Choose the exact Grade, Subject and Chapter before publishing.")
            store = self.get_cloud_store()
            index = store.list_drafts(include_archived=False)
            records_by_id: dict[str, dict] = {}
            expected = {
                "grade": self.grade_var.get(),
                "stream": self.stream_var.get(),
                "subjectId": subject["id"],
                "chapterId": chapter["id"],
            }
            for entry in index:
                if entry.get("contentType") != "school-mcq-draft":
                    continue
                try:
                    payload, _sha = store.get_draft(str(entry.get("id") or ""))
                except Exception:
                    continue
                context = payload.get("context") if isinstance(payload.get("context"), dict) else {}
                record = payload.get("record") if isinstance(payload.get("record"), dict) else {}
                if (
                    str(context.get("grade") or "") != expected["grade"]
                    or str(context.get("subjectId") or "") != expected["subjectId"]
                    or str(context.get("chapterId") or "") != expected["chapterId"]
                    or str(context.get("stream") or "") != expected["stream"]
                ):
                    continue
                # Preserve per-question topic/subtopic fields, but normalise the
                # publication state only after retrieving the private draft.
                record = dict(record)
                record["status"] = "published"
                records_by_id[str(record.get("id") or "")] = record

            records = [record for record in records_by_id.values() if record.get("id")]
            if not records:
                raise ValueError("No private MCQ drafts were found for this exact lesson. Save or import MCQs first.")
            records = validate_school_mcq_batch(records)
            scope = (
                f"Grade {expected['grade']} / {expected['stream']} / "
                f"{subject.get('name')} / {chapter.get('title')}"
            )
            preview = "\n".join(
                f"{index}. {str(record.get('questionText') or '').strip()[:120]}"
                for index, record in enumerate(records, 1)
            )
            if not messagebox.askyesno(
                "Publish all MCQs for this lesson",
                f"This will publish {len(records)} MCQ(s) in one reviewable PR.\n\n"
                f"Lesson: {scope}\n\nQuestions:\n{preview}\n\n"
                "Every question must have four options, a correct answer and explanation. "
                "Students see the batch only after PR review, merge and deployment.",
                parent=self,
            ):
                return

            result = publish_static_mcq_batch_pr(self.repo, records)
            if result.get("prUrl"):
                messagebox.showinfo(
                    "Lesson MCQ batch PR created",
                    f"Created one PR for {result.get('count', len(records))} new MCQ(s); {result.get('skippedCount', 0)} already-published unchanged question(s) skipped.\n\n"
                    f"{result['prUrl']}\n\nThe questions remain unpublished until the PR is reviewed, merged and deployed.",
                    parent=self,
                )
                self.source_info_var.set(
                    f"One PR created for {len(records)} MCQs · Grade {expected['grade']} / "
                    f"{subject.get('name')} / {chapter.get('title')}."
                )
                webbrowser.open(result["prUrl"])
            else:
                messagebox.showwarning(
                    "MCQ batch branch created; PR needs attention",
                    f"Branch: {result.get('branch', '')}\n"
                    f"{result.get('prNotice') or 'GitHub CLI did not return a PR URL.'}",
                    parent=self,
                )
        except Exception as exc:
            messagebox.showerror("Lesson MCQ batch publishing failed", str(exc), parent=self)

    def _export_json(self):
        try:
            rec = self._build_current()
            path = filedialog.asksaveasfilename(title="Export School MCQ (SolvedQuestion JSON)", defaultextension=".json", initialfile=f"{rec['id']}.json", parent=self)
            if not path: return
            with open(path, "w", encoding="utf-8") as f:
                json.dump([rec], f, ensure_ascii=False, indent=2)
            messagebox.showinfo("Exported", f"Saved SolvedQuestion MCQ JSON to:\n{path}", parent=self)
        except Exception as exc:
            messagebox.showerror("Export failed", str(exc), parent=self)


class CsitMcqManagerWindow(tk.Toplevel):
    """Dedicated TU B.Sc. CSIT MCQ authoring queue bound to one verified Course/Unit."""

    def __init__(
        self,
        master: tk.Misc,
        *,
        course: dict,
        unit: dict,
        context: dict,
        get_cloud_store: Callable[[], object],
        on_publish: Callable[[list[dict], dict], dict | None],
        preview_callback: Callable[[dict], None] | None = None,
    ):
        super().__init__(master)
        self.course = dict(course)
        self.unit = dict(unit)
        self.context = dict(context)
        self.get_cloud_store = get_cloud_store
        self.on_publish = on_publish
        self.preview_callback = preview_callback
        self.items: list[dict] = []
        self.cloud_draft_id = ""

        course_code = str(course.get("courseCode") or course.get("id") or "CSIT")
        unit_number = int(unit.get("unitNumber") or 0)
        self.title(f"CSIT MCQ Bank — {course_code} · Unit {unit_number}")
        self.geometry("1060x760")
        self.transient(master)

        root = ttk.Frame(self, padding=12)
        root.pack(fill="both", expand=True)
        ttk.Label(
            root,
            text=f"{course_code} — {course.get('title', '')}  |  Unit {unit_number}: {unit.get('title', '')}",
            font=("Segoe UI", 14, "bold"),
        ).pack(anchor="w")
        ttk.Label(
            root,
            text="Every question in this window belongs to this exact verified CSIT Course and Unit. "
                 "Private drafts are not public. Use Publish for Students to create a reviewable PR.",
            foreground="#475569",
            wraplength=980,
            justify="left",
        ).pack(anchor="w", pady=(3, 10))

        body = ttk.Panedwindow(root, orient="horizontal")
        body.pack(fill="both", expand=True)
        left = ttk.Frame(body, padding=5)
        right = ttk.Frame(body, padding=5)
        body.add(left, weight=1)
        body.add(right, weight=2)

        ttk.Label(left, text="Questions in this unit", font=("Segoe UI", 10, "bold")).pack(anchor="w")
        self.listbox = tk.Listbox(left, font=("Segoe UI", 9), height=24)
        self.listbox.pack(fill="both", expand=True, pady=(5, 8))
        self.listbox.bind("<<ListboxSelect>>", self._load_selected)
        left_buttons = ttk.Frame(left)
        left_buttons.pack(fill="x")
        ttk.Button(left_buttons, text="New MCQ", command=self._new_item).pack(side="left")
        ttk.Button(left_buttons, text="↑ Up", width=5, command=lambda: self._move_item(-1)).pack(side="left", padx=2)
        ttk.Button(left_buttons, text="↓ Down", width=6, command=lambda: self._move_item(1)).pack(side="left", padx=2)
        ttk.Button(left_buttons, text="Remove selected", command=self._remove_selected).pack(side="right")

        self.question_text = tk.Text(right, height=5, wrap="word", font=("Segoe UI", 10))
        ttk.Label(right, text="Question statement (Markdown + LaTeX)").pack(anchor="w")
        self.question_text.pack(fill="x", pady=(3, 8))

        self.option_vars = {key: tk.StringVar() for key in "ABCD"}
        for key in "ABCD":
            row = ttk.Frame(right)
            row.pack(fill="x", pady=2)
            ttk.Label(row, text=f"Option {key}", width=10).pack(side="left")
            ttk.Entry(row, textvariable=self.option_vars[key]).pack(side="left", fill="x", expand=True)

        meta = ttk.Frame(right)
        meta.pack(fill="x", pady=(8, 5))
        self.num_var = tk.StringVar(value="")
        self.correct_var = tk.StringVar(value="A")
        self.marks_var = tk.StringVar(value="1")
        self.difficulty_var = tk.StringVar(value="medium")
        ttk.Label(meta, text="Q#").pack(side="left")
        ttk.Entry(meta, textvariable=self.num_var, width=4).pack(side="left", padx=(4, 10))
        ttk.Label(meta, text="Correct option").pack(side="left")
        ttk.Combobox(meta, textvariable=self.correct_var, values=list("ABCD"), state="readonly", width=5).pack(side="left", padx=(4, 12))
        ttk.Label(meta, text="Marks").pack(side="left")
        ttk.Entry(meta, textvariable=self.marks_var, width=5).pack(side="left", padx=(4, 12))
        ttk.Label(meta, text="Difficulty").pack(side="left")
        ttk.Combobox(meta, textvariable=self.difficulty_var, values=["easy", "medium", "hard"], state="readonly", width=9).pack(side="left", padx=4)

        topic = ttk.Frame(right)
        topic.pack(fill="x", pady=(0, 6))
        self.topic_var = tk.StringVar()
        self.subtopic_var = tk.StringVar()
        ttk.Label(topic, text="Topic").pack(side="left")
        ttk.Entry(topic, textvariable=self.topic_var, width=28).pack(side="left", padx=4)
        ttk.Label(topic, text="Subtopic").pack(side="left", padx=(8, 2))
        ttk.Entry(topic, textvariable=self.subtopic_var).pack(side="left", fill="x", expand=True, padx=4)

        ttk.Label(right, text="Answer explanation (shown after the student submits)").pack(anchor="w")
        self.explanation_text = tk.Text(right, height=5, wrap="word", font=("Segoe UI", 9))
        self.explanation_text.pack(fill="both", expand=True, pady=(3, 8))

        edit_buttons = ttk.Frame(right)
        edit_buttons.pack(fill="x")
        ttk.Button(edit_buttons, text="Add to unit / Update selected", style="Publish.TButton", command=self._add_or_update).pack(side="left")
        ttk.Button(edit_buttons, text="Clear fields", command=self._clear_fields).pack(side="left", padx=5)

        actions = ttk.Frame(root)
        actions.pack(fill="x", pady=(10, 0))
        ttk.Button(actions, text="Load Private Draft", command=self._load_private_draft).pack(side="left")
        ttk.Button(actions, text="Save Private Draft", command=self._save_private_draft).pack(side="left", padx=6)
        ttk.Button(actions, text="Preview as Student", command=self._preview_student).pack(side="left", padx=4)
        ttk.Button(actions, text="Preview in Website Renderer", command=self._preview_website).pack(side="left", padx=4)
        ttk.Button(actions, text="Export JSON…", command=self._export_json).pack(side="left", padx=4)
        ttk.Button(actions, text="Publish for Students (Create PR)", style="Publish.TButton", command=self._publish_batch).pack(side="right")
        self.status_var = tk.StringVar(value="No MCQs added yet. Add each question to the unit queue before publishing.")
        ttk.Label(root, textvariable=self.status_var, foreground="#475569", wraplength=980, justify="left").pack(anchor="w", pady=(7, 0))

    def _selected_index(self) -> int | None:
        selection = self.listbox.curselection()
        return int(selection[0]) if selection else None

    def _read_current(self) -> dict:
        question = self.question_text.get("1.0", "end-1c").strip()
        if not question:
            raise ValueError("Enter the MCQ question statement.")
        options = [self.option_vars[key].get().strip() for key in "ABCD"]
        if any(not option for option in options):
            raise ValueError("Fill all four options A, B, C and D.")
        explanation = self.explanation_text.get("1.0", "end-1c").strip()
        if not explanation:
            raise ValueError("Add an answer explanation. Students see it after submitting.")
        key = self.correct_var.get().strip().upper()
        if key not in "ABCD":
            raise ValueError("Choose a correct option from A to D.")
        try:
            marks = int(self.marks_var.get())
        except (TypeError, ValueError) as exc:
            raise ValueError("Marks must be a positive whole number.") from exc
        if marks <= 0:
            raise ValueError("Marks must be a positive whole number.")
        difficulty = self.difficulty_var.get().strip().lower()
        if difficulty not in {"easy", "medium", "hard"}:
            raise ValueError("Choose easy, medium or hard difficulty.")
        selected = self._selected_index()
        existing_id = self.items[selected].get("id") if selected is not None and selected < len(self.items) else None
        course_code = str(self.course.get("courseCode") or self.course.get("id") or "csit").lower()
        unit_number = int(self.unit.get("unitNumber") or 1)
        record = {
            "id": existing_id or f"{course_code}-u{unit_number}-mcq-{uuid.uuid4().hex[:12]}",
            "type": "mcq",
            "question": question,
            "options": options,
            "correctIndex": "ABCD".index(key),
            "answer": explanation,
            "marks": marks,
            "difficulty": difficulty,
            "topicTitle": self.topic_var.get().strip(),
            "subtopicTitle": self.subtopic_var.get().strip(),
        }
        raw_num = self.num_var.get().strip()
        if raw_num:
            try:
                num_val = int(raw_num)
                if num_val <= 0:
                    raise ValueError()
                record["questionNumber"] = num_val
            except ValueError as exc:
                raise ValueError("Question number (Q#) must be a positive whole number.") from exc
        return record

    def _refresh_list(self, select_index: int | None = None) -> None:
        self.listbox.delete(0, "end")
        for index, item in enumerate(self.items, 1):
            question = " ".join(str(item.get("question") or "").split())
            self.listbox.insert("end", f"{index}. {question[:78]}")
        if select_index is not None and 0 <= select_index < len(self.items):
            self.listbox.selection_set(select_index)
            self.listbox.see(select_index)

    def _store_current_in_queue(self, *, required: bool) -> bool:
        """Sync unsaved editor fields into the queue before save or public publishing."""
        has_question = bool(self.question_text.get("1.0", "end-1c").strip())
        if not has_question:
            if required:
                raise ValueError("Enter an MCQ question before continuing.")
            return False
        record = self._read_current()
        selected = self._selected_index()
        if selected is None:
            self.items.append(record)
            self._refresh_list()
            self._clear_fields()
        else:
            self.items[selected] = record
            self._refresh_list(selected)
        self.status_var.set(f"{len(self.items)} MCQ(s) queued for {self.course.get('courseCode')} Unit {self.unit.get('unitNumber')}.")
        return True

    def _add_or_update(self) -> None:
        try:
            self._store_current_in_queue(required=True)
        except Exception as exc:
            messagebox.showerror("MCQ not added", str(exc), parent=self)

    def _load_selected(self, _event=None) -> None:
        selected = self._selected_index()
        if selected is None or selected >= len(self.items):
            return
        item = self.items[selected]
        self.question_text.delete("1.0", "end")
        self.question_text.insert("1.0", str(item.get("question") or ""))
        options = item.get("options") if isinstance(item.get("options"), list) else []
        for index, key in enumerate("ABCD"):
            value = options[index] if index < len(options) else ""
            if isinstance(value, dict):
                value = value.get("text") or value.get("label") or ""
            self.option_vars[key].set(str(value))
        self.correct_var.set("ABCD"[int(item.get("correctIndex", 0))] if int(item.get("correctIndex", 0)) in range(4) else "A")
        self.explanation_text.delete("1.0", "end")
        self.explanation_text.insert("1.0", str(item.get("answer") or item.get("explanation") or ""))
        q_num = item.get("questionNumber")
        self.num_var.set(str(q_num) if q_num is not None else "")
        self.marks_var.set(str(item.get("marks", 1)))
        self.difficulty_var.set(str(item.get("difficulty", "medium")))
        self.topic_var.set(str(item.get("topicTitle") or ""))
        self.subtopic_var.set(str(item.get("subtopicTitle") or ""))

    def _clear_fields(self) -> None:
        self.listbox.selection_clear(0, "end")
        self.num_var.set(str(len(self.items) + 1))
        self.question_text.delete("1.0", "end")
        for value in self.option_vars.values():
            value.set("")
        self.correct_var.set("A")
        self.explanation_text.delete("1.0", "end")
        self.marks_var.set("1")
        self.difficulty_var.set("medium")
        self.status_var.set(f"{len(self.items)} MCQ(s) remain in this unit queue.")

    def _new_item(self) -> None:
        self._clear_fields()

    def _move_item(self, delta: int) -> None:
        selected = self._selected_index()
        if selected is None:
            messagebox.showinfo("Select an MCQ", "Choose an MCQ in the unit queue to reorder it.", parent=self)
            return
        target = selected + delta
        if target < 0 or target >= len(self.items):
            return
        self.items[selected], self.items[target] = self.items[target], self.items[selected]
        self._refresh_list(select_index=target)

    def _remove_selected(self) -> None:
        selected = self._selected_index()
        if selected is None:
            messagebox.showinfo("Select a question", "Choose an MCQ in the unit queue first.", parent=self)
            return
        q_preview = " ".join(str(self.items[selected].get("question") or "").split())[:120]
        if not messagebox.askyesno(
            "Confirm Remove MCQ",
            f"Remove this MCQ from the unit queue?\n\n{q_preview}",
            parent=self,
        ):
            return
        del self.items[selected]
        self._refresh_list()
        self._clear_fields()
        self.status_var.set(f"{len(self.items)} MCQ(s) remain in this unit queue.")

    def _preview_student(self) -> None:
        q = self.question_text.get("1.0", "end-1c").strip()
        if not q:
            messagebox.showinfo("Empty MCQ", "Enter a question statement to preview.", parent=self)
            return
        win = tk.Toplevel(self)
        win.title("CSIT Student MCQ Preview")
        win.geometry("620x460")
        win.transient(self)
        frm = ttk.Frame(win, padding=16)
        frm.pack(fill="both", expand=True)
        ttk.Label(frm, text=f"Question ({self.marks_var.get()} mark · {self.difficulty_var.get()})", foreground="#6E6E73", font=("Segoe UI", 9, "bold")).pack(anchor="w")
        ttk.Label(frm, text=q, wraplength=560, font=("Segoe UI", 11, "bold")).pack(anchor="w", pady=(6, 12))
        choice_var = tk.StringVar(value="")
        for k in ("A", "B", "C", "D"):
            txt = self.option_vars[k].get().strip() or "(empty option)"
            ttk.Radiobutton(frm, text=f"{k}. {txt}", variable=choice_var, value=k).pack(anchor="w", pady=3)
        feedback_var = tk.StringVar(value="Select an option and click Check Answer.")
        ttk.Label(frm, textvariable=feedback_var, wraplength=560, foreground="#176B3A", font=("Segoe UI", 9, "bold")).pack(anchor="w", pady=(12, 8))
        def check():
            sel = choice_var.get()
            if not sel:
                feedback_var.set("Please choose an option first.")
                return
            corr = self.correct_var.get().strip().upper()
            exp = self.explanation_text.get("1.0", "end-1c").strip()
            if sel == corr:
                feedback_var.set(f"Correct! Option {corr}.\n{exp}".strip())
            else:
                feedback_var.set(f"Incorrect. Correct option is {corr}.\n{exp}".strip())
        ttk.Button(frm, text="Check Answer", style="Publish.TButton", command=check).pack(anchor="w")

    def _preview_website(self) -> None:
        try:
            if not self.preview_callback:
                raise RuntimeError("Website preview is unavailable. Launch the canonical Python Studio.")
            self._store_current_in_queue(required=not self.items)
            if not self.items:
                raise ValueError("Add at least one MCQ before opening the website preview.")
            draft = {
                "schemaVersion": 2,
                "contentType": "bachelor-resource",
                "contentLabel": "Bachelor course resource",
                "title": f"{self.course.get('courseCode')} Unit {self.unit.get('unitNumber')} MCQ Preview",
                "summary": f"Practice MCQs for {self.course.get('courseCode')} · Unit {self.unit.get('unitNumber')}: {self.unit.get('title')}",
                "question": "",
                "body": "",
                "context": dict(self.context),
                "fields": {
                    "resourceType": "mcqs",
                    "questions": list(self.items),
                    "attachments": [],
                    "author": "NEB Notes Nepal",
                },
                "status": "draft",
            }
            self.preview_callback(draft)
        except Exception as exc:
            messagebox.showerror("Website MCQ preview failed", str(exc), parent=self)

    def _export_json(self) -> None:
        try:
            self._store_current_in_queue(required=not self.items)
            if not self.items:
                raise ValueError("Add at least one MCQ before exporting.")
            course_code = str(self.course.get("courseCode") or "csit").lower()
            unit_num = self.unit.get("unitNumber") or 1
            path = filedialog.asksaveasfilename(
                title="Export CSIT MCQs (JSON)",
                defaultextension=".json",
                initialfile=f"{course_code}-unit-{unit_num}-mcqs.json",
                parent=self,
            )
            if not path:
                return
            with open(path, "w", encoding="utf-8") as f:
                json.dump(self.items, f, ensure_ascii=False, indent=2)
            messagebox.showinfo("Exported", f"Saved {len(self.items)} CSIT MCQ(s) to:\n{path}", parent=self)
        except Exception as exc:
            messagebox.showerror("Export failed", str(exc), parent=self)

    def _save_private_draft(self) -> None:
        try:
            self._store_current_in_queue(required=not self.items)
            if not self.items:
                raise ValueError("Add at least one MCQ before saving a private draft.")
            store = self.get_cloud_store()
            if not self.cloud_draft_id:
                self.cloud_draft_id = f"csit-mcq-draft-{self.course.get('id')}-{self.unit.get('id')}-{uuid.uuid4().hex[:8]}"
            payload = {
                "id": self.cloud_draft_id,
                "contentType": "csit-mcq-draft",
                "title": f"{self.course.get('courseCode')} Unit {self.unit.get('unitNumber')} MCQs",
                "record": {"questions": self.items},
                "context": {
                    "programme": "csit",
                    "courseId": self.course.get("id"),
                    "unitId": self.unit.get("id"),
                    "semesterNumber": self.course.get("semesterNumber"),
                },
            }
            result = store.create_or_save_draft(payload)
            self.cloud_draft_id = str((result.get("draft") or {}).get("id") or self.cloud_draft_id)
            self.status_var.set(f"Private cloud draft saved · revision {result.get('revision', '?')} · not visible to students.")
            messagebox.showinfo("Private draft saved", "These CSIT MCQs are saved privately in the Python Studio cloud-draft branch. They are not public until you use Publish for Students and the resulting PR is merged and deployed.", parent=self)
        except Exception as exc:
            messagebox.showerror("Private draft not saved", str(exc), parent=self)

    def _load_private_draft(self) -> None:
        try:
            store = self.get_cloud_store()
            index = store.list_drafts(include_archived=False)
            matches = []
            for entry in index:
                if entry.get("contentType") != "csit-mcq-draft":
                    continue
                try:
                    payload, _sha = store.get_draft(str(entry.get("id") or ""))
                except Exception:
                    continue
                context = payload.get("context") if isinstance(payload.get("context"), dict) else {}
                if context.get("courseId") == self.course.get("id") and context.get("unitId") == self.unit.get("id"):
                    matches.append(payload)
            if not matches:
                messagebox.showinfo("No private drafts", "No private MCQ draft exists for this exact CSIT unit yet.", parent=self)
                return
            selected = max(matches, key=lambda row: str(row.get("updatedAt") or row.get("createdAt") or ""))
            record = selected.get("record") if isinstance(selected.get("record"), dict) else {}
            questions = record.get("questions") if isinstance(record.get("questions"), list) else []
            if not questions:
                messagebox.showinfo("Empty private draft", "The matching private draft has no MCQs.", parent=self)
                return
            self.items = [dict(question) for question in questions if isinstance(question, dict)]
            self.cloud_draft_id = str(selected.get("id") or "")
            self._refresh_list()
            self._clear_fields()
            self.status_var.set(f"Loaded {len(self.items)} private MCQ(s) for this exact CSIT unit.")
        except Exception as exc:
            messagebox.showerror("Could not load private drafts", str(exc), parent=self)

    def _publish_batch(self) -> None:
        try:
            self._store_current_in_queue(required=not self.items)
            if not self.items:
                raise ValueError("Add at least one MCQ to the unit queue before publishing.")
            result = self.on_publish(self.items, self.context)
            if not result:
                return
            url = str(result.get("pr_url") or "")
            if url.startswith("https://github.com/"):
                messagebox.showinfo(
                    "CSIT MCQ PR created",
                    f"Created a reviewable PR for {len(self.items)} MCQ(s).\n\n{url}\n\n"
                    "Students will see these questions only after the PR is reviewed, merged and deployed.",
                    parent=self,
                )
                webbrowser.open(url)
                self.status_var.set(f"PR #{result.get('pr_number')} created · {len(self.items)} CSIT MCQ(s).")
        except Exception as exc:
            messagebox.showerror("CSIT MCQ publishing failed", str(exc), parent=self)


class CsitManagerWindow(tk.Toplevel):
    """TU B.Sc. CSIT Manager preserving `questions`, `attachments`, `blocks`, `id`, and `version`."""

    RESOURCE_TYPES = [
        "notes", "textbook_questions", "solved_questions", "practical_lab",
        "assignments", "mcqs", "important_questions", "past_questions", "resources",
    ]

    def __init__(self, master: tk.Misc, repo: Path, admin_client: D1AdminClient, courses: list[dict]):
        super().__init__(master)
        self.title("Existing TU B.Sc. CSIT Resources — management only")
        self.repo = repo
        self.geometry("1040x680")
        self.transient(master)
        self.admin_client = admin_client
        self.courses = courses
        self.resources: list[dict] = []
        self.adapter: SourceRecordAdapter | None = None

        frame = ttk.Frame(self, padding=10); frame.pack(fill="both", expand=True)
        top = ttk.Frame(frame); top.pack(fill="x", pady=(0, 8))
        ttk.Label(top, text="TU B.Sc. CSIT Resources", font=("Segoe UI", 14, "bold")).pack(side="left")
        ttk.Button(top, text="Refresh from /api/admin/bachelor-resources", style="Publish.TButton", command=self.refresh).pack(side="right")

        split = ttk.Panedwindow(frame, orient="horizontal"); split.pack(fill="both", expand=True)
        left = ttk.Frame(split); right = ttk.Frame(split, padding=(10, 0, 0, 0))
        split.add(left, weight=2); split.add(right, weight=3)

        self.tree = ttk.Treeview(left, columns=("type", "source", "status", "ver"), show="tree headings")
        self.tree.heading("#0", text="Course / Title"); self.tree.heading("type", text="Type"); self.tree.heading("source", text="Source"); self.tree.heading("status", text="Status"); self.tree.heading("ver", text="Ver")
        self.tree.pack(fill="both", expand=True)
        self.tree.bind("<<TreeviewSelect>>", self._on_select)

        self.title_var = tk.StringVar(); self.summary_var = tk.StringVar(); self.course_var = tk.StringVar()
        self.rtype_var = tk.StringVar(value="notes"); self.status_var = tk.StringVar(value="draft")
        self.source_var = tk.StringVar(value="Select a CSIT resource")

        ttk.Label(right, textvariable=self.source_var, foreground="#176B3A", font=("Segoe UI", 9, "bold")).pack(anchor="w")
        r1 = ttk.Frame(right); r1.pack(fill="x", pady=4)
        ttk.Label(r1, text="Registry Course ID:").pack(side="left"); ttk.Entry(r1, textvariable=self.course_var, width=22, state="readonly").pack(side="left", padx=4)
        ttk.Label(r1, text="Type:").pack(side="left"); ttk.Combobox(r1, textvariable=self.rtype_var, values=self.RESOURCE_TYPES, state="readonly", width=18).pack(side="left", padx=4)
        ttk.Label(r1, text="Status:").pack(side="left"); ttk.Combobox(r1, textvariable=self.status_var, values=["draft", "needs_review", "verified", "published", "unpublished", "archived"], state="readonly", width=12).pack(side="left", padx=4)

        ttk.Label(right, text="This window edits resources that already exist in D1 or the repository. It does not create a new course. The Course ID is read-only and comes from the TU B.Sc. CSIT registry; to author a new resource, use the main Studio composer and select Semester → Course → Unit.", foreground="#475569", wraplength=700, justify="left").pack(anchor="w", pady=(0,6))
        ttk.Label(right, text="Title:").pack(anchor="w"); ttk.Entry(right, textvariable=self.title_var).pack(fill="x", pady=(2, 4))
        ttk.Label(right, text="Summary:").pack(anchor="w"); ttk.Entry(right, textvariable=self.summary_var).pack(fill="x", pady=(2, 4))
        ttk.Label(right, text="Content (Markdown + LaTeX; questions/attachments/blocks preserved automatically):").pack(anchor="w")
        self.body_text = tk.Text(right, wrap="word", font=("Consolas", 10))
        self.body_text.pack(fill="both", expand=True, pady=(2, 6))

        btns = ttk.Frame(right); btns.pack(fill="x")
        ttk.Button(btns, text="Save D1 Resource", style="Publish.TButton", command=self.save_d1).pack(side="left")
        ttk.Button(btns, text="Prepare Static GitHub PR", command=self.prepare_static_pr).pack(side="left", padx=6)

        if self.admin_client.connected:
            self.refresh()

    def refresh(self):
        if not self.admin_client.connected and not prompt_admin_token(self, self.admin_client):
            return
        try:
            self.resources = self.admin_client.list_bachelor_resources()
            self.tree.delete(*self.tree.get_children())
            for idx, r in enumerate(self.resources):
                self.tree.insert("", "end", iid=str(idx), text=f"{r.get('courseId')} · {r.get('title', '')[:45]}", values=(r.get("resourceType", ""), r.get("source", ""), r.get("status", ""), r.get("version", 1)))
        except Exception as exc:
            messagebox.showerror("CSIT fetch failed", str(exc), parent=self)

    def _on_select(self, _e=None):
        sel = self.tree.selection()
        if not sel: return
        r = self.resources[int(sel[0])]
        self.adapter = SourceRecordAdapter.from_fetched({"id": r.get("id"), "contentType": f"csit:{r.get('resourceType')}", "source": r.get("source", "static")}, r)
        orig = self.adapter.original_snapshot
        self.title_var.set(str(orig.get("title", "")))
        self.summary_var.set(str(orig.get("summary", "")))
        self.course_var.set(str(orig.get("courseId", "")))
        self.rtype_var.set(str(orig.get("resourceType", "notes")))
        self.status_var.set(str(orig.get("status", "published")))
        q_cnt = len(orig.get("questions") or [])
        a_cnt = len(orig.get("attachments") or [])
        b_cnt = len(orig.get("blocks") or [])
        self.source_var.set(f"ID: {orig.get('id')} · Source: {self.adapter.source} · v{orig.get('version', 1)} · Preserving {q_cnt} questions, {a_cnt} attachments, {b_cnt} blocks")
        self.body_text.delete("1.0", "end"); self.body_text.insert("1.0", str(orig.get("content", "")))

    def save_d1(self):
        if not self.adapter:
            return
        if self.adapter.save_route != "bachelor-resources" or self.adapter.source != "cloudflare-d1":
            messagebox.showerror(
                "D1 save blocked",
                f"'{self.adapter.record_id}' is from source '{self.adapter.source}', not Cloudflare D1. "
                "It will not be copied into D1. Use Prepare Static GitHub PR for repository-backed records, "
                "or leave legacy Firestore records read-only.",
                parent=self,
            )
            return
        if not self.admin_client.connected and not prompt_admin_token(self, self.admin_client):
            return
        payload = self.adapter.build_bachelor_payload(
            title=self.title_var.get(),
            summary=self.summary_var.get(),
            content=self.body_text.get("1.0", "end"),
            status=self.status_var.get(),
        )
        try:
            self.admin_client.save_bachelor_resource(payload)
            messagebox.showinfo("Saved to D1", "Existing Cloudflare D1 CSIT resource updated. Questions, attachments, blocks, ID and version were retained.", parent=self)
            self.refresh()
        except Exception as exc:
            messagebox.showerror("CSIT save failed", str(exc), parent=self)

    def prepare_static_pr(self):
        if not self.adapter:
            messagebox.showinfo("Select a resource", "Select a repository-backed CSIT resource first.", parent=self)
            return
        if self.adapter.save_route != "static-pr":
            messagebox.showerror(
                "Static PR not available",
                f"'{self.adapter.record_id}' is from '{self.adapter.source}', not a writable repository-backed source.",
                parent=self,
            )
            return
        try:
            rel_path = self.adapter.source_path or find_static_source_module(self.repo, self.adapter.record_id)
            if not rel_path:
                raise RuntimeError(
                    f"Could not locate the repository source for '{self.adapter.record_id}'. "
                    "The record will remain unchanged."
                )
            updated = self.adapter.build_static_record_update(
                title=self.title_var.get(),
                summary=self.summary_var.get(),
                body=self.body_text.get("1.0", "end"),
            )
            if "status" in updated:
                updated["status"] = self.status_var.get()
            if not messagebox.askyesno(
                "Prepare Static CSIT Pull Request",
                f"Prepare a GitHub pull request for this exact existing record?\n\n"
                f"ID: {self.adapter.record_id}\nSource: {self.adapter.source}\nFile: {rel_path}\n\n"
                "The original nested questions, attachments and other fields are preserved. "
                "No D1 record is created and master is not changed directly.",
                parent=self,
            ):
                return
            result = publish_static_record_pr(
                self.repo,
                rel_path,
                updated,
                mode="update",
                commit_message=f"content-studio: update CSIT resource {self.adapter.record_id}",
            )
            if result.get("prUrl"):
                messagebox.showinfo(
                    "Static CSIT PR prepared",
                    f"Pull request: {result['prUrl']}\n\nUpdated file: {rel_path}\n"
                    "Review the diff and Cloudflare Pages preview before merging.",
                    parent=self,
                )
                webbrowser.open(result["prUrl"])
            else:
                messagebox.showwarning(
                    "Branch prepared; PR needs attention",
                    f"Branch: {result.get('branch', '')}\nFile: {rel_path}\n"
                    f"{result.get('prNotice') or 'GitHub CLI did not return a PR URL.'}",
                    parent=self,
                )
        except Exception as exc:
            messagebox.showerror("Static CSIT PR failed", str(exc), parent=self)


def _parse_iso_datetime(value: str, label: str) -> datetime:
    raw = str(value or "").strip()
    if not raw:
        raise ValueError(f"{label} is required.")
    try:
        parsed = datetime.fromisoformat(raw.replace("Z", "+00:00"))
    except ValueError as exc:
        raise ValueError(f"{label} must use ISO date/time format, for example 2026-12-22T09:00:00+05:45.") from exc
    return parsed if parsed.tzinfo else parsed.replace(tzinfo=timezone.utc)


def validate_calendar_editor_payload(payload: dict) -> dict:
    """Validate and normalise a Calendar D1 form payload before sending it to the API."""
    value = dict(payload)
    title = str(value.get("title") or "").strip()
    if not title or len(title) > 160:
        raise ValueError("Enter an event title (maximum 160 characters).")
    date_iso = str(value.get("dateIso") or "").strip()
    try:
        date.fromisoformat(date_iso)
    except ValueError as exc:
        raise ValueError("Enter the start date as YYYY-MM-DD, for example 2026-12-22.") from exc
    end_date = str(value.get("endDateIso") or "").strip()
    if end_date:
        try:
            date.fromisoformat(end_date)
        except ValueError as exc:
            raise ValueError("Enter the end date as YYYY-MM-DD or leave it blank.") from exc
        if end_date < date_iso:
            raise ValueError("The event end date cannot be before its start date.")
    if len(str(value.get("nepaliTitle") or "")) > 160 or len(str(value.get("description") or "")) > 2500:
        raise ValueError("The Nepali title or description is longer than the allowed limit.")
    categories = ["Board Examinations", "Public Holidays", "Academic Deadlines", "Results", "School Events"]
    grades = ["All", "Grade 10 / SEE", "Grade 11", "Grade 12", "Grades 6–10"]
    scopes = ["Nationwide", "Kathmandu Valley", "Community Specific", "Regional", "Women Only", "Government Offices Only"]
    verifications = ["official", "cross_checked", "provisional", "unverified"]
    statuses = ["draft", "published", "archived"]
    if value.get("category") not in categories:
        raise ValueError("Choose an event category.")
    if value.get("applicableGrade", "All") not in grades:
        raise ValueError("Choose the applicable grade.")
    if value.get("scope", "Nationwide") not in scopes:
        raise ValueError("Choose the event scope.")
    if value.get("verificationStatus", "unverified") not in verifications:
        raise ValueError("Choose the verification status.")
    if value.get("status", "draft") not in statuses:
        raise ValueError("Choose Draft, Published or Archived.")
    verified = str(value.get("lastVerifiedDate") or "").strip()
    if verified:
        try:
            date.fromisoformat(verified)
        except ValueError as exc:
            raise ValueError("Verification date must use YYYY-MM-DD or be left blank.") from exc
    source = str(value.get("officialSource") or "").strip() or "NEB Notes Nepal"
    source_url = str(value.get("sourceUrl") or "").strip()
    if len(source) > 200:
        raise ValueError("Official source must be 200 characters or fewer.")
    if source_url and (not source_url.startswith("https://") or len(source_url) > 1000):
        raise ValueError("Source URL must be a valid HTTPS link no longer than 1000 characters.")
    value["title"] = title
    value["dateIso"] = date_iso
    value["endDateIso"] = end_date or None
    value["officialSource"] = source
    value["sourceUrl"] = source_url
    value["lastVerifiedDate"] = verified
    value.setdefault("status", "draft")
    return value


def validate_site_content_editor_payload(payload: dict) -> dict:
    """Validate the Notice / Result D1 editor fields before a protected write."""
    value = dict(payload)
    title = str(value.get("title") or "").strip()
    summary = str(value.get("summary") or "").strip()
    body = str(value.get("body") or "").strip()
    if not title or len(title) > 200:
        raise ValueError("Enter a Notice / Result title (maximum 200 characters).")
    if len(summary) > 800:
        raise ValueError("Summary must be 800 characters or fewer.")
    if not body or len(body) > 80000:
        raise ValueError("Enter the full Notice / Result body (maximum 80,000 characters).")
    if value.get("contentType") not in {"notice", "result"}:
        raise ValueError("Choose Notice or Result.")
    if value.get("status") not in {"draft", "needs_review", "published", "unpublished", "archived"}:
        raise ValueError("Choose a valid publication status.")
    metadata = dict(value.get("metadata") or {})
    publish_at = str(metadata.get("publishAt") or "").strip()
    expires_at = str(metadata.get("expiresAt") or "").strip()
    parsed_publish = _parse_iso_datetime(publish_at, "Publish date") if publish_at else None
    parsed_expiry = _parse_iso_datetime(expires_at, "Expiry date") if expires_at else None
    if parsed_publish and parsed_expiry and parsed_expiry <= parsed_publish:
        raise ValueError("Expiry date must be later than the publish date.")
    value["title"] = title
    value["summary"] = summary
    value["body"] = body
    value["metadata"] = metadata
    return value


class CalendarNoticesWindow(tk.Toplevel):
    """D1 editor for Academic Calendar events, Notices and Results."""

    def __init__(self, master: tk.Misc, admin_client: D1AdminClient, date_converter: Callable[[str, str], dict]):
        super().__init__(master)
        self.title("Calendar, Notices & Results — NEB Notes Nepal")
        self.geometry("1240x760")
        self.minsize(980, 620)
        self.transient(master)
        self.admin_client = admin_client
        self.date_converter = date_converter
        self.events: list[dict] = []
        self.cal_adapter: SourceRecordAdapter | None = None
        self.notices: list[dict] = []
        self.notice_adapter: SourceRecordAdapter | None = None

        header = ttk.Frame(self, padding=(10, 8))
        header.pack(fill="x")
        ttk.Label(header, text="D1-managed content", font=("Segoe UI", 13, "bold")).pack(side="left")
        ttk.Label(
            header,
            text="Admin access is required. Draft saves do not automatically publish to students.",
            foreground="#475569",
        ).pack(side="left", padx=12)
        ttk.Button(header, text="Connect Admin…", command=self._connect_admin).pack(side="right")

        nb = ttk.Notebook(self)
        nb.pack(fill="both", expand=True, padx=10, pady=(0, 10))
        cal_tab = ttk.Frame(nb, padding=8)
        notice_tab = ttk.Frame(nb, padding=8)
        nb.add(cal_tab, text="Academic Calendar (D1)")
        nb.add(notice_tab, text="Notices & Results (D1)")

        # Calendar list and scrollable editor form.
        cal_top = ttk.Frame(cal_tab)
        cal_top.pack(fill="x", pady=(0, 6))
        ttk.Label(cal_top, text="Academic Calendar Events", font=("Segoe UI", 12, "bold")).pack(side="left")
        ttk.Button(cal_top, text="Refresh Calendar", command=self.refresh_cal).pack(side="right")
        cal_split = ttk.Panedwindow(cal_tab, orient="horizontal")
        cal_split.pack(fill="both", expand=True)
        cal_left = ttk.Frame(cal_split)
        cal_right_shell = ttk.Frame(cal_split)
        cal_split.add(cal_left, weight=2)
        cal_split.add(cal_right_shell, weight=3)
        self.cal_tree = ttk.Treeview(cal_left, columns=("date", "cat", "status"), show="tree headings", height=18)
        self.cal_tree.heading("#0", text="Event title")
        self.cal_tree.heading("date", text="Start date")
        self.cal_tree.heading("cat", text="Category")
        self.cal_tree.heading("status", text="Status")
        self.cal_tree.column("#0", width=220)
        self.cal_tree.column("date", width=92, anchor="center")
        self.cal_tree.column("cat", width=135)
        self.cal_tree.column("status", width=80, anchor="center")
        self.cal_tree.pack(fill="both", expand=True)
        self.cal_tree.bind("<<TreeviewSelect>>", self._on_cal_select)
        cal_scroll, cal_form = self._scrollable_form(cal_right_shell)
        cal_scroll.pack(fill="both", expand=True)
        ttk.Label(
            cal_form,
            text="Select an event on the left to edit it, or click New event. Required: title, start date, category, grade, scope and source. Use YYYY-MM-DD for dates.",
            wraplength=610,
            foreground="#475569",
            justify="left",
        ).pack(anchor="w", pady=(0, 8))
        cal_actions = ttk.Frame(cal_form)
        cal_actions.pack(fill="x", pady=(0, 8))
        ttk.Button(cal_actions, text="New event", command=self._new_cal).pack(side="left")
        ttk.Button(cal_actions, text="Save event to D1", style="Publish.TButton", command=self.save_cal).pack(side="right")

        self.c_title = tk.StringVar()
        self.c_ne_title = tk.StringVar()
        self.c_cat = tk.StringVar(value="Board Examinations")
        self.c_ad = tk.StringVar()
        self.c_end_ad = tk.StringVar()
        self.c_bs = tk.StringVar()
        self.c_grade = tk.StringVar(value="All")
        self.c_scope = tk.StringVar(value="Nationwide")
        self.c_source = tk.StringVar(value="NEB Notes Nepal")
        self.c_url = tk.StringVar()
        self.c_verified_date = tk.StringVar()
        self.c_ver = tk.StringVar(value="unverified")
        self.c_status = tk.StringVar(value="draft")

        self._entry_field(cal_form, "English title *", self.c_title)
        self._entry_field(cal_form, "Nepali title (optional)", self.c_ne_title)
        dates = ttk.LabelFrame(cal_form, text="Event dates", padding=8)
        dates.pack(fill="x", pady=5)
        self._entry_field(dates, "Start date (A.D.) * — YYYY-MM-DD", self.c_ad)
        self._entry_field(dates, "End date (optional) — YYYY-MM-DD", self.c_end_ad)
        self._entry_field(dates, "B.S. date (optional)", self.c_bs)
        ttk.Button(dates, text="Convert start A.D. date to B.S.", command=self._convert_ad).pack(anchor="w", pady=(2, 4))

        choices = ttk.LabelFrame(cal_form, text="Classification and status", padding=8)
        choices.pack(fill="x", pady=5)
        self._combo_field(choices, "Category *", self.c_cat, ["Board Examinations", "Public Holidays", "Academic Deadlines", "Results", "School Events"])
        self._combo_field(choices, "Applicable grade *", self.c_grade, ["All", "Grade 10 / SEE", "Grade 11", "Grade 12", "Grades 6–10"])
        self._combo_field(choices, "Scope *", self.c_scope, ["Nationwide", "Kathmandu Valley", "Community Specific", "Regional", "Women Only", "Government Offices Only"])
        self._combo_field(choices, "Verification status *", self.c_ver, ["official", "cross_checked", "provisional", "unverified"])
        self._combo_field(choices, "Publication status *", self.c_status, ["draft", "published", "archived"])
        ttk.Label(
            choices,
            text="Use Draft while preparing. Publishing or archiving requires a recent administrator sign-in.",
            foreground="#475569",
            wraplength=580,
        ).pack(anchor="w", pady=(4, 0))
        self._entry_field(cal_form, "Official source * (defaults to NEB Notes Nepal)", self.c_source)
        self._entry_field(cal_form, "Source URL (optional, HTTPS)", self.c_url)
        self._entry_field(cal_form, "Last verified date (optional) — YYYY-MM-DD", self.c_verified_date)
        self._text_field(cal_form, "Event description (optional)", "Describe the event, dates and who it affects.", "c_desc", height=7)

        # Notice / Result list and editor form.
        notice_top = ttk.Frame(notice_tab)
        notice_top.pack(fill="x", pady=(0, 6))
        ttk.Label(notice_top, text="Notices and Examination Results", font=("Segoe UI", 12, "bold")).pack(side="left")
        ttk.Button(notice_top, text="Refresh Notices & Results", command=self.refresh_notices).pack(side="right")
        notice_split = ttk.Panedwindow(notice_tab, orient="horizontal")
        notice_split.pack(fill="both", expand=True)
        notice_left = ttk.Frame(notice_split)
        notice_right_shell = ttk.Frame(notice_split)
        notice_split.add(notice_left, weight=2)
        notice_split.add(notice_right_shell, weight=3)
        self.n_tree = ttk.Treeview(notice_left, columns=("type", "status", "version"), show="tree headings", height=18)
        self.n_tree.heading("#0", text="Title")
        self.n_tree.heading("type", text="Type")
        self.n_tree.heading("status", text="Status")
        self.n_tree.heading("version", text="Version")
        self.n_tree.column("#0", width=230)
        self.n_tree.column("type", width=72, anchor="center")
        self.n_tree.column("status", width=95, anchor="center")
        self.n_tree.column("version", width=58, anchor="center")
        self.n_tree.pack(fill="both", expand=True)
        self.n_tree.bind("<<TreeviewSelect>>", self._on_notice_select)
        notice_scroll, notice_form = self._scrollable_form(notice_right_shell)
        notice_scroll.pack(fill="both", expand=True)
        ttk.Label(
            notice_form,
            text="Choose a saved item on the left, or create a new Notice / Result. Enter the title and full body. Summary and schedule are optional.",
            wraplength=610,
            foreground="#475569",
            justify="left",
        ).pack(anchor="w", pady=(0, 8))
        n_actions = ttk.Frame(notice_form)
        n_actions.pack(fill="x", pady=(0, 8))
        ttk.Button(n_actions, text="New Notice", command=lambda: self._new_notice("notice")).pack(side="left")
        ttk.Button(n_actions, text="New Result", command=lambda: self._new_notice("result")).pack(side="left", padx=6)
        ttk.Button(n_actions, text="Save Notice / Result to D1", style="Publish.TButton", command=self.save_notice).pack(side="right")

        self.n_type = tk.StringVar(value="notice")
        self.n_title = tk.StringVar()
        self.n_summary = tk.StringVar()
        self.n_priority = tk.StringVar(value="normal")
        self.n_audience = tk.StringVar(value="everyone")
        self.n_pub_at = tk.StringVar()
        self.n_exp_at = tk.StringVar()
        self.n_status = tk.StringVar(value="draft")

        self.n_type_combo = self._combo_field(notice_form, "Record type *", self.n_type, ["notice", "result"])
        self._combo_field(notice_form, "Priority", self.n_priority, ["normal", "high", "urgent"])
        self._combo_field(notice_form, "Intended audience", self.n_audience, ["everyone", "students", "teachers", "parents", "school-staff"])
        self._combo_field(
            notice_form,
            "Publication status",
            self.n_status,
            ["draft", "needs_review", "published", "unpublished", "archived"],
        )
        self._entry_field(notice_form, "Title *", self.n_title)
        self._entry_field(notice_form, "Summary (optional)", self.n_summary)
        schedule = ttk.LabelFrame(notice_form, text="Optional publishing schedule", padding=8)
        schedule.pack(fill="x", pady=5)
        self._entry_field(schedule, "Publish at — ISO date/time with timezone", self.n_pub_at)
        self._entry_field(schedule, "Expires at — ISO date/time with timezone", self.n_exp_at)
        ttk.Label(
            schedule,
            text="Example: 2026-12-22T09:00:00+05:45. Leave both fields blank to publish without a schedule.",
            foreground="#475569",
            wraplength=580,
        ).pack(anchor="w", pady=(2, 0))
        self._text_field(
            notice_form,
            "Full body / instructions *",
            "Write the complete notice text or result instructions here. This is the main student-visible content.",
            "n_body",
            height=15,
        )
        ttk.Label(
            notice_form,
            text="D1 window scope: only items stored in Cloudflare D1 appear here. Existing static NOTICES / OFFICIAL_RESULTS registry entries are edited from Site Library → source 'static' → Publish · Create GitHub PR.",
            wraplength=610,
            foreground="#475569",
            justify="left",
        ).pack(anchor="w", pady=(8, 0))

        if self.admin_client.connected:
            self.refresh_cal()
            self.refresh_notices()

    def _scrollable_form(self, parent: tk.Misc):
        shell = ttk.Frame(parent)
        canvas = tk.Canvas(shell, highlightthickness=0, borderwidth=0)
        scrollbar = ttk.Scrollbar(shell, orient="vertical", command=canvas.yview)
        inner = ttk.Frame(canvas, padding=8)
        window_id = canvas.create_window((0, 0), window=inner, anchor="nw")
        inner.bind("<Configure>", lambda _event: canvas.configure(scrollregion=canvas.bbox("all")))
        canvas.bind("<Configure>", lambda event: canvas.itemconfigure(window_id, width=event.width))
        canvas.configure(yscrollcommand=scrollbar.set)
        canvas.pack(side="left", fill="both", expand=True)
        scrollbar.pack(side="right", fill="y")
        return shell, inner

    def _entry_field(self, parent: tk.Misc, label: str, variable: tk.StringVar):
        field = ttk.Frame(parent)
        field.pack(fill="x", pady=3)
        ttk.Label(field, text=label).pack(anchor="w")
        entry = ttk.Entry(field, textvariable=variable)
        entry.pack(fill="x", pady=(1, 0))
        return entry

    def _combo_field(self, parent: tk.Misc, label: str, variable: tk.StringVar, values: list[str]):
        field = ttk.Frame(parent)
        field.pack(fill="x", pady=3)
        ttk.Label(field, text=label).pack(anchor="w")
        combo = ttk.Combobox(field, textvariable=variable, values=values, state="readonly")
        combo.pack(fill="x", pady=(1, 0))
        return combo

    def _text_field(self, parent: tk.Misc, label: str, hint: str, attribute: str, height: int = 8):
        field = ttk.Frame(parent)
        field.pack(fill="x", pady=3)
        ttk.Label(field, text=label).pack(anchor="w")
        ttk.Label(field, text=hint, foreground="#64748B", wraplength=590, justify="left").pack(anchor="w")
        widget = tk.Text(field, height=height, wrap="word", font=("Segoe UI", 9))
        widget.pack(fill="both", expand=True, pady=(2, 0))
        setattr(self, attribute, widget)
        return widget

    def _connect_admin(self):
        if not prompt_admin_token(self, self.admin_client):
            return
        self.refresh_cal()
        self.refresh_notices()

    def _convert_ad(self):
        try:
            self.c_bs.set(self.date_converter("AD", self.c_ad.get())["dateBS"])
        except Exception as exc:
            messagebox.showerror("Date conversion failed", str(exc), parent=self)

    def _new_cal(self):
        self.cal_adapter = None
        self.cal_tree.selection_remove(self.cal_tree.selection())
        self.c_title.set("")
        self.c_ne_title.set("")
        self.c_cat.set("Board Examinations")
        self.c_ad.set("")
        self.c_end_ad.set("")
        self.c_bs.set("")
        self.c_grade.set("All")
        self.c_scope.set("Nationwide")
        self.c_source.set("NEB Notes Nepal")
        self.c_url.set("")
        self.c_verified_date.set("")
        self.c_ver.set("unverified")
        self.c_status.set("draft")
        self.c_desc.delete("1.0", "end")

    def refresh_cal(self, select_id: str | None = None):
        if not self.admin_client.connected and not prompt_admin_token(self, self.admin_client):
            return
        try:
            self.events = self.admin_client.list_calendar_events()
            self.cal_adapter = None
            self.cal_tree.delete(*self.cal_tree.get_children())
            selected_index = None
            for idx, event in enumerate(self.events):
                self.cal_tree.insert(
                    "", "end", iid=str(idx), text=event.get("title", ""),
                    values=(event.get("dateIso", ""), event.get("category", ""), event.get("status", "")),
                )
                if select_id and event.get("id") == select_id:
                    selected_index = str(idx)
            if selected_index is not None:
                self.cal_tree.selection_set(selected_index)
                self.cal_tree.focus(selected_index)
                self._on_cal_select()
        except Exception as exc:
            messagebox.showerror("Calendar refresh failed", str(exc), parent=self)

    def _on_cal_select(self, _event=None):
        selection = self.cal_tree.selection()
        if not selection:
            return
        event = self.events[int(selection[0])]
        self.cal_adapter = SourceRecordAdapter.from_fetched(
            {"id": event.get("id"), "contentType": "calendar", "source": "cloudflare-d1"},
            event,
        )
        self.c_title.set(event.get("title", ""))
        self.c_ne_title.set(event.get("nepaliTitle", ""))
        self.c_ad.set(event.get("dateIso", ""))
        self.c_end_ad.set(event.get("endDateIso") or "")
        self.c_bs.set(event.get("dateBS", ""))
        self.c_cat.set(event.get("category", "Board Examinations"))
        self.c_grade.set(event.get("applicableGrade", "All"))
        self.c_scope.set(event.get("scope", "Nationwide"))
        self.c_source.set(event.get("officialSource", "NEB Notes Nepal"))
        self.c_url.set(event.get("sourceUrl") or "")
        self.c_verified_date.set(event.get("lastVerifiedDate", ""))
        self.c_ver.set(event.get("verificationStatus", "unverified"))
        self.c_status.set(event.get("status", "draft"))
        self.c_desc.delete("1.0", "end")
        self.c_desc.insert("1.0", event.get("description", ""))

    def save_cal(self):
        if not self.admin_client.connected and not prompt_admin_token(self, self.admin_client):
            return
        updates = {
            "title": self.c_title.get(),
            "nepaliTitle": self.c_ne_title.get(),
            "description": self.c_desc.get("1.0", "end-1c"),
            "category": self.c_cat.get(),
            "dateIso": self.c_ad.get(),
            "endDateIso": self.c_end_ad.get().strip() or None,
            "dateBS": self.c_bs.get(),
            "applicableGrade": self.c_grade.get(),
            "scope": self.c_scope.get(),
            "officialSource": self.c_source.get().strip() or "NEB Notes Nepal",
            "sourceUrl": self.c_url.get().strip(),
            "lastVerifiedDate": self.c_verified_date.get().strip(),
            "verificationStatus": self.c_ver.get(),
            "status": self.c_status.get(),
        }
        try:
            payload = self.cal_adapter.build_calendar_payload(updates) if self.cal_adapter else updates
            payload = validate_calendar_editor_payload(payload)
            response = self.admin_client.save_calendar_event(payload)
            saved_event = response.get("event") or {}
            messagebox.showinfo(
                "Saved to D1",
                f"Calendar event saved successfully. Current status: {saved_event.get('status', payload.get('status', 'draft'))}.",
                parent=self,
            )
            self.refresh_cal(select_id=str(saved_event.get("id") or payload.get("id") or ""))
        except Exception as exc:
            detail = str(exc)
            if getattr(exc, "status", 0) == 403 and self.c_status.get() != "draft":
                detail += "\n\nPublishing or archiving requires the primary owner account and a recent administrator sign-in. Save as Draft first if you are still preparing the event."
            messagebox.showerror("Calendar save failed", detail, parent=self)

    def _new_notice(self, content_type: str = "notice"):
        self.notice_adapter = None
        self.n_tree.selection_remove(self.n_tree.selection())
        self.n_type.set(content_type)
        self.n_type_combo.configure(state="readonly")
        self.n_title.set("")
        self.n_summary.set("")
        self.n_priority.set("normal")
        self.n_audience.set("everyone")
        self.n_pub_at.set("")
        self.n_exp_at.set("")
        self.n_status.set("draft")
        self.n_body.delete("1.0", "end")

    def refresh_notices(self, select_id: str | None = None):
        if not self.admin_client.connected and not prompt_admin_token(self, self.admin_client):
            return
        try:
            all_items = self.admin_client.list_site_content()
            self.notices = [item for item in all_items if item.get("contentType") in ("notice", "result")]
            self.notice_adapter = None
            self.n_tree.delete(*self.n_tree.get_children())
            selected_index = None
            for idx, item in enumerate(self.notices):
                self.n_tree.insert(
                    "", "end", iid=str(idx), text=item.get("title", ""),
                    values=(item.get("contentType", ""), item.get("status", ""), item.get("version", 1)),
                )
                if select_id and item.get("id") == select_id:
                    selected_index = str(idx)
            if selected_index is not None:
                self.n_tree.selection_set(selected_index)
                self.n_tree.focus(selected_index)
                self._on_notice_select()
        except Exception as exc:
            messagebox.showerror("Notices & Results refresh failed", str(exc), parent=self)

    def _on_notice_select(self, _event=None):
        selection = self.n_tree.selection()
        if not selection:
            return
        item = self.notices[int(selection[0])]
        self.notice_adapter = SourceRecordAdapter.from_fetched(
            {"id": item.get("id"), "contentType": item.get("contentType"), "source": "cloudflare-d1"},
            item,
        )
        metadata = item.get("metadata") or {}
        self.n_type.set(item.get("contentType", "notice"))
        self.n_type_combo.configure(state="disabled")
        self.n_title.set(item.get("title", ""))
        self.n_summary.set(item.get("summary", ""))
        self.n_priority.set(str(metadata.get("priority", "normal")))
        self.n_audience.set(str(metadata.get("audience", "everyone")))
        self.n_pub_at.set(str(metadata.get("publishAt", "")))
        self.n_exp_at.set(str(metadata.get("expiresAt", "")))
        self.n_status.set(item.get("status", "draft"))
        self.n_body.delete("1.0", "end")
        self.n_body.insert("1.0", item.get("body", ""))

    def save_notice(self):
        if not self.admin_client.connected and not prompt_admin_token(self, self.admin_client):
            return
        metadata = {"priority": self.n_priority.get(), "audience": self.n_audience.get()}
        if self.n_pub_at.get().strip():
            metadata["publishAt"] = self.n_pub_at.get().strip()
        if self.n_exp_at.get().strip():
            metadata["expiresAt"] = self.n_exp_at.get().strip()
        try:
            if self.notice_adapter:
                payload = self.notice_adapter.build_site_content_payload(
                    title=self.n_title.get(), summary=self.n_summary.get(), body=self.n_body.get("1.0", "end-1c"),
                    status=self.n_status.get(), metadata_updates=metadata,
                )
            else:
                content_type = self.n_type.get()
                payload = {
                    "contentType": content_type,
                    "destinationType": "notices" if content_type == "notice" else "results",
                    "destinationId": "notice-board" if content_type == "notice" else "results-board",
                    "title": self.n_title.get().strip(),
                    "summary": self.n_summary.get().strip(),
                    "body": self.n_body.get("1.0", "end-1c").strip(),
                    "metadata": metadata,
                    "attachments": [],
                    "blocks": [],
                    "status": self.n_status.get(),
                }
            payload = validate_site_content_editor_payload(payload)
            response = self.admin_client.save_site_content(payload)
            saved_item = response.get("item") or {}
            messagebox.showinfo(
                "Saved to D1",
                f"{payload['contentType'].title()} saved successfully. Current status: {saved_item.get('status', payload['status'])}.",
                parent=self,
            )
            self.refresh_notices(select_id=str(saved_item.get("id") or payload.get("id") or ""))
        except Exception as exc:
            detail = str(exc)
            if getattr(exc, "status", 0) == 403 and self.n_status.get() != "draft":
                detail += "\n\nPublishing, unpublishing or archiving requires the primary owner account and a recent administrator sign-in. Save as Draft first if you are still preparing this item."
            messagebox.showerror("Notice / Result save failed", detail, parent=self)

