"""Website-mirror Toplevel workspaces for NEB Notes Python Studio:

1. SiteLibraryWindow: Website Sync Dashboard, counts, source status, search/filters, record open.
2. SchoolMcqManagerWindow: Dedicated School MCQ Manager (`SolvedQuestion` `type: 'mcq'`).
3. CsitManagerWindow: TU B.Sc. CSIT Manager (`/api/admin/bachelor-resources`).
4. CalendarNoticesWindow: Academic Calendar (`/api/admin/calendar-events`) & Notices/Results.
"""
from __future__ import annotations

import json
import tkinter as tk
import uuid
from tkinter import filedialog, messagebox, simpledialog, ttk
from typing import Callable

from .admin_export import build_admin_panel_payload
from .d1_admin_client import D1AdminClient
from .site_sync import WebsiteSyncClient
from .static_publisher import build_school_mcq_record


def prompt_admin_token(parent: tk.Misc, admin_client: D1AdminClient, media_client=None) -> bool:
    tok = simpledialog.askstring(
        "Admin Firebase ID Token",
        "Paste your short-lived Admin Firebase ID token (kept in memory only):",
        show="*",
        parent=parent,
    )
    if not tok:
        return False
    admin_client.set_token(tok)
    if media_client is not None:
        media_client.set_token(tok)
    return True


