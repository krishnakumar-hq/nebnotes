"""Modern light-theme workspace panels and Ordered-Block Editor for NEB Notes Python Studio."""
from __future__ import annotations

import json
import tkinter as tk
from pathlib import Path
from tkinter import filedialog, messagebox, simpledialog, ttk
from typing import Any, Callable

from .block_model import (
    BLOCK_LABELS,
    BLOCK_TYPES,
    block_summary,
    blocks_to_markdown,
    duplicate_block,
    is_local_file_path,
    markdown_to_blocks,
    move_block,
    new_block,
    reorder_block,
    stage_block_media,
)
from .diagnostics import auto_repair_issues, run_full_diagnostics
from .importers import (
    compress_image_preserving_gif,
    import_docx,
    import_pdf,
    import_pptx,
)
from .manifest_client import check_live_website, load_local_manifest, refresh_website_structure
from .mcq_importer import parse_mcq_text
from .studio_updater import backup_studio_and_drafts, check_for_studio_updates, read_installed_version


_TtkFrame = getattr(ttk, "Frame", object)


class OrderedBlockEditor(_TtkFrame):
    """Visual ordered-block editor supporting all 15 block types, drag-and-drop, and Markdown sync."""

    def __init__(
        self,
        master: tk.Misc,
        *,
        on_blocks_changed: Callable[[list[dict[str, Any]]], None] | None = None,
        extracted_media_dir: Path | None = None,
        repo_root: Path | None = None,
    ):
        super().__init__(master)
        self.blocks: list[dict[str, Any]] = []
        self.selected_index: int = -1
        self._drag_start_idx: int | None = None
        self.on_blocks_changed = on_blocks_changed
        self.extracted_media_dir = extracted_media_dir
        self.repo_root = repo_root

        # Top bar: Add block + Document Importers
        top = ttk.Frame(self)
        top.pack(fill="x", pady=(0, 6))
        ttk.Label(top, text="Add block:", font=("Segoe UI", 9, "bold")).pack(side="left")
        self.add_type_var = tk.StringVar(value=BLOCK_TYPES[1][1])
        self._label_to_key = {label: key for key, label in BLOCK_TYPES}
        add_cb = ttk.Combobox(
            top,
            textvariable=self.add_type_var,
            values=[label for _, label in BLOCK_TYPES],
            state="readonly",
            width=22,
        )
        add_cb.pack(side="left", padx=4)
        ttk.Button(top, text="+ Add Block", command=self._add_selected_block).pack(side="left", padx=2)
        ttk.Separator(top, orient="vertical").pack(side="left", fill="y", padx=6)
        ttk.Button(top, text="Import PDF…", command=self._import_pdf).pack(side="left", padx=2)
        ttk.Button(top, text="Import PPTX…", command=self._import_pptx).pack(side="left", padx=2)
        ttk.Button(top, text="Import DOCX…", command=self._import_docx).pack(side="left", padx=2)
        ttk.Label(
            self,
            text=(
                "Each row is one item in student reading order. Paragraph / Text means Markdown prose "
                "with inline math such as $v=f\\lambda$. Equation means a standalone LaTeX formula. "
                "Select a row, then Add Block to insert after it; drag rows or use Up / Down to reorder. "
                "Prefer typing normally? Use the Markdown + LaTeX Source tab instead."
            ),
            foreground="#475569", wraplength=1050, justify="left",
        ).pack(fill="x", pady=(0, 7))

        # Split pane: Left = Ordered block list, Right = Block detail editor
        paned = ttk.Panedwindow(self, orient="horizontal")
        paned.pack(fill="both", expand=True)

        left = ttk.Frame(paned, padding=(0, 0, 6, 0))
        right = ttk.LabelFrame(paned, text="Selected Block Details", padding=8)
        paned.add(left, weight=2)
        paned.add(right, weight=3)

        self.listbox = tk.Listbox(
            left,
            font=("Segoe UI", 9),
            activestyle="none",
            selectbackground="#176B3A",
            selectforeground="#FFFFFF",
            bg="#FFFFFF",
            fg="#1D1D1F",
            relief="solid",
            bd=1,
        )
        self.listbox.pack(fill="both", expand=True)
        self.listbox.bind("<<ListboxSelect>>", lambda _e: self._on_select())
        self.listbox.bind("<Button-1>", self._on_drag_start)
        self.listbox.bind("<B1-Motion>", self._on_drag_motion)
        self.listbox.bind("<ButtonRelease-1>", self._on_drag_end)

        ctrl = ttk.Frame(left)
        ctrl.pack(fill="x", pady=(6, 0))
        ttk.Button(ctrl, text="↑ Up", width=7, command=lambda: self._move(-1)).pack(side="left", padx=2)
        ttk.Button(ctrl, text="↓ Down", width=7, command=lambda: self._move(1)).pack(side="left", padx=2)
        ttk.Button(ctrl, text="Duplicate", width=9, command=self._duplicate).pack(side="left", padx=2)
        ttk.Button(ctrl, text="Delete", width=8, command=self._delete).pack(side="right", padx=2)

        self.detail_container = right
        self.detail_empty_lbl = ttk.Label(
            right,
            text="Select a block on the left to edit it, or click '+ Add Block' to start.",
            foreground="#6E6E73",
            wraplength=360,
        )
        self.detail_empty_lbl.pack(anchor="w", pady=10)
        self._detail_widgets: list[tk.Widget] = []
        self._apply_callback: Callable[[], None] | None = None

    def set_blocks(self, blocks: list[dict[str, Any]], notify: bool = False) -> None:
        self.blocks = [dict(b) for b in blocks]
        self.selected_index = 0 if self.blocks else -1
        self._refresh_list()
        self._render_detail()
        if notify and self.on_blocks_changed:
            self.on_blocks_changed(self.blocks)

    def load_from_markdown(self, markdown: str) -> None:
        self.set_blocks(markdown_to_blocks(markdown), notify=False)

    def to_markdown(self) -> str:
        return blocks_to_markdown(self.blocks)

    def _notify(self) -> None:
        if self.on_blocks_changed:
            self.on_blocks_changed(self.blocks)

    def _refresh_list(self) -> None:
        self.listbox.delete(0, "end")
        for idx, blk in enumerate(self.blocks, start=1):
            self.listbox.insert("end", f"{idx}. {block_summary(blk)}")
        if 0 <= self.selected_index < len(self.blocks):
            self.listbox.selection_clear(0, "end")
            self.listbox.selection_set(self.selected_index)
            self.listbox.see(self.selected_index)

    def _on_select(self) -> None:
        sel = self.listbox.curselection()
        if not sel:
            return
        idx = int(sel[0])
        if idx != self.selected_index:
            self._commit_current_detail(silent=True)
            self.selected_index = idx
            self._render_detail()

    def _on_drag_start(self, event: tk.Event) -> None:
        self._drag_start_idx = self.listbox.nearest(event.y)

    def _on_drag_motion(self, event: tk.Event) -> None:
        if self._drag_start_idx is None or not self.blocks:
            return
        target = self.listbox.nearest(event.y)
        if 0 <= target < len(self.blocks) and target != self._drag_start_idx:
            self._commit_current_detail(silent=True)
            self.blocks = reorder_block(self.blocks, self._drag_start_idx, target)
            self._drag_start_idx = target
            self.selected_index = target
            self._refresh_list()
            self._notify()

    def _on_drag_end(self, _event: tk.Event) -> None:
        self._drag_start_idx = None

    def _add_selected_block(self) -> None:
        self._commit_current_detail(silent=True)
        btype = self._label_to_key.get(self.add_type_var.get(), "paragraph")
        blk = new_block(btype)
        insert_at = self.selected_index + 1 if 0 <= self.selected_index < len(self.blocks) else len(self.blocks)
        self.blocks.insert(insert_at, blk)
        self.selected_index = insert_at
        self._refresh_list()
        self._render_detail()
        self._notify()

    def _move(self, delta: int) -> None:
        if not (0 <= self.selected_index < len(self.blocks)):
            return
        self._commit_current_detail(silent=True)
        self.blocks, self.selected_index = move_block(self.blocks, self.selected_index, delta)
        self._refresh_list()
        self._render_detail()
        self._notify()

    def _duplicate(self) -> None:
        if not (0 <= self.selected_index < len(self.blocks)):
            return
        self._commit_current_detail(silent=True)
        self.blocks, self.selected_index = duplicate_block(self.blocks, self.selected_index)
        self._refresh_list()
        self._render_detail()
        self._notify()

    def _delete(self) -> None:
        if not (0 <= self.selected_index < len(self.blocks)):
            return
        summary = block_summary(self.blocks[self.selected_index])
        if not messagebox.askyesno("Confirm Delete Block", f"Delete this block?\n\n{summary}", parent=self):
            return
        self.blocks.pop(self.selected_index)
        if self.selected_index >= len(self.blocks):
            self.selected_index = len(self.blocks) - 1
        self._refresh_list()
        self._render_detail()
        self._notify()

    def _commit_current_detail(self, silent: bool = False) -> None:
        if self._apply_callback is not None:
            self._apply_callback()
            if not silent:
                self._refresh_list()
                self._notify()

    def _clear_detail(self) -> None:
        for w in self._detail_widgets:
            w.destroy()
        self._detail_widgets.clear()
        self._apply_callback = None

    def _render_detail(self) -> None:
        self._clear_detail()
        if not (0 <= self.selected_index < len(self.blocks)):
            self.detail_empty_lbl.pack(anchor="w", pady=10)
            return
        self.detail_empty_lbl.pack_forget()
        blk = self.blocks[self.selected_index]
        btype = blk.get("type", "paragraph")

        hdr = ttk.Label(self.detail_container, text=f"Block {self.selected_index + 1}: {BLOCK_LABELS.get(btype, btype)}", font=("Segoe UI", 10, "bold"), foreground="#176B3A")
        hdr.pack(anchor="w", pady=(0, 6))
        self._detail_widgets.append(hdr)

        def add_entry(label_text: str, initial: str = "") -> tk.StringVar:
            row = ttk.Frame(self.detail_container)
            row.pack(fill="x", pady=2)
            ttk.Label(row, text=label_text, width=16).pack(side="left")
            var = tk.StringVar(value=initial)
            ent = ttk.Entry(row, textvariable=var)
            ent.pack(side="left", fill="x", expand=True)
            self._detail_widgets.append(row)
            return var

        def add_text(label_text: str, initial: str = "", height: int = 8) -> tk.Text:
            lbl = ttk.Label(self.detail_container, text=label_text)
            lbl.pack(anchor="w", pady=(4, 2))
            txt = tk.Text(self.detail_container, height=height, wrap="word", font=("Segoe UI", 9), padx=6, pady=6)
            txt.insert("1.0", initial)
            txt.pack(fill="both", expand=True, pady=(0, 4))
            self._detail_widgets.extend([lbl, txt])
            return txt

        if btype == "heading":
            lvl_var = tk.StringVar(value=str(blk.get("level", 2)))
            row = ttk.Frame(self.detail_container)
            row.pack(fill="x", pady=2)
            ttk.Label(row, text="Heading level", width=16).pack(side="left")
            ttk.Combobox(row, textvariable=lvl_var, values=["1", "2", "3", "4", "5", "6"], state="readonly", width=6).pack(side="left")
            self._detail_widgets.append(row)
            text_var = add_entry("Heading text", str(blk.get("text", "")))

            def apply():
                blk["level"] = int(lvl_var.get() or 2)
                blk["text"] = text_var.get()
            self._apply_callback = apply

        elif btype == "paragraph":
            txt = add_text("Paragraph (Markdown + inline $...$ supported)", str(blk.get("text", "")), height=10)

            def apply():
                blk["text"] = txt.get("1.0", "end-1c")
            self._apply_callback = apply

        elif btype == "equation":
            txt = add_text("LaTeX Equation (rendered inside $$...$$)", str(blk.get("latex", "")), height=6)
            cap_var = add_entry("Caption (optional)", str(blk.get("caption", "")))

            def apply():
                blk["latex"] = txt.get("1.0", "end-1c").strip()
                blk["caption"] = cap_var.get().strip()
            self._apply_callback = apply

        elif btype == "list":
            ord_var = tk.BooleanVar(value=bool(blk.get("ordered", False)))
            chk = ttk.Checkbutton(self.detail_container, text="Numbered list (ordered)", variable=ord_var)
            chk.pack(anchor="w", pady=2)
            self._detail_widgets.append(chk)
            txt = add_text("List items (one per line)", "\n".join(blk.get("items") or []), height=8)

            def apply():
                blk["ordered"] = bool(ord_var.get())
                blk["items"] = [line.strip() for line in txt.get("1.0", "end-1c").splitlines() if line.strip()]
            self._apply_callback = apply

        elif btype == "table":
            h_var = add_entry("Columns (comma-sep)", ", ".join(blk.get("headers") or ["Column 1", "Column 2"]))
            rows_str = "\n".join(" | ".join(r) for r in (blk.get("rows") or []))
            txt = add_text("Rows (one row per line, cells separated by | )", rows_str, height=7)
            cap_var = add_entry("Caption (optional)", str(blk.get("caption", "")))

            def apply():
                blk["headers"] = [c.strip() for c in h_var.get().split(",") if c.strip()] or ["Column 1"]
                blk["rows"] = [[c.strip() for c in line.split("|")] for line in txt.get("1.0", "end-1c").splitlines() if line.strip()]
                blk["caption"] = cap_var.get().strip()
            self._apply_callback = apply

        elif btype in ("image", "diagram"):
            src_var = add_entry("File path or URL", str(blk.get("src", "")))
            cap_var = add_entry("Caption", str(blk.get("caption", "")))
            alt_var = add_entry("Alt text (accessibility)", str(blk.get("alt", "")))
            diag_txt = add_text("Mermaid / Diagram code (optional)", str(blk.get("diagramCode", "")), height=5) if btype == "diagram" else None

            def browse_img():
                p = filedialog.askopenfilename(
                    parent=self,
                    title="Select Image",
                    filetypes=[("Images", "*.png *.jpg *.jpeg *.webp *.gif *.svg")],
                )
                if p:
                    src_var.set(p)
                    if not alt_var.get().strip():
                        alt_var.set(Path(p).stem.replace("-", " ").replace("_", " "))

            brow = ttk.Button(self.detail_container, text="Browse Image File…", command=browse_img)
            brow.pack(anchor="w", pady=3)
            self._detail_widgets.append(brow)

            def apply():
                blk["src"] = src_var.get().strip()
                blk["caption"] = cap_var.get().strip()
                blk["alt"] = alt_var.get().strip()
                if diag_txt is not None:
                    blk["diagramCode"] = diag_txt.get("1.0", "end-1c").strip()
                if self.repo_root is not None and is_local_file_path(blk["src"]):
                    staged = stage_block_media([blk], repo_root=self.repo_root, target_mode="github")[0]
                    blk.update(staged)
                    src_var.set(blk["src"])
            self._apply_callback = apply

        elif btype in ("pdf", "pptx", "docx", "audio", "video"):
            src_var = add_entry("File path or URL", str(blk.get("src", "")))
            title_var = add_entry("Title", str(blk.get("title", "")))
            desc_var = add_entry("Description", str(blk.get("description", "")))

            def browse_media():
                ext_map = {
                    "pdf": [("PDF files", "*.pdf")],
                    "pptx": [("PowerPoint files", "*.pptx")],
                    "docx": [("Word documents", "*.docx")],
                    "audio": [("Audio files", "*.mp3 *.wav *.ogg *.m4a")],
                    "video": [("Video files", "*.mp4 *.webm")],
                }
                p = filedialog.askopenfilename(parent=self, title=f"Select {btype.upper()}", filetypes=ext_map.get(btype, [("All files", "*.*")]))
                if p:
                    src_var.set(p)
                    if not title_var.get().strip():
                        title_var.set(Path(p).stem)

            brow = ttk.Button(self.detail_container, text=f"Browse {btype.upper()} File…", command=browse_media)
            brow.pack(anchor="w", pady=3)
            self._detail_widgets.append(brow)

            def apply():
                blk["src"] = src_var.get().strip()
                blk["title"] = title_var.get().strip()
                blk["description"] = desc_var.get().strip()
                if self.repo_root is not None and is_local_file_path(blk["src"]):
                    staged = stage_block_media([blk], repo_root=self.repo_root, target_mode="github")[0]
                    blk.update(staged)
                    src_var.set(blk["src"])
            self._apply_callback = apply

        elif btype == "link":
            url_var = add_entry("URL (https://...)", str(blk.get("url", "")))
            title_var = add_entry("Link title", str(blk.get("title", "")))
            desc_var = add_entry("Description", str(blk.get("description", "")))

            def apply():
                blk["url"] = url_var.get().strip()
                blk["title"] = title_var.get().strip()
                blk["description"] = desc_var.get().strip()
            self._apply_callback = apply

        elif btype == "code":
            lang_var = add_entry("Language", str(blk.get("language", "python")))
            txt = add_text("Code", str(blk.get("code", "")), height=9)

            def apply():
                blk["language"] = lang_var.get().strip() or "text"
                blk["code"] = txt.get("1.0", "end-1c")
            self._apply_callback = apply

        elif btype == "callout":
            var_var = tk.StringVar(value=str(blk.get("variant", "note")))
            row = ttk.Frame(self.detail_container)
            row.pack(fill="x", pady=2)
            ttk.Label(row, text="Callout type", width=16).pack(side="left")
            ttk.Combobox(row, textvariable=var_var, values=["note", "tip", "important", "warning"], state="readonly", width=14).pack(side="left")
            self._detail_widgets.append(row)
            title_var = add_entry("Title", str(blk.get("title", "Note")))
            txt = add_text("Callout text", str(blk.get("text", "")), height=6)

            def apply():
                blk["variant"] = var_var.get()
                blk["title"] = title_var.get().strip()
                blk["text"] = txt.get("1.0", "end-1c").strip()
            self._apply_callback = apply

        btn_apply = ttk.Button(
            self.detail_container,
            text="Apply Block Changes",
            style="Publish.TButton",
            command=lambda: self._commit_current_detail(silent=False),
        )
        btn_apply.pack(anchor="e", pady=(6, 0))
        self._detail_widgets.append(btn_apply)

    def _insert_import_report(self, report) -> None:
        if not report.ok:
            messagebox.showerror("Import Failed", report.summary_text(), parent=self)
            return
        self._commit_current_detail(silent=True)
        imported_blocks = report.blocks
        if self.repo_root is not None:
            try:
                imported_blocks = stage_block_media(imported_blocks, repo_root=self.repo_root, target_mode="github")
            except Exception as exc:
                messagebox.showerror("Media Staging Failed", f"Could not stage imported media for publishing:\n{exc}", parent=self)
                return
        insert_at = self.selected_index + 1 if 0 <= self.selected_index < len(self.blocks) else len(self.blocks)
        for offset, blk in enumerate(imported_blocks):
            self.blocks.insert(insert_at + offset, blk)
        self.selected_index = insert_at
        self._refresh_list()
        self._render_detail()
        self._notify()
        messagebox.showinfo("Import Summary", report.summary_text(), parent=self)

    def _import_pdf(self) -> None:
        p = filedialog.askopenfilename(parent=self, title="Select PDF to Import", filetypes=[("PDF files", "*.pdf")])
        if p:
            self._insert_import_report(import_pdf(Path(p)))

    def _import_pptx(self) -> None:
        p = filedialog.askopenfilename(parent=self, title="Select PowerPoint (.pptx)", filetypes=[("PowerPoint", "*.pptx")])
        if p:
            self._insert_import_report(import_pptx(Path(p), media_out_dir=self.extracted_media_dir))

    def _import_docx(self) -> None:
        p = filedialog.askopenfilename(parent=self, title="Select Word Document (.docx)", filetypes=[("Word Document", "*.docx")])
        if p:
            self._insert_import_report(import_docx(Path(p), media_out_dir=self.extracted_media_dir))


