#!/usr/bin/env python3
"""NEB Notes Nepal local CSIT content editor. Standard-library only; no AI."""
from __future__ import annotations
import hashlib, json, os, re, shutil, subprocess, tkinter as tk, uuid
import xml.etree.ElementTree as ET
from datetime import datetime, timezone
from pathlib import Path
from tkinter import ttk, filedialog, messagebox

ROOT = Path(__file__).resolve().parents[1]
COURSE_FILES = [ROOT / "shared/data/bachelors/csitCoursesSem1to4.ts", ROOT / "shared/data/bachelors/csitCoursesSem5to6.ts", ROOT / "shared/data/bachelors/csitCoursesSem7to8.ts"]
CONTENT = Path("shared/data/bachelors/editor-content")
PUBLIC_INDEX = Path("shared/data/bachelors/editorGeneratedPublic.ts")
PROTECTED_INDEX = Path("shared/data/bachelors/editorGeneratedProtected.ts")
TYPES = [("notes", "Notes & Concepts"), ("solved_questions", "Solved Questions / Worked Examples"), ("textbook_questions", "Textbook Questions"), ("mcqs", "MCQ Practice"), ("important_questions", "Important Questions"), ("past_questions", "Previous Examination Questions"), ("assignments", "Assignments"), ("practical_lab", "Practical & Lab Work"), ("resources", "Additional Learning Resources")]
TYPE_BY_LABEL = {label: key for key, label in TYPES}
IMAGE_EXTS = {".png", ".jpg", ".jpeg", ".webp", ".svg"}


def strip_trailing_commas(src: str) -> str:
    out, quoted, quote, escaped, i = [], False, "", False, 0
    while i < len(src):
        ch = src[i]
        if quoted:
            out.append(ch)
            if escaped: escaped = False
            elif ch == "\\": escaped = True
            elif ch == quote: quoted = False
            i += 1; continue
        if ch in "\"'": quoted, quote = True, ch; out.append(ch); i += 1; continue
        if ch == ",":
            j = i + 1
            while j < len(src) and src[j].isspace(): j += 1
            if j < len(src) and src[j] in "]}": i += 1; continue
        out.append(ch); i += 1
    return "".join(out)


def load_courses() -> list[dict]:
    rows = []
    for path in COURSE_FILES:
        source = path.read_text(encoding="utf-8-sig")
        match = re.search(r"=\s*(\[.*\])\s*;\s*$", source, re.S)
        if not match: raise RuntimeError(f"Could not parse course catalogue: {path}")
        data = json.loads(strip_trailing_commas(match.group(1)))
        if not isinstance(data, list): raise RuntimeError(f"Unexpected course catalogue in {path}")
        rows.extend(data)
    return sorted(rows, key=lambda c: (c.get("semesterNumber", 99), c.get("courseCode", "")))


def git(*args: str, check: bool = True):
    result = subprocess.run(["git", *args], cwd=ROOT, text=True, encoding="utf-8", errors="replace", capture_output=True)
    if check and result.returncode: raise RuntimeError((result.stderr or result.stdout).strip() or "Git command failed")
    return result


def validate_image(path: Path) -> None:
    ext, raw = path.suffix.lower(), path.read_bytes()
    if ext not in IMAGE_EXTS: raise ValueError("Use PNG, JPG/JPEG, WebP or SVG figures.")
    if not raw or len(raw) > 5 * 1024 * 1024: raise ValueError("Each figure must be no larger than 5 MB.")
    if ext == ".png" and not raw.startswith(b"\x89PNG\r\n\x1a\n"): raise ValueError("Invalid PNG file.")
    if ext in (".jpg", ".jpeg") and not raw.startswith(b"\xff\xd8\xff"): raise ValueError("Invalid JPEG file.")
    if ext == ".webp" and not (raw.startswith(b"RIFF") and raw[8:12] == b"WEBP"): raise ValueError("Invalid WebP file.")
    if ext == ".svg":
        if b"<!DOCTYPE" in raw.upper() or b"<!ENTITY" in raw.upper(): raise ValueError("SVG DOCTYPE/entity declarations are blocked.")
        root = ET.fromstring(raw)
        if root.tag.rsplit("}", 1)[-1].lower() != "svg": raise ValueError("Invalid SVG document.")
        blocked = {"script", "foreignobject", "iframe", "object", "embed"}
        for node in root.iter():
            if node.tag.rsplit("}", 1)[-1].lower() in blocked: raise ValueError("SVG contains an unsafe element.")
            vals = [str(v).lower() for v in node.attrib.values()] + [node.text.lower() if node.text else ""]
            for value in vals:
                if "javascript:" in value or "data:" in value or "http://" in value or "https://" in value or "@import" in value or "url(" in value and not re.search(r"url\(\s*#[\w.:-]+\s*\)", value):
                    raise ValueError("SVG event handlers or external/executable references are blocked.")
            if any(k.rsplit("}", 1)[-1].lower().startswith("on") for k in node.attrib): raise ValueError("SVG event handlers are blocked.")