class SiteLibraryWindow(tk.Toplevel):
    """Complete Website Sync & Content Library Dashboard."""

    def __init__(
        self,
        master: tk.Misc,
        sync_client: WebsiteSyncClient,
        admin_client: D1AdminClient,
        media_client,
        subjects: list[dict],
        on_open_record: Callable[[dict, dict], None],
    ):
        super().__init__(master)
        self.title("Site Library & Sync — NEB Notes Nepal")
        self.geometry("1060x680")
        self.transient(master)
        self.sync_client = sync_client
        self.admin_client = admin_client
        self.media_client = media_client
        self.subjects = subjects
        self.on_open_record = on_open_record
        self.filtered_items: list[dict] = []

        frame = ttk.Frame(self, padding=12)
        frame.pack(fill="both", expand=True)

        header = ttk.Frame(frame)
        header.pack(fill="x", pady=(0, 8))
        ttk.Label(header, text="NEB Notes Website Library", font=("Segoe UI", 15, "bold")).pack(side="left")
        ttk.Button(header, text="Sync Now / Refresh Website", style="Publish.TButton", command=self.sync_now).pack(side="right")
        ttk.Button(header, text="Connect Admin Token…", command=self._connect_token).pack(side="right", padx=6)

        self.summary_var = tk.StringVar(value="Click 'Sync Now / Refresh Website' to load live counts and records.")
        ttk.Label(frame, textvariable=self.summary_var, foreground="#334155", wraplength=1010, justify="left").pack(anchor="w", pady=(0, 6))

        self.sources_var = tk.StringVar(value="")
        ttk.Label(frame, textvariable=self.sources_var, foreground="#64748B", font=("Segoe UI", 8), wraplength=1010, justify="left").pack(anchor="w", pady=(0, 8))

        filt = ttk.Frame(frame)
        filt.pack(fill="x", pady=(0, 8))
        self.q_var = tk.StringVar()
        self.grade_var = tk.StringVar(value="")
        self.type_var = tk.StringVar(value="")
        self.status_var = tk.StringVar(value="")

        ttk.Label(filt, text="Search:").pack(side="left")
        ttk.Entry(filt, textvariable=self.q_var, width=26).pack(side="left", padx=4)
        ttk.Label(filt, text="Grade:").pack(side="left", padx=(6, 2))
        ttk.Combobox(filt, textvariable=self.grade_var, values=["", "6", "7", "8", "9", "10", "11", "12"], state="readonly", width=5).pack(side="left")
        ttk.Label(filt, text="Type:").pack(side="left", padx=(6, 2))
        ttk.Combobox(
            filt,
            textvariable=self.type_var,
            values=["", "note", "question", "mcq", "important_question", "assignment", "model_paper", "flashcard", "resource_document", "notice", "result", "calendar", "csit:notes", "csit:mcqs", "csit:solved_questions"],
            width=18,
        ).pack(side="left")
        ttk.Label(filt, text="Status:").pack(side="left", padx=(6, 2))
        ttk.Combobox(filt, textvariable=self.status_var, values=["", "published", "draft", "needs_review", "unpublished", "archived", "verified"], state="readonly", width=13).pack(side="left")
        ttk.Button(filt, text="Apply", command=self.refresh_table).pack(side="left", padx=6)

        self.tree = ttk.Treeview(frame, columns=("type", "source", "dest", "status", "ver", "updated"), show="tree headings", height=18)
        self.tree.heading("#0", text="Title / ID")
        self.tree.heading("type", text="Type")
        self.tree.heading("source", text="Source")
        self.tree.heading("dest", text="Destination")
        self.tree.heading("status", text="Status")
        self.tree.heading("ver", text="Ver")
        self.tree.heading("updated", text="Updated")
        self.tree.column("#0", width=290)
        self.tree.column("type", width=120)
        self.tree.column("source", width=105)
        self.tree.column("dest", width=160)
        self.tree.column("status", width=95)
        self.tree.column("ver", width=45)
        self.tree.column("updated", width=155)
        self.tree.pack(fill="both", expand=True)

        actions = ttk.Frame(frame)
        actions.pack(fill="x", pady=(8, 0))
        ttk.Button(actions, text="Open Selected in Editor", style="Publish.TButton", command=self.open_selected).pack(side="left")
        ttk.Button(actions, text="View D1 History", command=self.view_history).pack(side="left", padx=6)
        ttk.Button(actions, text="Close", command=self.destroy).pack(side="right")

        self.q_var.trace_add("write", lambda *_: self.refresh_table())
        self.sync_now()

    def _connect_token(self):
        if prompt_admin_token(self, self.admin_client, self.media_client):
            self.sync_now()

    def sync_now(self):
        snap = self.sync_client.sync_now()
        c = snap.counts()
        self.summary_var.set(
            f"Synced at {snap.synced_at} · Repo SHA: {snap.repo_commit_sha or 'unknown'} | "
            f"Total: {c['total']} · Published: {c['published']} · Draft: {c['draft']} · "
            f"Review: {c['needs_review']} · Unpublished: {c['unpublished']} · Archived: {c['archived']} · MCQs: {c['mcqs']}"
        )
        src_parts = []
        for k, s in snap.sources.items():
            if s.ok:
                src_parts.append(f"[OK] {k}: {s.count}")
            else:
                src_parts.append(f"[UNAVAILABLE] {k}: {s.error}")
        self.sources_var.set(" | ".join(src_parts))
        self.refresh_table()

    def refresh_table(self):
        self.filtered_items = self.sync_client.filter_items(
            grade=self.grade_var.get(),
            content_type=self.type_var.get(),
            status=self.status_var.get(),
            query=self.q_var.get(),
        )
        self.tree.delete(*self.tree.get_children())
        for idx, item in enumerate(self.filtered_items[:500]):
            dest = item.get("chapterId") or item.get("subjectId") or item.get("courseId") or "-"
            self.tree.insert(
                "",
                "end",
                iid=str(idx),
                text=f"{item.get('title', item.get('id'))} ({item.get('id')})",
                values=(
                    item.get("contentType", ""),
                    item.get("source", ""),
                    dest,
                    item.get("status", ""),
                    item.get("version", 1),
                    item.get("updatedAt", ""),
                ),
            )

    def _selected_item(self) -> dict | None:
        sel = self.tree.selection()
        if not sel:
            return None
        return self.filtered_items[int(sel[0])]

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
            messagebox.showinfo(
                "Connect Admin Token",
                "This record lives in the live website/D1 or server-static bundle. Connect your Admin Firebase ID token to fetch the full record.",
                parent=self,
            )
            return
        self.on_open_record(item, record)
        self.destroy()

    def view_history(self):
        item = self._selected_item()
        if not item:
            return
        if not self.admin_client.connected:
            messagebox.showinfo("Admin token required", "Connect your Admin Firebase ID token to inspect D1 version history.", parent=self)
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
            messagebox.showinfo("No D1 history", "No D1 revision history rows found for this record.", parent=self)
            return
        win = tk.Toplevel(self)
        win.title(f"D1 History · {item['id']}")
        win.geometry("620x380")
        lb = tk.Listbox(win, font=("Segoe UI", 9))
        lb.pack(fill="both", expand=True, padx=10, pady=10)
        for r in rows:
            lb.insert("end", f"v{r.get('version')} · {r.get('action')} · {r.get('actor_email') or 'admin'} · {r.get('created_at')}")