class HomePanel(_TtkFrame):
    """Non-programmer Home screen showing real project, sync, draft, and update status."""

    def __init__(
        self,
        master: tk.Misc,
        *,
        on_navigate: Callable[[str], None],
        on_run_health_check: Callable[[], None],
    ):
        super().__init__(master, padding=16)
        self.on_navigate = on_navigate
        self.on_run_health_check = on_run_health_check

        hdr = ttk.Frame(self)
        hdr.pack(fill="x", pady=(0, 12))
        ttk.Label(hdr, text="Home — Project Overview", font=("Segoe UI", 17, "bold"), foreground="#1D1D1F").pack(side="left")
        ttk.Button(hdr, text="Run Full Health Check", style="Publish.TButton", command=self.on_run_health_check).pack(side="right")

        self.status_vars: dict[str, tk.StringVar] = {}
        grid = ttk.LabelFrame(self, text="Live Project & Publishing Status (Verified Only)", padding=12)
        grid.pack(fill="x", pady=(0, 12))

        rows = [
            ("studio_version", "Studio Version"),
            ("github", "GitHub Repository"),
            ("website", "Live Website"),
            ("structure", "Website Structure"),
            ("unsaved", "Local Changes"),
            ("drafts", "Drafts Awaiting Publication"),
            ("updates", "Studio Updates"),
            ("failures", "Failed Operations"),
        ]
        for idx, (key, label) in enumerate(rows):
            r = ttk.Frame(grid)
            r.pack(fill="x", pady=3)
            ttk.Label(r, text=f"{label}:", width=28, font=("Segoe UI", 9, "bold")).pack(side="left")
            var = tk.StringVar(value="Checking…")
            self.status_vars[key] = var
            ttk.Label(r, textvariable=var, foreground="#334155").pack(side="left", fill="x", expand=True)

        quick = ttk.LabelFrame(self, text="Quick Actions", padding=12)
        quick.pack(fill="x", pady=(0, 12))
        for label, target in [
            ("Edit Study Content", "study"),
            ("Manage MCQs & Questions", "mcqs"),
            ("Publish Notice / Calendar Event", "notices"),
            ("Open Media Library", "media"),
            ("Preview Website", "preview"),
            ("Publish & Push Changes", "publish"),
        ]:
            ttk.Button(quick, text=label, command=lambda t=target: self.on_navigate(t)).pack(side="left", padx=4, pady=4)

        hist_frame = ttk.LabelFrame(self, text="Recent Publishing Activity", padding=10)
        hist_frame.pack(fill="both", expand=True)
        self.activity_list = tk.Listbox(hist_frame, font=("Segoe UI", 9), bg="#FFFFFF", fg="#1D1D1F")
        self.activity_list.pack(fill="both", expand=True)

    def refresh(self, info: dict[str, Any]) -> None:
        for k, var in self.status_vars.items():
            if k in info:
                var.set(str(info[k]))
        self.activity_list.delete(0, "end")
        for line in info.get("recent_activity") or ["No publishing activity recorded yet."]:
            self.activity_list.insert("end", line)