def save_json(path: Path, data: dict) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    temp = path.with_suffix(path.suffix + ".tmp")
    temp.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    temp.replace(path)


def image_refs(data: dict) -> set[str]:
    texts = [data.get("content", "")]
    for q in data.get("questions", []): texts.extend([q.get("question", ""), q.get("answer", "")])
    return {ref for text in texts for ref in re.findall(r"!\[[^\]]*\]\((/images/csit/[^)\s]+)\)", text)}


class WrittenDialog(tk.Toplevel):
    def __init__(self, parent, initial=None, add_figure=None):
        super().__init__(parent); self.title("Question and Complete Answer"); self.geometry("720x620"); self.minsize(600, 500); self.transient(parent); self.grab_set()
        initial = initial or {}; self.result = None; box = ttk.Frame(self, padding=12); box.pack(fill="both", expand=True)
        ttk.Label(box, text="Question", font=("Segoe UI", 10, "bold")).pack(anchor="w")
        self.q = tk.Text(box, height=5, wrap="word", font=("Segoe UI", 10)); self.q.pack(fill="x", pady=4); self.q.insert("1.0", initial.get("question", ""))
        row = ttk.Frame(box); row.pack(fill="x", pady=4); ttk.Label(row, text="Marks (optional)").pack(side="left")
        self.marks = ttk.Entry(row, width=10); self.marks.pack(side="left", padx=8)
        if initial.get("marks") is not None: self.marks.insert(0, str(initial["marks"]))
        ttk.Label(box, text="Complete answer / worked solution", font=("Segoe UI", 10, "bold")).pack(anchor="w")
        self.a = tk.Text(box, height=14, wrap="word", font=("Segoe UI", 10)); self.a.pack(fill="both", expand=True, pady=4); self.a.insert("1.0", initial.get("answer", ""))
        if add_figure:
            r = ttk.Frame(box); r.pack(fill="x"); ttk.Button(r, text="Add figure to question", command=lambda: add_figure(self.q)).pack(side="left"); ttk.Button(r, text="Add figure to answer", command=lambda: add_figure(self.a)).pack(side="left", padx=6)
        r = ttk.Frame(box); r.pack(fill="x", pady=8); ttk.Button(r, text="Cancel", command=self.destroy).pack(side="right"); ttk.Button(r, text="Save question", command=self.save).pack(side="right", padx=6)
    def save(self):
        q, a, marks = self.q.get("1.0", "end-1c").strip(), self.a.get("1.0", "end-1c").strip(), self.marks.get().strip()
        if not q or not a: messagebox.showerror("Incomplete", "Enter both the question and its complete answer.", parent=self); return
        data = {"question": q, "answer": a}
        if marks:
            try:
                n = float(marks)
                if n <= 0: raise ValueError
                data["marks"] = int(n) if n.is_integer() else n
            except ValueError: messagebox.showerror("Invalid marks", "Marks must be a positive number.", parent=self); return
        self.result = data; self.destroy()


class McqDialog(tk.Toplevel):
    def __init__(self, parent, initial=None, add_figure=None):
        super().__init__(parent); self.title("Individual MCQ Editor"); self.geometry("720x680"); self.minsize(620, 560); self.transient(parent); self.grab_set()
        initial = initial or {}; self.result = None; box = ttk.Frame(self, padding=12); box.pack(fill="both", expand=True)
        ttk.Label(box, text="MCQ question", font=("Segoe UI", 10, "bold")).pack(anchor="w")
        self.q = tk.Text(box, height=5, wrap="word", font=("Segoe UI", 10)); self.q.pack(fill="x", pady=4); self.q.insert("1.0", initial.get("question", ""))
        ttk.Label(box, text="Four options (A–D)", font=("Segoe UI", 10, "bold")).pack(anchor="w")
        opts = initial.get("options", ["", "", "", ""]); self.opts = []
        for i, letter in enumerate("ABCD"):
            r = ttk.Frame(box); r.pack(fill="x", pady=3); ttk.Label(r, text=letter + ".", width=3).pack(side="left")
            var = tk.StringVar(value=opts[i] if i < len(opts) else ""); ttk.Entry(r, textvariable=var).pack(side="left", fill="x", expand=True); self.opts.append(var)
        ttk.Label(box, text="Correct option", font=("Segoe UI", 10, "bold")).pack(anchor="w", pady=(8, 2))
        idx = initial.get("correctIndex"); self.correct = tk.StringVar(value="ABCD"[idx] if isinstance(idx, int) and 0 <= idx < 4 else "")
        ttk.Combobox(box, textvariable=self.correct, values=list("ABCD"), state="readonly", width=8).pack(anchor="w")
        ttk.Label(box, text="Explanation shown after a student checks their answer", font=("Segoe UI", 10, "bold")).pack(anchor="w", pady=(8, 2))
        self.explain = tk.Text(box, height=9, wrap="word", font=("Segoe UI", 10)); self.explain.pack(fill="both", expand=True); self.explain.insert("1.0", initial.get("answer", ""))
        if add_figure:
            r = ttk.Frame(box); r.pack(fill="x", pady=5); ttk.Button(r, text="Add figure to question", command=lambda: add_figure(self.q)).pack(side="left"); ttk.Button(r, text="Add figure to explanation", command=lambda: add_figure(self.explain)).pack(side="left", padx=6)
        r = ttk.Frame(box); r.pack(fill="x", pady=8); ttk.Button(r, text="Cancel", command=self.destroy).pack(side="right"); ttk.Button(r, text="Save MCQ", command=self.save).pack(side="right", padx=6)
    def save(self):
        q, options, explanation = self.q.get("1.0", "end-1c").strip(), [v.get().strip() for v in self.opts], self.explain.get("1.0", "end-1c").strip()
        if not q or not all(options) or not explanation: messagebox.showerror("Incomplete MCQ", "Enter the question, all four options and a complete explanation.", parent=self); return
        if len({x.casefold() for x in options}) != 4: messagebox.showerror("Duplicate options", "All four MCQ options must be different.", parent=self); return
        if self.correct.get() not in "ABCD": messagebox.showerror("Correct option required", "Select the correct option A, B, C or D.", parent=self); return
        self.result = {"question": q, "options": options, "correctIndex": "ABCD".index(self.correct.get()), "answer": explanation}; self.destroy()


