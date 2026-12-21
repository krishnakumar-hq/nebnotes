"""Source-aware static repository & School MCQ publishing adapter.

Uses TypeScript AST patching (`scripts/studio_ts_patcher.mjs`), regenerates `MCQ_ANSWER_KEY_MAP`
when MCQs change, and stages clean-worktree PR branches from `origin/master`.
Never duplicates static records into D1 and never pushes directly to `master`.
"""
from __future__ import annotations

import json
import re
import shutil
import subprocess
import tempfile
import uuid
from pathlib import Path, PurePosixPath
from urllib.parse import unquote
from typing import Any


def parse_optional_positive_question_number(value: Any) -> int | None:
    """Parse a blank-or-positive whole-number question label; reject zero and negatives."""
    raw = "" if value is None else str(value).strip()
    if not raw:
        return None
    try:
        number = int(raw)
    except (TypeError, ValueError) as exc:
        raise ValueError("Question number (Q#) must be a positive integer.") from exc
    if number <= 0:
        raise ValueError("Question number (Q#) must be a positive integer.")
    return number


def merge_published_mcq_registry(
    current: list[dict[str, Any]],
    record: dict[str, Any],
    mode: str = "create",
) -> list[dict[str, Any]]:
    """Validate and insert/update one server-graded MCQ in the public registry."""
    if mode not in {"create", "upsert"}:
        raise ValueError("Published MCQ registry supports only create or upsert.")
    if not isinstance(record, dict) or record.get("type") != "mcq":
        raise ValueError("Only canonical MCQ records can enter the published MCQ registry.")
    if record.get("status") != "published":
        raise ValueError("Only records with Published status can be added to the public registry.")
    record_id = str(record.get("id") or "").strip()
    if not record_id or not re.fullmatch(r"[A-Za-z0-9:_./-]{1,120}", record_id):
        raise ValueError("A valid stable MCQ ID is required.")
    programme = str(record.get("programme") or "school")
    if programme not in {"school", "csit"}:
        raise ValueError("MCQ programme must be school or csit.")
    if programme == "school":
        if not str(record.get("grade") or "").strip() or not str(record.get("subjectId") or "").strip() or not str(record.get("chapterId") or "").strip():
            raise ValueError("School MCQs must be bound to Grade, Subject and Chapter.")
    elif not str(record.get("courseId") or "").strip() or not str(record.get("unitId") or "").strip():
        raise ValueError("CSIT MCQs must be bound to Course and Unit.")

    key = str(record.get("correctOptionKey") or "").strip().upper()
    if key not in {"A", "B", "C", "D"}:
        raise ValueError("A valid A-D correct answer is required.")
    if not str(record.get("questionText") or "").strip():
        raise ValueError("MCQ question text is required.")
    if not str(record.get("mcqExplanation") or "").strip():
        raise ValueError("A detailed answer explanation is required.")
    options = record.get("options")
    if not isinstance(options, list) or len(options) != 4:
        raise ValueError("Every published MCQ must have exactly four options.")
    normalized: dict[str, str] = {}
    for option in options:
        if not isinstance(option, dict):
            raise ValueError("Every MCQ option must be an object.")
        option_key = str(option.get("key") or "").strip().upper()
        option_text = str(option.get("text") or "").strip()
        if option_key not in {"A", "B", "C", "D"} or not option_text or option_key in normalized:
            raise ValueError("Every A-D option must have unique key and non-empty text.")
        normalized[option_key] = option_text
    if set(normalized) != {"A", "B", "C", "D"}:
        raise ValueError("All four A-D options are required.")

    rows = list(current)
    matches = [
        index for index, item in enumerate(rows)
        if isinstance(item, dict) and item.get("id") == record_id
    ]
    if mode == "create" and matches:
        raise ValueError(f"Published MCQ ID already exists: {record_id}")
    if matches:
        rows[matches[0]] = dict(record)
        for index in reversed(matches[1:]):
            del rows[index]
    else:
        rows.append(dict(record))
    return rows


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
        "programme": "school",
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


