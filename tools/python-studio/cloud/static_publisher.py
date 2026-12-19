"""Source-aware static repository & School MCQ publishing adapter.

Uses TypeScript AST patching (`scripts/studio_ts_patcher.mjs`), regenerates `MCQ_ANSWER_KEY_MAP`
when MCQs change, and stages clean-worktree PR branches from `origin/master`.
Never duplicates static records into D1 and never pushes directly to `master`.
"""
from __future__ import annotations

import json
import shutil
import subprocess
import tempfile
import uuid
from pathlib import Path
from typing import Any


def build_school_mcq_record(
    *,
    mcq_id: str,
    grade: str,
    subject_id: str,
    chapter_id: str,
    question_text: str,
    options: dict[str, str],
    correct_key: str,
    explanation: str = "",
    stream: str = "",
    marks: int = 1,
    difficulty: str = "medium",
    topic_title: str = "",
    curriculum_ref: str = "",
    source_references: list[dict] | None = None,
    status: str = "published",
    existing_record: dict[str, Any] | None = None,
) -> dict[str, Any]:
    """Build or update a canonical `SolvedQuestion` (`type: 'mcq'`) preserving unrelated properties."""
    q_text = (question_text or "").strip()
    if not q_text:
        raise ValueError("MCQ question statement is required.")
    key = (correct_key or "").strip().upper()
    if key not in ("A", "B", "C", "D"):
        raise ValueError("Correct answer key must be A, B, C, or D.")
    formatted_options = []
    for k in ("A", "B", "C", "D"):
        opt_text = (options.get(k) or "").strip()
        if not opt_text:
            raise ValueError(f"Option {k} text is required.")
        formatted_options.append({"key": k, "text": opt_text})

    record: dict[str, Any] = dict(existing_record) if existing_record else {}
    record.update({
        "id": (mcq_id or record.get("id") or "").strip(),
        "chapterId": chapter_id or record.get("chapterId", ""),
        "subjectId": subject_id or record.get("subjectId", ""),
        "grade": str(grade or record.get("grade", "")),
        "type": "mcq",
        "questionText": q_text,
        "marks": int(marks),
        "difficulty": difficulty if difficulty in ("easy", "medium", "hard") else "medium",
        # Existing structured solution steps are unrelated to the MCQ explanation field.
        # Preserve them on edits; initialize a single step only for a newly created MCQ.
        "intermediateSteps": (
            list(existing_record.get("intermediateSteps") or [])
            if existing_record is not None
            else ([explanation.strip()] if explanation.strip() else [])
        ),
        "finalAnswer": f"Option {key}: {options[key].strip()}",
        "options": formatted_options,
        "correctOptionKey": key,
        "mcqExplanation": explanation.strip(),
        "status": status,
        "sourceReferences": source_references if source_references is not None else record.get("sourceReferences", []),
    })
    if stream:
        record["stream"] = stream
    if topic_title.strip():
        record["topicTitle"] = topic_title.strip()
    if curriculum_ref.strip():
        record["curriculumRef"] = curriculum_ref.strip()
    return record


def find_static_source_module(repo: Path, record_id: str) -> str | None:
    """Locate which `shared/data/*.ts` or `shared/data/editor-content/**/*.json` defines `record_id`."""
    if not record_id:
        return None
    data_dir = repo / "shared/data"
    if not data_dir.is_dir():
        return None
    needle = f'"{record_id}"'
    needle_sq = f"'{record_id}'"
    for p in data_dir.rglob("*"):
        if not p.is_file() or p.suffix not in (".ts", ".json"):
            continue
        if p.name == "mcqAnswerKeyMap.ts":
            continue
        try:
            text = p.read_text(encoding="utf-8", errors="ignore")
        except OSError:
            continue
        if needle in text or needle_sq in text:
            return p.relative_to(repo).as_posix()
    return None


def inspect_static_module_writability(repo: Path, rel_path: str) -> dict[str, Any]:
    """Check via TypeScript AST whether a static `.ts` module can be safely updated."""
    target = (repo / rel_path).resolve()
    try:
        target.relative_to((repo / "shared/data").resolve())
    except ValueError:
        return {"ok": False, "readOnly": True, "reason": "Path escapes shared/data."}
    if target.suffix == ".json":
        return {"ok": True, "readOnly": False, "kind": "json"}
    if target.suffix != ".ts":
        return {"ok": False, "readOnly": True, "reason": "Unsupported static file extension."}
    patcher = repo / "scripts/studio_ts_patcher.mjs"
    if not patcher.is_file():
        return {"ok": False, "readOnly": True, "reason": "Missing scripts/studio_ts_patcher.mjs."}
    res = subprocess.run(
        ["node", str(patcher), str(target), "inspect"],
        cwd=repo, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=15,
    )
    try:
        return json.loads((res.stdout or "").strip().splitlines()[-1])
    except Exception:
        return {"ok": False, "readOnly": True, "reason": (res.stderr or res.stdout or "AST inspect failed").strip()}