class Editor(tk.Tk):
    def __init__(self):
        super().__init__()
        if not (ROOT / ".git").exists() or not (ROOT / "web").is_dir(): raise RuntimeError("Put this file in the scripts folder of your nebnotes repository.")
        self.courses = load_courses(); self.current_file = None; self.draft_file = None; self.resource_id = "editor-" + uuid.uuid4().hex[:12]; self.questions = []; self.mcqs = []
        self.title("NEB Notes Nepal — Content Editor (No AI)"); self.geometry("1120x780"); self.minsize(900, 650); self.configure(bg="#F7F7F5")
        self.make_ui(); self.bind_all("<Control-s>", lambda event: self.save_draft()); self.sem.set("1"); self.sem_changed(); self.course.set("CSC116 — Digital Logic"); self.course_changed(); self.unit.set("Unit 1 — Binary Systems"); self.refresh_list(); self.status.set("Ready. Start with CSC116 Digital Logic, Unit 1.")
    def make_ui(self):
        st = ttk.Style(self)
        try: st.theme_use("clam")
        except tk.TclError: pass
        st.configure("TFrame", background="#F7F7F5"); st.configure("TLabel", background="#F7F7F5", foreground="#1D1D1F", font=("Segoe UI", 9)); st.configure("TLabelframe", background="white"); st.configure("TLabelframe.Label", background="#F7F7F5", font=("Segoe UI", 9, "bold")); st.configure("TButton", padding=7); st.configure("Accent.TButton", background="#2E7D32", foreground="white"); st.configure("Save.TButton", background="#2E7D32", foreground="white", padding=(14, 9), font=("Segoe UI", 10, "bold"))
        outer = ttk.Frame(self, padding=14); outer.pack(fill="both", expand=True)
        ttk.Label(outer, text="NEB Notes Nepal", font=("Segoe UI", 19, "bold")).pack(anchor="w"); ttk.Label(outer, text="Python content editor • No AI • Local drafts • Git publishing", foreground="#555").pack(anchor="w", pady=(0, 9))
        box = ttk.LabelFrame(outer, text="1. Course and unit", padding=8); box.pack(fill="x", pady=(0, 8)); r = ttk.Frame(box); r.pack(fill="x")
        ttk.Label(r, text="Semester").pack(side="left"); self.sem = tk.StringVar(); sc = ttk.Combobox(r, textvariable=self.sem, values=[str(i) for i in range(1, 9)], state="readonly", width=6); sc.pack(side="left", padx=5); sc.bind("<<ComboboxSelected>>", lambda e: self.sem_changed())
        ttk.Label(r, text="Course").pack(side="left"); self.course = tk.StringVar(); self.cb = ttk.Combobox(r, textvariable=self.course, state="readonly", width=42); self.cb.pack(side="left", padx=5); self.cb.bind("<<ComboboxSelected>>", lambda e: self.course_changed())
        ttk.Label(r, text="Unit").pack(side="left"); self.unit = tk.StringVar(); self.ub = ttk.Combobox(r, textvariable=self.unit, state="readonly"); self.ub.pack(side="left", fill="x", expand=True, padx=5); self.ub.bind("<<ComboboxSelected>>", lambda e: self.unit_changed())
        box = ttk.LabelFrame(outer, text="2. Existing materials and local drafts", padding=8); box.pack(fill="x", pady=(0, 8)); r = ttk.Frame(box); r.pack(fill="x")
        self.existing = tk.StringVar(); self.eb = ttk.Combobox(r, textvariable=self.existing, state="readonly"); self.eb.pack(side="left", fill="x", expand=True); ttk.Button(r, text="Load selected", command=self.load_selected).pack(side="left", padx=5); ttk.Button(r, text="New material", command=self.new_material).pack(side="left")
        box = ttk.LabelFrame(outer, text="3. Material information", padding=8); box.pack(fill="x", pady=(0, 8)); r = ttk.Frame(box); r.pack(fill="x")
        ttk.Label(r, text="Title").pack(side="left"); self.heading = tk.StringVar(); ttk.Entry(r, textvariable=self.heading).pack(side="left", fill="x", expand=True, padx=5)
        ttk.Label(r, text="Type").pack(side="left"); self.kind = tk.StringVar(value="Notes & Concepts"); self.kb = ttk.Combobox(r, textvariable=self.kind, values=[x[1] for x in TYPES], state="readonly", width=34); self.kb.pack(side="left", padx=5); self.kb.bind("<<ComboboxSelected>>", lambda e: self.focus_kind())
        r = ttk.Frame(box); r.pack(fill="x", pady=(5, 0)); ttk.Label(r, text="Short description").pack(side="left"); self.summary = tk.StringVar(); ttk.Entry(r, textvariable=self.summary).pack(side="left", fill="x", expand=True, padx=5)
        actions = ttk.LabelFrame(outer, text="4. Save and preview your material", padding=8); actions.pack(fill="x", pady=(0, 8)); r = ttk.Frame(actions); r.pack(fill="x")
        ttk.Button(r, text="Preview text and numbering", command=self.preview).pack(side="left"); ttk.Button(r, text="Add figure to selected editor…", command=self.add_figure).pack(side="left", padx=5); ttk.Button(r, text="Publish to website", command=self.publish).pack(side="right"); ttk.Button(r, text="SAVE DRAFT — LOCAL ONLY", style="Save.TButton", command=self.save_draft).pack(side="right", padx=5)
        self.tabs = ttk.Notebook(outer); self.tabs.pack(fill="both", expand=True); self.make_notes_tab(); self.make_questions_tab(); self.make_mcq_tab(); self.make_figures_tab()
        self.status = tk.StringVar(); ttk.Label(outer, textvariable=self.status, foreground="#286B35", wraplength=1080).pack(anchor="w", pady=(6, 0))
    def make_notes_tab(self):
        f = ttk.Frame(self.tabs, padding=9); self.tabs.add(f, text="Notes and content"); toolbar = ttk.Frame(f); toolbar.pack(fill="x", pady=(0, 5))
        for label, value in [("Heading", "\n## Heading\n"), ("Bold", "**important text**"), ("Bullet", "\n- Point\n"), ("Numbered", "\n1. First step\n2. Second step\n"), ("Equation", "\n$$\nA + B = C\n$$\n"), ("Table", "\n| Term | Meaning |\n|---|---|\n| A | Write here |\n"), ("Code/truth table", "\n" + chr(96) * 3 + "text\nWrite here\n" + chr(96) * 3 + "\n")]: ttk.Button(toolbar, text=label, command=lambda v=value: self.insert(v, self.notes)).pack(side="left", padx=2)
        ttk.Label(f, text="Write full notes, definitions, laws, formulas, examples and explanations here.").pack(anchor="w", pady=(0, 4)); self.notes = tk.Text(f, wrap="word", undo=True, font=("Segoe UI", 10), padx=9, pady=9); self.notes.pack(fill="both", expand=True)
    def make_questions_tab(self):
        f = ttk.Frame(self.tabs, padding=9); self.tabs.add(f, text="Written questions"); ttk.Label(f, text="Each question and its complete answer is a separate item. Use this for textbook exercises, short/long answers, derivations and numericals.").pack(anchor="w", pady=(0, 7))
        self.ql = tk.Listbox(f, font=("Segoe UI", 10), activestyle="dotbox"); self.ql.pack(side="left", fill="both", expand=True); r = ttk.Frame(f, padding=(10, 0)); r.pack(side="left", fill="y")
        ttk.Button(r, text="Add question", command=self.add_question).pack(fill="x", pady=3); ttk.Button(r, text="Edit selected", command=self.edit_question).pack(fill="x", pady=3); ttk.Button(r, text="Remove selected", command=self.remove_question).pack(fill="x", pady=3)
    def make_mcq_tab(self):
        f = ttk.Frame(self.tabs, padding=9); self.tabs.add(f, text="MCQ bank"); ttk.Label(f, text="Each MCQ has its own prompt, exactly four options A–D, one correct option and a written explanation. The student page hides the answer until Check Answer.").pack(anchor="w", pady=(0, 7))
        self.ml = tk.Listbox(f, font=("Segoe UI", 10), activestyle="dotbox"); self.ml.pack(side="left", fill="both", expand=True); r = ttk.Frame(f, padding=(10, 0)); r.pack(side="left", fill="y")
        ttk.Button(r, text="Add MCQ", command=self.add_mcq).pack(fill="x", pady=3); ttk.Button(r, text="Edit selected", command=self.edit_mcq).pack(fill="x", pady=3); ttk.Button(r, text="Remove selected", command=self.remove_mcq).pack(fill="x", pady=3)
    def make_figures_tab(self):
        f = ttk.Frame(self.tabs, padding=12); self.tabs.add(f, text="Figures and formatting")
        msg = "FIGURES: Choose Add figure while the Notes box is active, or use the Add figure buttons inside a written-question or MCQ editor. Supported formats: PNG, JPG/JPEG, WebP, SVG; maximum 5 MB. You will be asked for alternative text. The image is copied into web/public/images/csit/<course-code>/ and a Markdown image reference is inserted at the cursor.\n\nDIGITAL LOGIC FIGURES: logic gates; truth tables; binary code tables; K-maps; half/full adders; subtractors; multiplexers; decoders; encoders; comparators; flip-flop circuits; timing diagrams; state diagrams; registers and counters.\n\nFORMATTING: headings ## / ###; bold **text**; bullets - point; numbered steps 1. step; inline maths \\(A+B\\); display maths between $$ delimiters; Markdown tables; fenced code/truth tables; images through the Add figure button.\n\nSECURITY: the editor checks image formats and SVG scripts/external references. It does not execute lesson text as code. Use images you have permission to publish. Drafts remain on this computer. Publishing uses your existing Git credentials. Unit 1 remains public; Units 2–7 remain in the server-protected registry. A Git push is not proof Cloudflare deployed successfully."
        t = tk.Text(f, wrap="word", font=("Segoe UI", 10), padx=10, pady=10); t.pack(fill="both", expand=True); t.insert("1.0", msg); t.configure(state="disabled")
    def current_course(self): return next(c for c in self.courses if self.course.get() == f"{c['courseCode']} — {c['title']}")
    def current_unit(self): return next(u for u in self.current_course()["units"] if self.unit.get() == f"Unit {u['unitNumber']} — {u['title']}")
    def sem_changed(self):
        rows = [c for c in self.courses if c["semesterNumber"] == int(self.sem.get())]; labels = [f"{c['courseCode']} — {c['title']}" for c in rows]; self.cb["values"] = labels; self.course.set(labels[0] if labels else ""); self.course_changed()
    def course_changed(self):
        if not self.course.get(): return
        c = self.current_course(); labels = [f"Unit {u['unitNumber']} — {u['title']}" for u in c["units"]]; self.ub["values"] = labels; self.unit.set(labels[0] if labels else ""); self.new_material(); self.refresh_list()
    def unit_changed(self):
        # Clear any loaded resource when the unit changes, preventing accidental cross-unit edits.
        self.new_material()
        self.refresh_list()
        self.status.set("Unit changed. Start a new resource or load an existing one for this unit.")
    def folder(self): return ROOT / CONTENT / self.current_course()["id"] / f"unit-{self.current_unit()['unitNumber']}"
    def focus_kind(self):
        if self.kind.get() == "MCQ Practice": self.tabs.select(2)
    def new_material(self):
        self.resource_id = "editor-" + uuid.uuid4().hex[:12]; self.current_file = self.draft_file = None; self.heading.set(""); self.summary.set(""); self.kind.set("Notes & Concepts"); self.notes.delete("1.0", "end"); self.questions, self.mcqs = [], []; self.refresh_questions()
    def refresh_list(self):
        if not hasattr(self, "eb") or not self.course.get() or not self.unit.get(): return
        self.lookup = {}; labels = []
        if self.folder().exists():
            for p in sorted(self.folder().glob("*.json")):
                try: d = json.loads(p.read_text(encoding="utf-8"))
                except Exception: continue
                if d.get("status") not in ("published", "verified"): continue
                label = f"[PUBLISHED · {d.get('resourceType')}] {d.get('title', p.stem)}"; self.lookup[label] = (p, False); labels.append(label)
        c, u = self.current_course(), self.current_unit(); drafts = Path.home() / ".nebnotes-content-editor" / "drafts" / c["id"] / f"unit-{u['unitNumber']}"
        if drafts.exists():
            for p in sorted(drafts.glob("*.json")):
                try: d = json.loads(p.read_text(encoding="utf-8"))
                except Exception: continue
                label = f"[LOCAL DRAFT · {d.get('resourceType')}] {d.get('title', p.stem)}"; self.lookup[label] = (p, True); labels.append(label)
        self.eb["values"] = labels; self.existing.set(labels[0] if labels else "")
    def load_selected(self):
        selected = getattr(self, "lookup", {}).get(self.existing.get())
        if not selected: messagebox.showinfo("Select material", "Choose an item or click New material."); return
        path, draft = selected
        try:
            d = json.loads(path.read_text(encoding="utf-8")); self.resource_id = d["id"]; self.current_file = None if draft else path; self.draft_file = path if draft else None
            self.heading.set(d.get("title", "")); self.summary.set(d.get("summary", "")); self.kind.set(next((label for key, label in TYPES if key == d.get("resourceType")), "Notes & Concepts")); self.notes.delete("1.0", "end"); self.notes.insert("1.0", d.get("content", ""))
            qs = d.get("questions", []); self.mcqs = [q for q in qs if isinstance(q.get("options"), list)]; self.questions = [q for q in qs if not isinstance(q.get("options"), list)]; self.refresh_questions(); self.tabs.select(2 if d.get("resourceType") == "mcqs" else 0); self.status.set("Loaded. Changes remain local until published.")
        except Exception as exc: messagebox.showerror("Load failed", str(exc))
    def refresh_questions(self):
        if hasattr(self, "ql"):
            self.ql.delete(0, "end")
            for i, q in enumerate(self.questions, 1): self.ql.insert("end", f"Question {i}: {q.get('question', '').replace(chr(10), ' ')[:110]}")
        if hasattr(self, "ml"):
            self.ml.delete(0, "end")
            for i, q in enumerate(self.mcqs, 1):
                n = q.get("correctIndex", -1); key = "ABCD"[n] if isinstance(n, int) and 0 <= n < 4 else "?"; self.ml.insert("end", f"MCQ {i} (key {key}): {q.get('question', '').replace(chr(10), ' ')[:100]}")
    def add_question(self):
        d = WrittenDialog(self, add_figure=self.add_figure); self.wait_window(d)
        if d.result: self.questions.append(d.result); self.refresh_questions()
    def edit_question(self):
        s = self.ql.curselection()
        if not s: return
        i = s[0]; d = WrittenDialog(self, self.questions[i], self.add_figure); self.wait_window(d)
        if d.result: self.questions[i] = d.result; self.refresh_questions()
    def remove_question(self):
        s = self.ql.curselection()
        if s and messagebox.askyesno("Remove", "Remove this question?"): del self.questions[s[0]]; self.refresh_questions()
    def add_mcq(self):
        d = McqDialog(self, add_figure=self.add_figure); self.wait_window(d)
        if d.result: self.mcqs.append(d.result); self.refresh_questions()
    def edit_mcq(self):
        s = self.ml.curselection()
        if not s: return
        i = s[0]; d = McqDialog(self, self.mcqs[i], self.add_figure); self.wait_window(d)
        if d.result: self.mcqs[i] = d.result; self.refresh_questions()
    def remove_mcq(self):
        s = self.ml.curselection()
        if s and messagebox.askyesno("Remove", "Remove this MCQ?"): del self.mcqs[s[0]]; self.refresh_questions()
    def insert(self, value, widget): widget.insert("insert", value); widget.focus_set()
    def add_figure(self, target=None):
        try:
            c = self.current_course(); name = filedialog.askopenfilename(title="Choose an educational figure", filetypes=[("Images", "*.png *.jpg *.jpeg *.webp *.svg")])
            if not name: return
            source = Path(name); validate_image(source); alt = self.ask_alt(source.stem.replace("-", " "))
            if not alt: return
            dest = ROOT / "web/public/images/csit" / c["courseCode"].lower(); dest.mkdir(parents=True, exist_ok=True); digest = hashlib.sha256(source.read_bytes()).hexdigest()[:8]; stem = re.sub(r"[^a-z0-9]+", "-", source.stem.lower()).strip("-")[:45] or "figure"; target_path = dest / f"{stem}-{digest}{source.suffix.lower()}"
            if not target_path.exists(): shutil.copy2(source, target_path)
            ref = f"/images/csit/{c['courseCode'].lower()}/{target_path.name}"; widget = target if isinstance(target, tk.Text) else self.focus_get(); widget = widget if isinstance(widget, tk.Text) else self.notes; widget.insert("insert", f"\n\n![{alt}]({ref})\n\n"); widget.focus_set(); self.status.set(f"Figure copied into the repository: {ref}")
        except Exception as exc: messagebox.showerror("Figure error", str(exc))
    def ask_alt(self, default):
        win = tk.Toplevel(self); win.title("Describe figure"); win.geometry("450x140"); win.transient(self); win.grab_set(); var = tk.StringVar(value=default); result = {"value": None}
        ttk.Label(win, text="Describe what students should understand from this figure:", padding=10).pack(anchor="w"); entry = ttk.Entry(win, textvariable=var); entry.pack(fill="x", padx=10)
        def accept():
            if not var.get().strip(): messagebox.showerror("Required", "Enter alternative text.", parent=win); return
            result["value"] = var.get().strip(); win.destroy()
        r = ttk.Frame(win, padding=10); r.pack(fill="x"); ttk.Button(r, text="Cancel", command=win.destroy).pack(side="right"); ttk.Button(r, text="Insert", command=accept).pack(side="right", padx=5); entry.focus_set(); self.wait_window(win); return result["value"]
    def build_data(self, status):
        c, u = self.current_course(), self.current_unit(); title = self.heading.get().strip(); content = self.notes.get("1.0", "end-1c").strip(); kind = TYPE_BY_LABEL[self.kind.get()]
        if not title: raise ValueError("Enter a material title.")
        if kind == "mcqs":
            if not self.mcqs or self.questions: raise ValueError("MCQ Practice must contain MCQs only; add MCQs and keep written questions in a separate material.")
            qs = self.mcqs
        else:
            if self.mcqs: raise ValueError("MCQs must be saved as a separate MCQ Practice material.")
            qs = self.questions
        if not content and not qs: raise ValueError("Enter content or add at least one question.")
        for q in qs:
            if not q.get("question", "").strip() or not q.get("answer", "").strip(): raise ValueError("Every question needs a complete answer/explanation.")
            if "options" in q:
                options = q.get("options")
                if not isinstance(options, list) or len(options) != 4 or not all(isinstance(x, str) and x.strip() for x in options):
                    raise ValueError("Every MCQ must have exactly four non-empty options.")
                if len({x.strip().casefold() for x in options}) != 4:
                    raise ValueError("Every MCQ must have four different options.")
                if type(q.get("correctIndex")) is not int or q.get("correctIndex") not in (0, 1, 2, 3):
                    raise ValueError("Every MCQ needs exactly one correct option (A–D).")
        if self.draft_file:
            expected = Path.home() / ".nebnotes-content-editor" / "drafts" / c["id"] / f"unit-{u['unitNumber']}"
            if self.draft_file.parent != expected: raise ValueError("This draft belongs to another course/unit.")
        if self.current_file and self.current_file.parent != self.folder(): raise ValueError("This material belongs to another course/unit.")
        data = {"id": self.resource_id, "programmeId": "csit", "curriculumProfileId": c["curriculumProfileId"], "semesterNumber": c["semesterNumber"], "courseId": c["id"], "unitId": u["id"], "unitNumber": u["unitNumber"], "resourceType": kind, "title": title[:250], "content": content, "status": status, "author": "Content Editor", "updatedAt": datetime.now(timezone.utc).isoformat().replace("+00:00", "Z")}
        if self.summary.get().strip(): data["summary"] = self.summary.get().strip()[:500]
        if qs: data["questions"] = qs
        prefix = f"/images/csit/{c['courseCode'].lower()}/"
        for ref in image_refs(data):
            if not ref.startswith(prefix) or "\\" in ref or ".." in Path(ref).parts:
                raise ValueError(f"Figure path must be a safe file inside {prefix}")
            asset_root = (ROOT / "web/public/images/csit" / c["courseCode"].lower()).resolve()
            path = (ROOT / "web/public" / ref.lstrip("/")).resolve()
            try:
                path.relative_to(asset_root)
            except ValueError as exc:
                raise ValueError(f"Figure path escapes the approved course image folder: {ref}") from exc
            if not path.is_file(): raise ValueError(f"Missing image file {ref}; add it again using the Figure button.")
            validate_image(path)
        return data
    def save_draft(self):
        try:
            data = self.build_data("draft"); c, u = self.current_course(), self.current_unit(); directory = Path.home() / ".nebnotes-content-editor" / "drafts" / c["id"] / f"unit-{u['unitNumber']}"; path = self.draft_file or directory / f"{data['id']}.json"; save_json(path, data); self.draft_file = path; self.refresh_list(); self.status.set("Draft saved on this computer only. It is not visible to students."); messagebox.showinfo("Saved draft", "Saved locally. Use Publish to Website when it is ready.")
        except Exception as exc: messagebox.showerror("Draft not saved", str(exc))
    def preview(self):
        try:
            d = self.build_data("draft"); lines = [d["title"], "=" * len(d["title"]), "Type: " + d["resourceType"], "", d.get("content", ""), ""]
            for i, q in enumerate(d.get("questions", []), 1):
                if "options" in q: lines += [f"MCQ {i}. {q['question']}"] + [f"{x}. {y}" for x, y in zip("ABCD", q["options"])] + ["Correct: " + "ABCD"[q["correctIndex"]], "Explanation:", q["answer"], ""]
                else: lines += [f"Question {i}. {q['question']}", "Answer:", q["answer"], ""]
            win = tk.Toplevel(self); win.title("Markdown preview — not the final website design"); win.geometry("780x650"); box = tk.Text(win, wrap="word", font=("Segoe UI", 10), padx=12, pady=12); box.pack(fill="both", expand=True); box.insert("1.0", "\n".join(lines)); box.configure(state="disabled")
        except Exception as exc: messagebox.showerror("Preview unavailable", str(exc))
    def resources(self):
        base = ROOT / CONTENT
        if not base.exists(): return []
        priority = {name: index for index, name in enumerate(("notes", "solved_questions", "textbook_questions", "mcqs", "important_questions", "past_questions", "assignments", "practical_lab", "resources"))}
        rows = []
        for path in base.rglob("*.json"):
            try: item = json.loads(path.read_text(encoding="utf-8"))
            except Exception as exc: raise RuntimeError(f"Cannot read editor resource {path}: {exc}") from exc
            rows.append((priority.get(item.get("resourceType"), 99), item.get("title", "").casefold(), path))
        rows.sort(key=lambda row: (row[0], row[1], str(row[2])))
        return [row[2] for row in rows]
    def registry(self, target, rows, export):
        lines = ["// Generated by scripts/nebnotes_content_editor.py. Do not edit by hand.", "import type { BachelorCourseResource } from '../../types/bachelors';"]
        for i, (path, _) in enumerate(rows): lines.append(f"import resource{i} from './{Path(os.path.relpath(path, target.parent)).as_posix()}';")
        lines += ["", f"export const {export}: BachelorCourseResource[] = ["] + [f"  resource{i} as BachelorCourseResource," for i in range(len(rows))] + ["];", ""]
        target.parent.mkdir(parents=True, exist_ok=True); target.write_text("\n".join(lines), encoding="utf-8")
    def publish(self):
        try:
            c, u = self.current_course(), self.current_unit(); remote = git("remote", "get-url", "origin").stdout.strip()
            if not re.search(r"github\.com[:/]krishnakumar-hq/nebnotes(?:\.git)?$", remote, re.I): raise RuntimeError("Git origin is not krishnakumar-hq/nebnotes; publish stopped.")
            if git("branch", "--show-current").stdout.strip() != "master": raise RuntimeError("Switch to the master branch and sync it before publishing.")
            if git("diff", "--cached", "--name-only").stdout.strip(): raise RuntimeError("There are staged Git changes. Commit or unstage them before publishing.")
            data = self.build_data("published")
            # Git reports repository paths with forward slashes on every OS.
            # Normalize pathlib paths the same way so Windows does not flag our
            # own managed files as unexpected during the staging allow-list check.
            managed = [CONTENT.as_posix(), PUBLIC_INDEX.as_posix(), PROTECTED_INDEX.as_posix()]
            for line in git("status", "--porcelain").stdout.splitlines():
                changed = line[3:].strip().strip('"').replace(chr(92), "/")
                if any(changed == p or changed.startswith(p + "/") for p in managed): raise RuntimeError(f"Uncommitted changes in editor-managed path: {changed}. Save/commit or back them up first.")
            target = self.current_file or (self.folder() / f"{data['id']}.json"); save_json(target, data)
            public, protected = [], []; courses = {x["id"]: x for x in self.courses}
            for path in self.resources():
                item = json.loads(path.read_text(encoding="utf-8"))
                if item.get("status") not in ("published", "verified"): raise RuntimeError(f"Unexpected draft in published-content folder: {path}")
                course = courses.get(item.get("courseId")); unit = next((x for x in course["units"] if x["unitNumber"] == item.get("unitNumber")), None) if course else None
                if not unit or unit["id"] != item.get("unitId"): raise RuntimeError(f"Course/unit ID mismatch in {path}")
                (public if item["unitNumber"] == 1 else protected).append((path, item))
            self.registry(ROOT / PUBLIC_INDEX, public, "EDITOR_PUBLIC_BACHELOR_RESOURCES"); self.registry(ROOT / PROTECTED_INDEX, protected, "EDITOR_PROTECTED_BACHELOR_RESOURCES")
            paths = [target.relative_to(ROOT).as_posix(), PUBLIC_INDEX.as_posix(), PROTECTED_INDEX.as_posix()]
            for ref in image_refs(data):
                # Explicitly stage only images referenced by this resource. Newly added
                # images are expected to be untracked until this publish step.
                paths.append((Path("web/public") / ref.lstrip("/")).as_posix())
            git("add", "--", *paths); staged = git("diff", "--cached", "--name-only").stdout.splitlines(); allowed = (CONTENT.as_posix(), PUBLIC_INDEX.as_posix(), PROTECTED_INDEX.as_posix(), "web/public/images/csit/")
            if any(not any(p == a or p.startswith(a) for a in allowed) for p in staged): git("reset", "--", *paths, check=False); raise RuntimeError("Unexpected files were staged; no commit made.")
            git("diff", "--cached", "--check")
            if not staged: self.status.set("No changes to publish."); return
            git("commit", "-m", f"Publish {c['courseCode']} Unit {u['unitNumber']}: {data['title']}"); git("push", "origin", "master")
            if self.draft_file and self.draft_file.exists(): self.draft_file.unlink()
            self.current_file, self.draft_file = target, None; self.refresh_list(); self.status.set("Pushed to GitHub master. Verify Cloudflare Pages deployment.")
            messagebox.showinfo("Pushed to GitHub", "Your content and referenced figures were pushed to master. Cloudflare Pages should now build. Confirm that deployment succeeds, then open the course and unit on the production site. A Git push alone does not prove the live site updated.")
        except Exception as exc: messagebox.showerror("Publishing stopped", str(exc)); self.status.set(f"Publishing stopped: {exc}")

if __name__ == "__main__":
    try: Editor().mainloop()
    except Exception as exc:
        try: messagebox.showerror("NEB Notes Nepal Content Editor", str(exc))
        except Exception: print(exc)
        raise