class DiagnosticsPanel(_TtkFrame):
    """Diagnostics & safe auto-repair workspace."""

    def __init__(
        self,
        master: tk.Misc,
        *,
        repo: Path,
        studio_dir: Path,
        get_draft_root: Callable[[], Path],
        get_website_url: Callable[[], str],
        is_admin_connected: Callable[[], bool],
        is_github_connected: Callable[[], bool],
        history_file: Path,
    ):
        super().__init__(master, padding=16)
        self.repo = repo
        self.studio_dir = studio_dir
        self.get_draft_root = get_draft_root
        self.get_website_url = get_website_url
        self.is_admin_connected = is_admin_connected
        self.is_github_connected = is_github_connected
        self.history_file = history_file

        hdr = ttk.Frame(self)
        hdr.pack(fill="x", pady=(0, 10))
        ttk.Label(hdr, text="Diagnostics & Health Check", font=("Segoe UI", 16, "bold")).pack(side="left")
        ttk.Button(hdr, text="Auto-Repair (With Backup)", command=self._auto_repair).pack(side="right", padx=4)
        ttk.Button(hdr, text="Run All Checks", style="Publish.TButton", command=self.run_checks).pack(side="right", padx=4)

        self.summary_var = tk.StringVar(value="Click 'Run All Checks' to verify connections, dependencies, and content integrity.")
        ttk.Label(self, textvariable=self.summary_var, foreground="#334155").pack(anchor="w", pady=(0, 8))

        self.tree = ttk.Treeview(self, columns=("status", "detail", "fix"), show="tree headings", height=12)
        self.tree.heading("#0", text="Check")
        self.tree.heading("status", text="Status")
        self.tree.heading("detail", text="Details")
        self.tree.heading("fix", text="Repair Suggestion")
        self.tree.column("#0", width=190)
        self.tree.column("status", width=80)
        self.tree.column("detail", width=310)
        self.tree.column("fix", width=250)
        self.tree.pack(fill="both", expand=True)

    def run_checks(self) -> None:
        report = run_full_diagnostics(
            repo=self.repo,
            studio_dir=self.studio_dir,
            draft_root=self.get_draft_root(),
            website_url=self.get_website_url(),
            admin_connected=self.is_admin_connected(),
            github_connected=self.is_github_connected(),
            history_file=self.history_file,
        )
        self.tree.delete(*self.tree.get_children())
        for chk in report.checks:
            self.tree.insert(
                "",
                "end",
                text=chk.title,
                values=("PASS" if chk.ok else "ATTENTION", chk.detail, chk.fix_hint or "-"),
            )
        self.summary_var.set(f"Checked at {report.checked_at}: {report.passed_count} passed, {report.failed_count} need attention.")

    def _auto_repair(self) -> None:
        actions = auto_repair_issues(self.repo, self.studio_dir, self.get_draft_root())
        messagebox.showinfo("Auto-Repair Complete", "\n".join(actions), parent=self)
        self.run_checks()