def find_tsx_cli(tool_root: Path) -> Path | None:
    """Find tsx in npm workspace-hoisted and legacy web-local dependency layouts."""
    candidates = [
        tool_root / "node_modules/tsx/dist/cli.mjs",
        tool_root / "web/node_modules/tsx/dist/cli.mjs",
        tool_root.parent / "EduAPP/node_modules/tsx/dist/cli.mjs",
        tool_root.parent / "EduAPP/web/node_modules/tsx/dist/cli.mjs",
    ]
    return next((candidate for candidate in candidates if candidate.is_file()), None)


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
        if PurePosixPath(rel_path).as_posix() == "shared/data/publishedMcqs.json":
            current = json.loads(target.read_text(encoding="utf-8")) if target.exists() else []
            if not isinstance(current, list) or any(not isinstance(item, dict) for item in current):
                raise ValueError("The published MCQ registry must be an array of objects.")
            updated_registry = merge_published_mcq_registry(current, record, mode=mode)
            target.write_text(json.dumps(updated_registry, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
        else:
            target.write_text(json.dumps(record, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    else:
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

    # The generated map is part of the MCQ record: it must never be silently skipped.
    # npm workspaces hoist web devDependencies to <repo>/node_modules by default.
    if record.get("type") == "mcq":
        tsx = find_tsx_cli(tool_root)
        gen_script = repo / "scripts/generate-mcq-answer-key.ts"
        if PurePosixPath(rel_path).as_posix() == "shared/data/publishedMcqs.json":
            source_generator = tool_root / "scripts/generate-mcq-answer-key.ts"
            if not source_generator.is_file():
                raise RuntimeError("The updated server answer-key generator is missing from the Studio checkout.")
            shutil.copy2(source_generator, gen_script)
        map_file = repo / "shared/data/mcqAnswerKeyMap.ts"
        if tsx is None:
            raise RuntimeError(
                "Cannot regenerate the MCQ answer-key map: tsx was not found in "
                "node_modules or web/node_modules. Run 'npm ci --legacy-peer-deps' "
                "from the repository root, then retry."
            )
        if not gen_script.is_file():
            raise RuntimeError(f"Cannot regenerate the MCQ answer-key map: missing {gen_script}.")
        kres = subprocess.run(
            ["node", str(tsx), str(gen_script)],
            cwd=repo, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=60,
        )
        if kres.returncode != 0:
            details = (kres.stderr or kres.stdout or "No generator output").strip()
            raise RuntimeError(f"MCQ answer-key map regeneration failed: {details}")
        if not map_file.is_file():
            raise RuntimeError("The answer-key generator reported success but did not create shared/data/mcqAnswerKeyMap.ts.")
        map_source = map_file.read_text(encoding="utf-8")
        record_id = str(record.get("id") or "").strip()
        if record_id and re.search(r'^\s*"' + re.escape(record_id) + r'"\s*:', map_source, re.MULTILINE) is None:
            raise RuntimeError(
                f"The regenerated MCQ answer-key map does not contain '{record_id}'. "
                "The publishing branch was not staged."
            )
        modified.append("shared/data/mcqAnswerKeyMap.ts")

    return {"ok": True, "modifiedPaths": modified}



def validate_school_mcq_batch(records: list[dict[str, Any]]) -> list[dict[str, Any]]:
    """Validate a batch of public MCQs and require one exact shared lesson destination."""
    if not isinstance(records, list) or not records:
        raise ValueError("Select or load at least one MCQ to publish.")
    normalized: list[dict[str, Any]] = []
    lesson_identity: tuple[str, str, str, str] | None = None
    seen_ids: set[str] = set()
    for index, raw in enumerate(records, 1):
        record = dict(raw) if isinstance(raw, dict) else None
        if record is None:
            raise ValueError(f"MCQ {index} is not a valid record.")
        record["status"] = "published"
        if record.get("needsReview") or record.get("reviewReasons"):
            raise ValueError(f"MCQ {index} is flagged for review and cannot be published in a batch.")
        # Reuse the same complete validation as single-question publication.
        merge_published_mcq_registry([], record, mode="create")
        identity = (
            str(record.get("grade") or ""),
            str(record.get("stream") or ""),
            str(record.get("subjectId") or ""),
            str(record.get("chapterId") or ""),
        )
        if lesson_identity is None:
            lesson_identity = identity
        elif identity != lesson_identity:
            raise ValueError("A public MCQ batch must belong to exactly one Grade, Stream, Subject and Chapter.")
        record_id = str(record.get("id") or "")
        if record_id in seen_ids:
            raise ValueError(f"Duplicate MCQ ID in this publishing batch: {record_id}")
        seen_ids.add(record_id)
        normalized.append(record)

    # Persisted editor sort order takes precedence. Imported question numbers
    # remain the stable fallback when a draft has never been manually reordered.
    indexed = list(enumerate(normalized))
    def _order_key(pair):
        original_index, record = pair
        raw_order = record.get("sortOrder")
        try:
            order = int(raw_order)
            if order > 0:
                return (0, order, original_index)
        except (TypeError, ValueError):
            pass
        raw_number = record.get("sourceQuestionNumber")
        if raw_number in (None, ""):
            raw_number = record.get("questionNumber")
        try:
            number = int(raw_number)
            if number > 0:
                return (1, number, original_index)
        except (TypeError, ValueError):
            pass
        return (2, original_index, 0)

    return [record for _index, record in sorted(indexed, key=_order_key)]


def partition_school_mcq_batch(
    current_registry: list[dict[str, Any]],
    records: list[dict[str, Any]],
) -> tuple[list[dict[str, Any]], list[dict[str, Any]]]:
    """Split a validated batch into new items and unchanged items already published."""
    normalized = validate_school_mcq_batch(records)
    existing_by_id = {
        str(item.get("id") or ""): item
        for item in current_registry
        if isinstance(item, dict) and item.get("id")
    }
    comparable_fields = (
        "programme", "grade", "stream", "subjectId", "chapterId",
        "questionText", "options", "correctOptionKey", "mcqExplanation",
        "marks", "difficulty", "topicTitle", "subtopicTitle",
    )
    new_records: list[dict[str, Any]] = []
    already_published: list[dict[str, Any]] = []
    for record in normalized:
        existing = existing_by_id.get(str(record.get("id") or ""))
        if existing is None:
            new_records.append(record)
            continue
        changed = [
            field for field in comparable_fields
            if (existing.get(field) or None) != (record.get(field) or None)
        ]
        if changed:
            raise ValueError(
                f"MCQ '{record['id']}' is already published but its private draft has changed "
                f"({', '.join(changed)}). Use 'Publish this MCQ' to update that published question."
            )
        already_published.append(record)
    return new_records, already_published



def publish_static_mcq_batch_pr(repo: Path, records: list[dict[str, Any]]) -> dict[str, Any]:
    """Publish many same-lesson MCQs through one reviewable PR and one answer-key generation."""
    normalized = validate_school_mcq_batch(records)
    if not shutil.which("gh"):
        raise RuntimeError("GitHub CLI (`gh`) is required to create a public MCQ Pull Request.")
    grade, stream, subject_id, chapter_id = (
        str(normalized[0].get(key) or "")
        for key in ("grade", "stream", "subjectId", "chapterId")
    )
    suffix = uuid.uuid4().hex[:8]
    branch = f"content-studio/school-mcq-batch-g{grade}-{suffix}"
    worktree = Path(tempfile.mkdtemp(prefix="nebnotes-mcq-batch-pr-"))
    try:
        subprocess.run(
            ["git", "-C", str(repo), "fetch", "origin", "master"],
            check=True, capture_output=True, text=True,
        )
        subprocess.run(
            ["git", "-C", str(repo), "worktree", "add", "-b", branch, str(worktree), "origin/master"],
            check=True, capture_output=True, text=True,
        )
        registry_path = worktree / "shared/data/publishedMcqs.json"
        registry = json.loads(registry_path.read_text(encoding="utf-8")) if registry_path.is_file() else []
        if not isinstance(registry, list) or any(not isinstance(item, dict) for item in registry):
            raise RuntimeError("The published MCQ registry must be a JSON array.")
        new_records, already_published = partition_school_mcq_batch(registry, normalized)
        if not new_records:
            raise ValueError("Every MCQ in this lesson batch is already published unchanged. No new PR is needed.")
        for record in new_records:
            registry = merge_published_mcq_registry(registry, record, mode="create")
        registry_path.parent.mkdir(parents=True, exist_ok=True)
        registry_path.write_text(json.dumps(registry, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

        generator_source = repo / "scripts/generate-mcq-answer-key.ts"
        generator_target = worktree / "scripts/generate-mcq-answer-key.ts"
        if not generator_source.is_file():
            raise RuntimeError("The server-only MCQ answer-key generator is missing. No branch was pushed.")
        shutil.copy2(generator_source, generator_target)
        tsx = find_tsx_cli(repo)
        if tsx is None:
            raise RuntimeError("The locked TypeScript runner (tsx) is missing. Install the repository dependencies before publishing MCQs.")
        generated = subprocess.run(
            ["node", str(tsx), str(generator_target)],
            cwd=worktree, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=120,
        )
        if generated.returncode:
            details = (generated.stdout + generated.stderr)[-8000:]
            raise RuntimeError("MCQ answer-key generation failed. Nothing was pushed.\n" + details)
        map_path = worktree / "shared/data/mcqAnswerKeyMap.ts"
        if not map_path.is_file():
            raise RuntimeError("The answer-key generator did not create shared/data/mcqAnswerKeyMap.ts.")
        map_source = map_path.read_text(encoding="utf-8")
        missing = [
            str(record["id"]) for record in new_records
            if re.search(r'^\s*"' + re.escape(str(record["id"])) + r'"\s*:', map_source, re.MULTILINE) is None
        ]
        if missing:
            raise RuntimeError("The generated server answer-key map is missing MCQs: " + ", ".join(missing))

        # A Markdown image path in an MCQ is only deployable when its local
        # public asset is copied into this isolated publication worktree.
        media_paths: list[str] = []
        for record in new_records:
            media_paths.extend(stage_static_media_assets(repo, worktree, record))

        subprocess.run(["git", "-C", str(worktree), "diff", "--check"], check=True, capture_output=True, text=True)
        modified_paths = list(dict.fromkeys([
            "shared/data/publishedMcqs.json",
            "shared/data/mcqAnswerKeyMap.ts",
            *media_paths,
        ]))
        subprocess.run(
            ["git", "-C", str(worktree), "add", "--", *modified_paths],
            check=True, capture_output=True, text=True,
        )
        staged = subprocess.run(
            ["git", "-C", str(worktree), "diff", "--cached", "--name-only"],
            check=True, capture_output=True, text=True,
        ).stdout.splitlines()
        if sorted(staged) != sorted(modified_paths):
            raise RuntimeError("The MCQ batch PR contains an unexpected staged file set: " + ", ".join(staged))
        message = f"content-studio: publish {len(new_records)} MCQs for Grade {grade} · {subject_id} · {chapter_id}"
        subprocess.run(
            ["git", "-C", str(worktree), "commit", "-m", message],
            check=True, capture_output=True, text=True,
        )
        subprocess.run(
            ["git", "-C", str(worktree), "push", "-u", "origin", branch],
            check=True, capture_output=True, text=True,
        )
        question_list = "\n".join(
            f"- `{record['id']}`: {str(record.get('questionText') or '').strip()[:150]}"
            for record in new_records
        )
        scope = f"Grade {grade} / {stream or 'not specified'} / {subject_id} / {chapter_id}"
        body = (
            "## Python Studio — public school MCQ batch\n\n"
            f"- Lesson: {scope}\n- New questions: {len(new_records)}\n- Already published unchanged: {len(already_published)}\n\n"
            "### Included questions\n" + question_list + "\n\n"
            "Correct answers remain in the server-generated answer-key map. The browser receives no answer key. "
            "Students see these questions only after this PR is reviewed, merged and deployed."
        )
        pr_res = subprocess.run(
            ["gh", "pr", "create", "--base", "master", "--head", branch, "--title", message, "--body", body],
            cwd=worktree, capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=60,
        )
        return {
            "branch": branch,
            "modifiedPaths": modified_paths,
            "count": len(new_records),
            "skippedCount": len(already_published),
            "prUrl": (pr_res.stdout or "").strip() if pr_res.returncode == 0 else "",
            "prNotice": (pr_res.stderr or "").strip() if pr_res.returncode != 0 else "",
        }
    finally:
        subprocess.run(
            ["git", "-C", str(repo), "worktree", "remove", "--force", str(worktree)],
            capture_output=True, text=True,
        )
        shutil.rmtree(worktree, ignore_errors=True)


_PUBLIC_MEDIA_RE = re.compile(
    r"(?<![A-Za-z0-9:/])(?P<path>/(?:images|documents|videos|audio|notices)/[A-Za-z0-9._~%+/-]+)"
)
_PUBLIC_MEDIA_ROOTS = {"images", "documents", "videos", "audio", "notices"}


def _iter_record_strings(value: Any):
    """Yield nested string values from a static content record."""
    if isinstance(value, str):
        yield value
    elif isinstance(value, dict):
        for child in value.values():
            yield from _iter_record_strings(child)
    elif isinstance(value, (list, tuple)):
        for child in value:
            yield from _iter_record_strings(child)


def collect_static_media_paths(record: dict[str, Any]) -> list[str]:
    """Find safe same-site public media references in a static content record."""
    found: set[str] = set()
    for text in _iter_record_strings(record):
        for match in _PUBLIC_MEDIA_RE.finditer(text):
            raw_path = match.group("path").split("?", 1)[0].split("#", 1)[0]
            decoded = unquote(raw_path)
            if chr(92) in decoded or chr(0) in decoded:
                raise ValueError("Unsafe media reference in static content.")
            rel = PurePosixPath(decoded.lstrip("/"))
            parts = rel.parts
            if (
                not parts
                or parts[0] not in _PUBLIC_MEDIA_ROOTS
                or any(part in ("", ".", "..") for part in parts)
                or rel.is_absolute()
            ):
                raise ValueError(f"Unsafe static media path: {raw_path}")
            found.add(rel.as_posix())
    return sorted(found)


def stage_static_media_assets(source_repo: Path, target_worktree: Path, record: dict[str, Any]) -> list[str]:
    """Copy only media assets referenced by a static record into its clean PR worktree."""
    source_root = (source_repo / "web" / "public").resolve()
    target_root = (target_worktree / "web" / "public").resolve()
    staged: list[str] = []
    for rel_path in collect_static_media_paths(record):
        source = (source_root / Path(*PurePosixPath(rel_path).parts)).resolve()
        target = (target_root / Path(*PurePosixPath(rel_path).parts)).resolve()
        try:
            source.relative_to(source_root)
            target.relative_to(target_root)
        except ValueError as exc:
            raise ValueError(f"Static media path escapes the public asset directory: {rel_path}") from exc
        if not source.is_file():
            raise FileNotFoundError(
                f"Static content references '{rel_path}', but that asset is missing from web/public. "
                "The content PR was not created."
            )
        target.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(source, target)
        staged.append("web/public/" + rel_path)
    return staged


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
        media_paths = stage_static_media_assets(repo, worktree, record)
        modified_paths = list(dict.fromkeys([*patch_res["modifiedPaths"], *media_paths]))
        for p in modified_paths:
            subprocess.run(["git", "-C", str(worktree), "add", p], check=True, capture_output=True, text=True)
        msg = commit_message or f"content-studio: {mode} static record {record.get('id')}"
        subprocess.run(["git", "-C", str(worktree), "commit", "-m", msg], check=True, capture_output=True, text=True)
        subprocess.run(["git", "-C", str(worktree), "push", "-u", "origin", branch], check=True, capture_output=True, text=True)
        pr_res = subprocess.run(
            ["gh", "pr", "create", "--base", "master", "--head", branch, "--title", msg, "--body",
             f"Static content {mode} prepared by NEB Notes Python Studio.\n\nModified: {', '.join(modified_paths)}"],
            cwd=worktree, capture_output=True, text=True, encoding="utf-8", errors="replace",
        )
        return {
            "branch": branch,
            "modifiedPaths": modified_paths,
            "prUrl": (pr_res.stdout or "").strip() if pr_res.returncode == 0 else "",
            "prNotice": (pr_res.stderr or "").strip() if pr_res.returncode != 0 else "",
        }
    finally:
        subprocess.run(["git", "-C", str(repo), "worktree", "remove", "--force", str(worktree)], capture_output=True)
        shutil.rmtree(worktree, ignore_errors=True)