class SchoolMcqManagerWindow(tk.Toplevel):
    """Dedicated School MCQ Management workspace (`SolvedQuestion` `type: 'mcq'`)."""

    def __init__(
        self,
        master: tk.Misc,
        sync_client: WebsiteSyncClient,
        admin_client: D1AdminClient,
        subjects: list[dict],
        chapters: list[dict],
    ):
        super().__init__(master)
        self.title("School MCQ Management — NEB Notes Nepal")
        self.geometry("1040x680")
        self.transient(master)
        self.sync_client = sync_client
        self.admin_client = admin_client
        self.subjects = subjects
        self.chapters = chapters
        self.mcqs: list[dict] = []
        self.current_id = ""

        root = ttk.Panedwindow(self, orient="horizontal")
        root.pack(fill="both", expand=True, padx=10, pady=10)

        left = ttk.Frame(root, padding=6)
        right = ttk.Frame(root, padding=6)
        root.add(left, weight=2)
        root.add(right, weight=3)

        # Left: Filters & MCQ list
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
        scb = ttk.Combobox(f1, textvariable=self.stream_var, values=["", "general", "science", "management", "humanities", "education", "law"], state="readonly", width=13)
        scb.pack(side="left", padx=4); scb.bind("<<ComboboxSelected>>", lambda _e: self._on_grade())

        self.sub_cb = ttk.Combobox(left, textvariable=self.subject_var, state="readonly")
        self.sub_cb.pack(fill="x", pady=2); self.sub_cb.bind("<<ComboboxSelected>>", lambda _e: self._on_subject())
        self.ch_cb = ttk.Combobox(left, textvariable=self.chapter_var, state="readonly")
        self.ch_cb.pack(fill="x", pady=2); self.ch_cb.bind("<<ComboboxSelected>>", lambda _e: self._refresh_mcqs())

        self.listbox = tk.Listbox(left, font=("Segoe UI", 9))
        self.listbox.pack(fill="both", expand=True, pady=6)
        self.listbox.bind("<<ListboxSelect>>", self._on_select_mcq)

        lbtns = ttk.Frame(left); lbtns.pack(fill="x")
        ttk.Button(lbtns, text="New MCQ", command=self._new_mcq).pack(side="left")
        ttk.Button(lbtns, text="Sync MCQs", command=self._sync_mcqs).pack(side="left", padx=4)
        ttk.Button(lbtns, text="Export JSON…", command=self._export_json).pack(side="right")

        # Right: Dedicated MCQ editor
        self.id_var = tk.StringVar()
        self.topic_var = tk.StringVar()
        self.cref_var = tk.StringVar()
        self.marks_var = tk.StringVar(value="1")
        self.diff_var = tk.StringVar(value="medium")
        self.correct_var = tk.StringVar(value="A")
        self.status_var = tk.StringVar(value="published")
        self.opt_vars = {k: tk.StringVar() for k in ("A", "B", "C", "D")}

        meta = ttk.Frame(right); meta.pack(fill="x", pady=(0, 6))
        ttk.Label(meta, text="ID:").pack(side="left")
        ttk.Entry(meta, textvariable=self.id_var, width=22).pack(side="left", padx=4)
        ttk.Label(meta, text="Marks:").pack(side="left")
        ttk.Entry(meta, textvariable=self.marks_var, width=4).pack(side="left", padx=4)
        ttk.Label(meta, text="Difficulty:").pack(side="left")
        ttk.Combobox(meta, textvariable=self.diff_var, values=["easy", "medium", "hard"], state="readonly", width=8).pack(side="left", padx=4)
        ttk.Label(meta, text="Status:").pack(side="left")
        ttk.Combobox(meta, textvariable=self.status_var, values=["published", "draft", "needs_review"], state="readonly", width=12).pack(side="left", padx=4)

        ttk.Label(right, text="Question statement (Markdown + LaTeX):").pack(anchor="w")
        self.q_text = tk.Text(right, height=5, wrap="word", font=("Segoe UI", 10))
        self.q_text.pack(fill="x", pady=(2, 6))

        for k in ("A", "B", "C", "D"):
            r = ttk.Frame(right); r.pack(fill="x", pady=2)
            ttk.Label(r, text=f"Option {k}:", width=9).pack(side="left")
            ttk.Entry(r, textvariable=self.opt_vars[k]).pack(side="left", fill="x", expand=True)

        ans_row = ttk.Frame(right); ans_row.pack(fill="x", pady=6)
        ttk.Label(ans_row, text="Correct Answer:").pack(side="left")
        ttk.Combobox(ans_row, textvariable=self.correct_var, values=["A", "B", "C", "D"], state="readonly", width=5).pack(side="left", padx=4)
        ttk.Label(ans_row, text="Topic:").pack(side="left", padx=(8, 2))
        ttk.Entry(ans_row, textvariable=self.topic_var, width=22).pack(side="left", padx=4)
        ttk.Label(ans_row, text="Ref:").pack(side="left")
        ttk.Entry(ans_row, textvariable=self.cref_var, width=16).pack(side="left", padx=4)

        ttk.Label(right, text="Answer explanation (LaTeX supported):").pack(anchor="w")
        self.exp_text = tk.Text(right, height=5, wrap="word", font=("Segoe UI", 9))
        self.exp_text.pack(fill="both", expand=True, pady=(2, 6))

        rbtns = ttk.Frame(right); rbtns.pack(fill="x")
        ttk.Button(rbtns, text="Save / Stage MCQ Record", style="Publish.TButton", command=self._save_local_mcq).pack(side="left")
        ttk.Label(rbtns, text="Static MCQs publish via PR & regenerate MCQ_ANSWER_KEY_MAP.", foreground="#64748B", font=("Segoe UI", 8)).pack(side="right")

        self._on_grade()

    def _on_grade(self):
        g = self.grade_var.get()
        st = self.stream_var.get()
        rows = [
            s for s in self.subjects
            if str(s.get("grade")) == g and (not st or s.get("stream") == st or st in (s.get("applicableStreams") or []) or (st == "general" and s.get("category") == "compulsory"))
        ]
        self.subject_map = {f"{s.get('name')} ({s.get('id')})": s for s in rows}
        vals = list(self.subject_map)
        self.sub_cb["values"] = vals
        self.subject_var.set(vals[0] if vals else "")
        self._on_subject()

    def _on_subject(self):
        s = self.subject_map.get(self.subject_var.get())
        rows = [c for c in self.chapters if s and c.get("subjectId") == s.get("id")]
        self.chapter_map = {f"{c.get('title')} ({c.get('id')})": c for c in rows}
        vals = list(self.chapter_map)
        self.ch_cb["values"] = vals
        self.chapter_var.set(vals[0] if vals else "")
        self._refresh_mcqs()

    def _sync_mcqs(self):
        if not self.admin_client.connected:
            prompt_admin_token(self, self.admin_client)
        self.sync_client.sync_now()
        self._refresh_mcqs()

    def _refresh_mcqs(self):
        s = self.subject_map.get(self.subject_var.get())
        c = self.chapter_map.get(self.chapter_var.get())
        self.mcqs = self.sync_client.filter_items(
            grade=self.grade_var.get(),
            subject_id=s.get("id", "") if s else "",
            chapter_id=c.get("id", "") if c else "",
            content_type="mcq",
        )
        self.listbox.delete(0, "end")
        for m in self.mcqs:
            self.listbox.insert("end", f"[{m.get('id')}] {m.get('title', '')[:70]}")

    def _new_mcq(self):
        self.current_id = f"mcq-{uuid.uuid4().hex[:10]}"
        self.id_var.set(self.current_id)
        self.q_text.delete("1.0", "end")
        self.exp_text.delete("1.0", "end")
        for v in self.opt_vars.values():
            v.set("")
        self.correct_var.set("A")

    def _on_select_mcq(self, _event=None):
        sel = self.listbox.curselection()
        if not sel:
            return
        item = self.mcqs[sel[0]]
        rec = item.get("_rawRecord")
        if rec is None and self.admin_client.connected:
            try:
                rec = self.admin_client.fetch_studio_record(item["id"], "mcq").get("record")
            except Exception as exc:
                messagebox.showerror("Fetch MCQ failed", str(exc), parent=self)
                return
        if not isinstance(rec, dict):
            return
        self.current_id = str(rec.get("id", ""))
        self.id_var.set(self.current_id)
        self.q_text.delete("1.0", "end"); self.q_text.insert("1.0", rec.get("questionText", ""))
        for opt in rec.get("options") or []:
            k = str(opt.get("key", "")).upper()
            if k in self.opt_vars:
                self.opt_vars[k].set(str(opt.get("text", "")))
        self.correct_var.set(str(rec.get("correctOptionKey") or "A"))
        self.exp_text.delete("1.0", "end"); self.exp_text.insert("1.0", rec.get("mcqExplanation", ""))
        self.marks_var.set(str(rec.get("marks", 1)))
        self.diff_var.set(str(rec.get("difficulty", "medium")))
        self.topic_var.set(str(rec.get("topicTitle", "")))
        self.cref_var.set(str(rec.get("curriculumRef", "")))
        self.status_var.set(str(rec.get("status", "published")))

    def _build_current(self) -> dict:
        s = self.subject_map.get(self.subject_var.get()) or {}
        c = self.chapter_map.get(self.chapter_var.get()) or {}
        return build_school_mcq_record(
            mcq_id=self.id_var.get() or f"mcq-{uuid.uuid4().hex[:10]}",
            grade=self.grade_var.get(),
            stream=self.stream_var.get(),
            subject_id=s.get("id", ""),
            chapter_id=c.get("id", ""),
            question_text=self.q_text.get("1.0", "end"),
            options={k: v.get() for k, v in self.opt_vars.items()},
            correct_key=self.correct_var.get(),
            explanation=self.exp_text.get("1.0", "end"),
            marks=int(self.marks_var.get() or 1),
            difficulty=self.diff_var.get(),
            topic_title=self.topic_var.get(),
            curriculum_ref=self.cref_var.get(),
            status=self.status_var.get(),
        )

    def _save_local_mcq(self):
        try:
            rec = self._build_current()
            messagebox.showinfo(
                "MCQ Validated (SolvedQuestion schema)",
                f"MCQ '{rec['id']}' is valid.\nUse 'Export JSON…' to export the SolvedQuestion array for static PR publishing.",
                parent=self,
            )
        except Exception as exc:
            messagebox.showerror("Invalid MCQ", str(exc), parent=self)

    def _export_json(self):
        try:
            rec = self._build_current()
            path = filedialog.asksaveasfilename(title="Export School MCQ (SolvedQuestion JSON)", defaultextension=".json", initialfile=f"{rec['id']}.json", parent=self)
            if not path:
                return
            with open(path, "w", encoding="utf-8") as f:
                json.dump([rec], f, ensure_ascii=False, indent=2)
            messagebox.showinfo("Exported", f"Saved SolvedQuestion MCQ JSON to:\n{path}", parent=self)
        except Exception as exc:
            messagebox.showerror("Export failed", str(exc), parent=self)