class SettingsUpdatesPanel(_TtkFrame):
    """Settings, Website Structure Refresh, and distinct Studio Update Checker."""

    def __init__(
        self,
        master: tk.Misc,
        *,
        repo: Path,
        studio_dir: Path,
        get_draft_root: Callable[[], Path],
        on_open_legacy_settings: Callable[[], None],
        on_structure_refreshed: Callable[[], None],
    ):
        super().__init__(master, padding=16)
        self.repo = repo
        self.studio_dir = studio_dir
        self.get_draft_root = get_draft_root
        self.on_open_legacy_settings = on_open_legacy_settings
        self.on_structure_refreshed = on_structure_refreshed

        ttk.Label(self, text="Settings and Updates", font=("Segoe UI", 17, "bold")).pack(anchor="w", pady=(0, 12))

        # Section A: Refresh Website Structure
        f1 = ttk.LabelFrame(self, text="A. Website Structure Synchronization", padding=12)
        f1.pack(fill="x", pady=(0, 12))
        ttk.Label(
            f1,
            text="Updates grades, streams, subjects, chapters, CSIT courses, theme tokens, and media rules from the website registries.",
            wraplength=760,
        ).pack(anchor="w", pady=(0, 6))
        self.struct_var = tk.StringVar(value="")
        self._load_manifest_summary()
        ttk.Label(f1, textvariable=self.struct_var, foreground="#176B3A", font=("Segoe UI", 9, "bold")).pack(anchor="w", pady=(0, 6))
        ttk.Button(f1, text="Refresh Website Structure", style="Publish.TButton", command=self._refresh_structure).pack(anchor="w")

        # Section B: Check for Studio Updates
        f2 = ttk.LabelFrame(self, text="B. Python Studio Application Updates", padding=12)
        f2.pack(fill="x", pady=(0, 12))
        installed = read_installed_version(self.studio_dir)
        ttk.Label(f2, text=f"Installed Studio Version: {installed}", font=("Segoe UI", 9, "bold")).pack(anchor="w", pady=(0, 4))
        self.update_var = tk.StringVar(value="Checks the trusted NEB Notes GitHub repository without touching your drafts or settings.")
        ttk.Label(f2, textvariable=self.update_var, wraplength=760, foreground="#334155").pack(anchor="w", pady=(0, 6))
        btn_row = ttk.Frame(f2)
        btn_row.pack(anchor="w")
        ttk.Button(btn_row, text="Check for Updates", command=self._check_updates).pack(side="left", padx=(0, 6))
        ttk.Button(btn_row, text="Backup Studio & Drafts Now", command=self._backup_now).pack(side="left")

        # Section C: Connections & Paths
        f3 = ttk.LabelFrame(self, text="C. Connections, Tokens & Draft Folder", padding=12)
        f3.pack(fill="x")
        ttk.Label(f3, text="Configure your GitHub token, Website Admin token, Website URL, and local drafts folder.").pack(anchor="w", pady=(0, 6))
        ttk.Button(f3, text="Open Connection & Account Settings…", command=self.on_open_legacy_settings).pack(anchor="w")

    def _load_manifest_summary(self) -> None:
        m = load_local_manifest(self.repo)
        if m:
            self.struct_var.set(
                f"Manifest v{m.get('manifestVersion', 2)} ({m.get('schemaVersion', '')}) — "
                f"{len(m.get('subjects', []))} subjects, {len(m.get('chapters', []))} chapters, "
                f"{len(m.get('bachelorCourses', []))} CSIT courses."
            )
        else:
            self.struct_var.set("Website structure manifest not yet generated.")

    def _refresh_structure(self) -> None:
        res = refresh_website_structure(self.repo)
        if res.ok:
            self._load_manifest_summary()
            self.on_structure_refreshed()
            messagebox.showinfo(
                "Website Structure Refreshed",
                f"Synchronized {res.subject_count} subjects, {res.chapter_count} chapters, and {res.bachelor_course_count} CSIT courses.",
                parent=self,
            )
        else:
            messagebox.showerror("Refresh Failed", res.error, parent=self)

    def _check_updates(self) -> None:
        res = check_for_studio_updates(self.studio_dir)
        if not res.ok:
            self.update_var.set(res.error)
            messagebox.showwarning("Update Check", res.error, parent=self)
            return
        if res.update_available:
            msg = f"Update available: {res.available_version} (installed: {res.installed_version}).\nRecent changes:\n" + "\n".join(res.recent_changes)
        else:
            msg = f"You are up to date (version {res.installed_version})."
        self.update_var.set(msg.splitlines()[0])
        messagebox.showinfo("Studio Updates", msg, parent=self)

    def _backup_now(self) -> None:
        bdir = backup_studio_and_drafts(self.studio_dir, self.get_draft_root())
        messagebox.showinfo("Backup Created", f"Created safety backup at:\n{bdir}", parent=self)