def apply_static_record_patch(
    repo: Path,
    rel_path: str,
    record: dict[str, Any],
    mode: str = "update",
    tooling_repo: Path | None = None,
) -> dict[str, Any]:
    """Patch a static record in `repo`, using Node/TypeScript tooling from `tooling_repo`.

    This matters for clean worktrees: production content is checked out from origin/master,
    but the Studio-only AST patcher and installed TypeScript dependencies live in the
    active Studio checkout, not in that temporary worktree.
    """
    target = (repo / rel_path).resolve()
    target.relative_to((repo / "shared/data").resolve())
    tool_root = (tooling_repo or repo).resolve()
    modified = [rel_path]

    if target.suffix == ".json":
        target.parent.mkdir(parents=True, exist_ok=True)
        target.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        return {"ok": True, "modifiedPaths": modified}

    patcher = tool_root / "scripts/studio_ts_patcher.mjs"
    if not patcher.is_file():
        raise RuntimeError("Missing Studio TypeScript AST patcher in the active tooling checkout.")
    with tempfile.NamedTemporaryFile("w", suffix=".json", delete=False, encoding="utf-8") as tf:
        json.dump(record, tf, ensure_ascii=False, indent=2)
        tmp_json = Path(tf.name)
    try:
        res = subprocess.run(
            ["node", str(patcher), str(target), mode, str(tmp_json)],
            cwd=tool_root, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=20,
        )
        parsed = json.loads((res.stdout or "{}").strip().splitlines()[-1])
        if res.returncode != 0 or not parsed.get("ok"):
            raise RuntimeError(parsed.get("reason") or res.stderr or "AST patch failed.")
    finally:
        tmp_json.unlink(missing_ok=True)

    # Regenerate MCQ answer-key map when an MCQ record is updated/inserted
    if record.get("type") == "mcq":
        tsx_candidates = [
            tool_root / "web/node_modules/tsx/dist/cli.mjs",
            tool_root.parent / "EduAPP/web/node_modules/tsx/dist/cli.mjs",
        ]
        tsx = next((p for p in tsx_candidates if p.is_file()), None)
        gen_script = repo / "scripts/generate-mcq-answer-key.ts"
        if tsx and gen_script.is_file():
            kres = subprocess.run(
                ["node", str(tsx), str(gen_script)],
                cwd=repo, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=30,
            )
            if kres.returncode != 0:
                raise RuntimeError(f"MCQ answer-key map regeneration failed: {kres.stderr or kres.stdout}")
            modified.append("shared/data/mcqAnswerKeyMap.ts")

    return {"ok": True, "modifiedPaths": modified}


def publish_static_record_pr(
    repo: Path,
    rel_path: str,
    record: dict[str, Any],
    mode: str = "update",
    commit_message: str = "",
) -> dict[str, Any]:
    """Create a clean worktree from `origin/master`, apply the static AST/JSON patch, and push a PR branch."""
    if not shutil.which("gh"):
        raise RuntimeError("GitHub CLI (`gh`) is required to open a static content Pull Request.")
    branch = f"content-studio/static-{record.get('id', 'item')}-{uuid.uuid4().hex[:6]}"
    worktree = Path(tempfile.mkdtemp(prefix="nebnotes-static-pr-"))
    try:
        subprocess.run(["git", "-C", str(repo), "fetch", "origin", "master"], check=True, capture_output=True, text=True)
        subprocess.run(
            ["git", "-C", str(repo), "worktree", "add", "-b", branch, str(worktree), "origin/master"],
            check=True, capture_output=True, text=True,
        )
        patch_res = apply_static_record_patch(
            worktree, rel_path, record, mode=mode, tooling_repo=repo
        )
        for p in patch_res["modifiedPaths"]:
            subprocess.run(["git", "-C", str(worktree), "add", p], check=True, capture_output=True, text=True)
        msg = commit_message or f"content-studio: {mode} static record {record.get('id')}"
        subprocess.run(["git", "-C", str(worktree), "commit", "-m", msg], check=True, capture_output=True, text=True)
        subprocess.run(["git", "-C", str(worktree), "push", "-u", "origin", branch], check=True, capture_output=True, text=True)
        pr_res = subprocess.run(
            ["gh", "pr", "create", "--base", "master", "--head", branch, "--title", msg, "--body",
             f"Static content {mode} prepared by NEB Notes Python Studio.\n\nModified: {', '.join(patch_res['modifiedPaths'])}"],
            cwd=worktree, capture_output=True, text=True, encoding="utf-8", errors="replace",
        )
        return {
            "branch": branch,
            "modifiedPaths": patch_res["modifiedPaths"],
            "prUrl": (pr_res.stdout or "").strip() if pr_res.returncode == 0 else "",
            "prNotice": (pr_res.stderr or "").strip() if pr_res.returncode != 0 else "",
        }
    finally:
        subprocess.run(["git", "-C", str(repo), "worktree", "remove", "--force", str(worktree)], capture_output=True)
        shutil.rmtree(worktree, ignore_errors=True)