class CsitManagerWindow(tk.Toplevel):
    """TU B.Sc. CSIT Manager mirroring `/api/admin/bachelor-resources`."""

    RESOURCE_TYPES = [
        "notes", "textbook_questions", "solved_questions", "practical_lab",
        "assignments", "mcqs", "important_questions", "past_questions", "resources",
    ]

    def __init__(self, master: tk.Misc, admin_client: D1AdminClient, courses: list[dict]):
        super().__init__(master)
        self.title("TU B.Sc. CSIT Manager (/api/admin/bachelor-resources)")
        self.geometry("1020x660")
        self.transient(master)
        self.admin_client = admin_client
        self.courses = courses
        self.resources: list[dict] = []
        self.selected_res: dict | None = None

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

        self.title_var = tk.StringVar()
        self.course_var = tk.StringVar()
        self.rtype_var = tk.StringVar(value="notes")
        self.status_var = tk.StringVar(value="draft")
        self.source_var = tk.StringVar(value="new")

        ttk.Label(right, textvariable=self.source_var, foreground="#176B3A", font=("Segoe UI", 9, "bold")).pack(anchor="w")
        r1 = ttk.Frame(right); r1.pack(fill="x", pady=4)
        ttk.Label(r1, text="Course ID:").pack(side="left"); ttk.Entry(r1, textvariable=self.course_var, width=22).pack(side="left", padx=4)
        ttk.Label(r1, text="Type:").pack(side="left"); ttk.Combobox(r1, textvariable=self.rtype_var, values=self.RESOURCE_TYPES, state="readonly", width=18).pack(side="left", padx=4)
        ttk.Label(r1, text="Status:").pack(side="left"); ttk.Combobox(r1, textvariable=self.status_var, values=["draft", "needs_review", "verified", "published", "unpublished", "archived"], state="readonly", width=12).pack(side="left", padx=4)

        ttk.Label(right, text="Title:").pack(anchor="w")
        ttk.Entry(right, textvariable=self.title_var).pack(fill="x", pady=(2, 6))
        ttk.Label(right, text="Content (Markdown + LaTeX):").pack(anchor="w")
        self.body_text = tk.Text(right, wrap="word", font=("Consolas", 10))
        self.body_text.pack(fill="both", expand=True, pady=(2, 6))

        btns = ttk.Frame(right); btns.pack(fill="x")
        ttk.Button(btns, text="Save / Override in D1", style="Publish.TButton", command=self.save_d1).pack(side="left")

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
        if not sel:
            return
        r = self.resources[int(sel[0])]
        self.selected_res = r
        self.title_var.set(str(r.get("title", "")))
        self.course_var.set(str(r.get("courseId", "")))
        self.rtype_var.set(str(r.get("resourceType", "notes")))
        self.status_var.set(str(r.get("status", "published")))
        self.source_var.set(f"ID: {r.get('id')} · Source: {r.get('source')} · Version: {r.get('version', 1)}")
        self.body_text.delete("1.0", "end"); self.body_text.insert("1.0", str(r.get("content", "")))

    def save_d1(self):
        if not self.admin_client.connected and not prompt_admin_token(self, self.admin_client):
            return
        if not self.selected_res:
            return
        r = self.selected_res
        payload = {
            "id": r.get("id"),
            "version": int(r.get("version") or 1) if r.get("source") == "cloudflare-d1" else None,
            "programmeId": r.get("programmeId", "csit"),
            "curriculumProfileId": r.get("curriculumProfileId", "csit-2079-grading"),
            "semesterNumber": int(r.get("semesterNumber") or 1),
            "courseId": self.course_var.get().strip(),
            "unitId": r.get("unitId"),
            "unitNumber": r.get("unitNumber"),
            "resourceType": self.rtype_var.get(),
            "title": self.title_var.get().strip(),
            "summary": str(r.get("summary") or ""),
            "content": self.body_text.get("1.0", "end").strip(),
            "status": self.status_var.get(),
        }
        try:
            self.admin_client.save_bachelor_resource(payload)
            messagebox.showinfo("Saved to D1", "CSIT resource saved via /api/admin/bachelor-resources.", parent=self)
            self.refresh()
        except Exception as exc:
            messagebox.showerror("CSIT save failed", str(exc), parent=self)


class CalendarNoticesWindow(tk.Toplevel):
    """Academic Calendar (`/api/admin/calendar-events`) manager using authoritative BS/AD converter."""

    def __init__(self, master: tk.Misc, admin_client: D1AdminClient, date_converter: Callable[[str, str], dict]):
        super().__init__(master)
        self.title("Academic Calendar Manager (/api/admin/calendar-events)")
        self.geometry("980x620")
        self.transient(master)
        self.admin_client = admin_client
        self.date_converter = date_converter
        self.events: list[dict] = []
        self.selected_event: dict | None = None

        frame = ttk.Frame(self, padding=10); frame.pack(fill="both", expand=True)
        top = ttk.Frame(frame); top.pack(fill="x", pady=(0, 8))
        ttk.Label(top, text="Academic Calendar Events (D1)", font=("Segoe UI", 14, "bold")).pack(side="left")
        ttk.Button(top, text="Refresh Calendar", style="Publish.TButton", command=self.refresh).pack(side="right")

        split = ttk.Panedwindow(frame, orient="horizontal"); split.pack(fill="both", expand=True)
        left = ttk.Frame(split); right = ttk.Frame(split, padding=(10, 0, 0, 0))
        split.add(left, weight=2); split.add(right, weight=3)

        self.tree = ttk.Treeview(left, columns=("date", "cat", "status"), show="tree headings")
        self.tree.heading("#0", text="Title"); self.tree.heading("date", text="AD Date"); self.tree.heading("cat", text="Category"); self.tree.heading("status", text="Status")
        self.tree.pack(fill="both", expand=True)
        self.tree.bind("<<TreeviewSelect>>", self._on_select)

        self.title_var = tk.StringVar()
        self.cat_var = tk.StringVar(value="Board Examinations")
        self.ad_var = tk.StringVar()
        self.bs_var = tk.StringVar()
        self.grade_var = tk.StringVar(value="All")
        self.scope_var = tk.StringVar(value="Nationwide")
        self.ver_var = tk.StringVar(value="official")
        self.status_var = tk.StringVar(value="draft")

        ttk.Label(right, text="Title:").pack(anchor="w"); ttk.Entry(right, textvariable=self.title_var).pack(fill="x", pady=2)
        r1 = ttk.Frame(right); r1.pack(fill="x", pady=4)
        ttk.Label(r1, text="AD (YYYY-MM-DD):").pack(side="left"); ttk.Entry(r1, textvariable=self.ad_var, width=12).pack(side="left", padx=4)
        ttk.Label(r1, text="BS:").pack(side="left"); ttk.Entry(r1, textvariable=self.bs_var, width=22).pack(side="left", padx=4)
        ttk.Button(r1, text="Convert AD → BS", command=self._convert_ad).pack(side="left")

        r2 = ttk.Frame(right); r2.pack(fill="x", pady=4)
        ttk.Combobox(r2, textvariable=self.cat_var, values=["Board Examinations", "Public Holidays", "Academic Deadlines", "Results", "School Events"], state="readonly", width=18).pack(side="left", padx=2)
        ttk.Combobox(r2, textvariable=self.grade_var, values=["All", "Grade 10 / SEE", "Grade 11", "Grade 12", "Grades 6–10"], state="readonly", width=14).pack(side="left", padx=2)
        ttk.Combobox(r2, textvariable=self.ver_var, values=["official", "cross_checked", "provisional", "unverified"], state="readonly", width=13).pack(side="left", padx=2)
        ttk.Combobox(r2, textvariable=self.status_var, values=["draft", "published", "archived"], state="readonly", width=10).pack(side="left", padx=2)

        ttk.Label(right, text="Description:").pack(anchor="w")
        self.desc_text = tk.Text(right, height=8, wrap="word", font=("Segoe UI", 9))
        self.desc_text.pack(fill="both", expand=True, pady=4)

        btns = ttk.Frame(right); btns.pack(fill="x")
        ttk.Button(btns, text="New Event", command=self._new_event).pack(side="left")
        ttk.Button(btns, text="Save Event to D1", style="Publish.TButton", command=self.save_d1).pack(side="right")

        if self.admin_client.connected:
            self.refresh()

    def _convert_ad(self):
        try:
            conv = self.date_converter("AD", self.ad_var.get())
            self.bs_var.set(conv["dateBS"])
        except Exception as exc:
            messagebox.showerror("Date conversion failed", str(exc), parent=self)

    def _new_event(self):
        self.selected_event = None
        self.title_var.set(""); self.ad_var.set(""); self.bs_var.set(""); self.desc_text.delete("1.0", "end")
        self.status_var.set("draft")

    def refresh(self):
        if not self.admin_client.connected and not prompt_admin_token(self, self.admin_client):
            return
        try:
            self.events = self.admin_client.list_calendar_events()
            self.tree.delete(*self.tree.get_children())
            for idx, ev in enumerate(self.events):
                self.tree.insert("", "end", iid=str(idx), text=ev.get("title", ""), values=(ev.get("dateIso", ""), ev.get("category", ""), ev.get("status", "")))
        except Exception as exc:
            messagebox.showerror("Calendar fetch failed", str(exc), parent=self)

    def _on_select(self, _e=None):
        sel = self.tree.selection()
        if not sel:
            return
        ev = self.events[int(sel[0])]
        self.selected_event = ev
        self.title_var.set(ev.get("title", ""))
        self.ad_var.set(ev.get("dateIso", ""))
        self.bs_var.set(ev.get("dateBS", ""))
        self.cat_var.set(ev.get("category", "Board Examinations"))
        self.grade_var.set(ev.get("applicableGrade", "All"))
        self.ver_var.set(ev.get("verificationStatus", "official"))
        self.status_var.set(ev.get("status", "draft"))
        self.desc_text.delete("1.0", "end"); self.desc_text.insert("1.0", ev.get("description", ""))

    def save_d1(self):
        if not self.admin_client.connected and not prompt_admin_token(self, self.admin_client):
            return
        payload = {
            "id": self.selected_event.get("id") if self.selected_event else None,
            "version": int(self.selected_event.get("version") or 1) if self.selected_event else None,
            "title": self.title_var.get().strip(),
            "description": self.desc_text.get("1.0", "end").strip(),
            "category": self.cat_var.get(),
            "dateIso": self.ad_var.get().strip(),
            "dateBS": self.bs_var.get().strip(),
            "applicableGrade": self.grade_var.get(),
            "scope": self.scope_var.get(),
            "officialSource": "NEB Notes Nepal",
            "verificationStatus": self.ver_var.get(),
            "status": self.status_var.get(),
        }
        try:
            self.admin_client.save_calendar_event(payload)
            messagebox.showinfo("Saved to D1", "Calendar event saved via /api/admin/calendar-events.", parent=self)
            self.refresh()
        except Exception as exc:
            messagebox.showerror("Calendar save failed", str(exc), parent=self)
