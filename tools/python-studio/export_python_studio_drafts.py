#!/usr/bin/env python3
"""Export NEB Notes Python Studio drafts to one ZIP without changing source files."""
from __future__ import annotations

import argparse
import json
import os
import sys
import urllib.parse
import urllib.request
import zipfile
from datetime import datetime, timezone
from pathlib import Path, PurePosixPath

REPOSITORY = "krishnakumar-hq/nebnotes"
CLOUD_BRANCH = "python-studio-drafts"
CLOUD_PREFIXES = (
    "content-studio/drafts/",
    "content-studio/revisions/",
    "content-studio/metadata/",
)
MAX_JSON_BYTES = 20 * 1024 * 1024

README = """NEB NOTES PYTHON STUDIO — DRAFT HANDOFF PACKAGE

This ZIP is a copy of draft JSON files found in local Python Studio draft
folders and, when reachable, the GitHub python-studio-drafts branch.
It is a backup/handoff only. Nothing in this ZIP has been published.

Environment variables, tokens, passwords, .env files and Git credentials
are intentionally excluded. Review the ZIP before sharing it.
"""


def _read_json(path: Path):
    try:
        value = json.loads(path.read_text(encoding="utf-8-sig"))
    except (OSError, UnicodeError, json.JSONDecodeError):
        return None
    return value if isinstance(value, dict) else None


def discover_draft_roots(repo_root: Path, env=None) -> list[Path]:
    values = dict(os.environ if env is None else env)
    studio = repo_root / "tools" / "python-studio"
    candidates = []

    configured_env = values.get("NEBNOTES_STUDIO_DRAFTS_DIR", "").strip()
    if configured_env:
        candidates.append(Path(os.path.expandvars(configured_env)).expanduser())

    config = _read_json(studio / ".studio-config.json") or {}
    configured = config.get("draftsDir")
    if isinstance(configured, str) and configured.strip():
        candidates.append(Path(os.path.expandvars(configured)).expanduser())

    local_appdata = values.get("LOCALAPPDATA", "").strip()
    if local_appdata:
        candidates.append(
            Path(local_appdata) / "NEBNotesNepal" / "ContentStudio" / "Drafts"
        )

    profile = values.get("USERPROFILE", "").strip()
    home = Path(profile).expanduser() if profile else Path.home()
    candidates.extend([
        home / ".nebnotes-content-editor" / "drafts",
        studio / "drafts",
    ])

    result, seen = [], set()
    for path in candidates:
        try:
            path = path.resolve()
        except OSError:
            path = path.absolute()
        key = os.path.normcase(str(path))
        if key not in seen:
            seen.add(key)
            result.append(path)
    return result


def collect_local_drafts(roots: list[Path]):
    files, summary, warnings, seen = {}, [], [], set()
    for index, root in enumerate(roots, 1):
        if not root.is_dir():
            continue
        try:
            paths = sorted(root.rglob("*.json"))
        except OSError as exc:
            warnings.append(f"Could not read local draft folder {index}: {exc}")
            continue
        for path in paths:
            try:
                if path.is_symlink() or not path.is_file():
                    continue
                identity = os.path.normcase(str(path.resolve()))
                if identity in seen:
                    continue
                seen.add(identity)
                if path.stat().st_size > MAX_JSON_BYTES:
                    warnings.append(f"Skipped oversized local JSON: {path.name}")
                    continue
                payload = path.read_bytes()
            except OSError as exc:
                warnings.append(f"Could not read local file {path.name}: {exc}")
                continue
            relative = path.relative_to(root).as_posix()
            archive_path = f"local_drafts/location_{index}/{relative}"
            files[archive_path] = payload
            try:
                record = json.loads(payload.decode("utf-8-sig"))
            except (UnicodeError, json.JSONDecodeError):
                record = None
            if not isinstance(record, dict):
                record = {}
            context = record.get("context", {})
            if not isinstance(context, dict):
                context = {}
            summary.append({
                "source": "local",
                "location": f"location_{index}",
                "file": relative,
                "title": str(record.get("title") or ""),
                "contentType": str(record.get("contentType") or ""),
                "status": str(record.get("status") or ""),
                "programme": str(context.get("programme") or ""),
                "grade": str(context.get("grade") or ""),
                "subjectId": str(context.get("subjectId") or ""),
                "chapterId": str(context.get("chapterId") or ""),
                "courseId": str(context.get("courseId") or ""),
                "unitId": str(context.get("unitId") or ""),
                "validJson": bool(record),
            })
    return files, summary, warnings


def _download(url: str, api=False) -> bytes:
    headers = {"User-Agent": "NEBNotes-Python-Studio-Draft-Exporter/1.0"}
    if api:
        headers["Accept"] = "application/vnd.github+json"
        headers["X-GitHub-Api-Version"] = "2022-11-28"
    request = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(request, timeout=20) as response:
        return response.read()


def fetch_cloud_drafts():
    tree_url = (
        f"https://api.github.com/repos/{REPOSITORY}/git/trees/"
        f"{urllib.parse.quote(CLOUD_BRANCH, safe='/')}?recursive=1"
    )
    files, warnings = {}, []
    try:
        tree = json.loads(_download(tree_url, api=True).decode("utf-8"))
    except Exception as exc:
        return files, [f"GitHub cloud drafts unavailable: {type(exc).__name__}: {exc}"]

    if tree.get("truncated"):
        warnings.append("GitHub returned a truncated draft file list.")
    entries = tree.get("tree", [])
    if not isinstance(entries, list):
        return files, warnings + ["Unexpected GitHub draft file listing."]

    for entry in entries:
        if not isinstance(entry, dict) or entry.get("type") != "blob":
            continue
        path = str(entry.get("path") or "")
        if not path.lower().endswith(".json"):
            continue
        if not any(path.startswith(prefix) for prefix in CLOUD_PREFIXES):
            continue
        safe_path = PurePosixPath(path)
        if safe_path.is_absolute() or ".." in safe_path.parts:
            warnings.append("Ignored an unsafe cloud-draft path.")
            continue
        url = (
            f"https://raw.githubusercontent.com/{REPOSITORY}/"
            f"{urllib.parse.quote(CLOUD_BRANCH, safe='/')}/"
            f"{urllib.parse.quote(path, safe='/')}"
        )
        try:
            payload = _download(url)
            if len(payload) > MAX_JSON_BYTES:
                warnings.append(f"Skipped oversized cloud JSON: {safe_path.name}")
                continue
            files[f"cloud_drafts/{safe_path.as_posix()}"] = payload
        except Exception as exc:
            warnings.append(
                f"Could not download cloud file {safe_path.name}: {type(exc).__name__}"
            )
    return files, warnings


def default_output_path():
    home = Path.home()
    for folder in (home / "Desktop", home / "Documents"):
        if folder.is_dir():
            return folder / "NEBNotes-Python-Drafts.zip"
    return home / "NEBNotes-Python-Drafts.zip"


def export_drafts(output: Path, repo_root: Path, *, include_cloud=True, cloud_data=None):
    roots = discover_draft_roots(repo_root)
    local, summary, warnings = collect_local_drafts(roots)
    if cloud_data is not None:
        cloud, cloud_warnings = cloud_data
    elif include_cloud:
        cloud, cloud_warnings = fetch_cloud_drafts()
    else:
        cloud, cloud_warnings = {}, ["Cloud download skipped by request."]

    output = output.expanduser().resolve()
    output.parent.mkdir(parents=True, exist_ok=True)
    manifest = {
        "schemaVersion": 1,
        "createdAt": datetime.now(timezone.utc).isoformat(),
        "repository": REPOSITORY,
        "cloudBranch": CLOUD_BRANCH,
        "localDraftFiles": len(local),
        "cloudDraftFiles": len(cloud),
        "localDraftSummary": summary,
        "warnings": warnings + list(cloud_warnings),
        "privacy": {
            "included": "Draft, recovery, revision and metadata JSON files only.",
            "excluded": "Environment variables, tokens, passwords, .env files and Git credentials.",
            "published": False,
        },
    }
    with zipfile.ZipFile(output, "w", compression=zipfile.ZIP_DEFLATED) as archive:
        archive.writestr("README.txt", README)
        for name, payload in sorted({**local, **cloud}.items()):
            archive.writestr(name, payload)
        archive.writestr("manifest.json", json.dumps(manifest, ensure_ascii=False, indent=2))
    return {
        "output": output,
        "local": len(local),
        "cloud": len(cloud),
        "warnings": manifest["warnings"],
    }


def main(argv=None):
    parser = argparse.ArgumentParser(
        description="Put all accessible Python Studio drafts into one ZIP file."
    )
    parser.add_argument("--output", type=Path, help="ZIP path (default: Desktop or Documents).")
    parser.add_argument("--repo-root", type=Path, help="NEB Notes repository root.")
    parser.add_argument("--skip-cloud", action="store_true", help="Export local drafts only.")
    args = parser.parse_args(argv)
    repo_root = (
        args.repo_root.expanduser().resolve()
        if args.repo_root
        else Path(__file__).resolve().parents[2]
    )
    try:
        result = export_drafts(
            args.output or default_output_path(),
            repo_root,
            include_cloud=not args.skip_cloud,
        )
    except (OSError, zipfile.BadZipFile) as exc:
        print(f"Export failed: {exc}", file=sys.stderr)
        return 1

    print("NEB Notes Python Studio draft export finished.")
    print(f"ZIP: {result['output']}")
    print(f"Local draft files: {result['local']}")
    print(f"GitHub cloud/revision files: {result['cloud']}")
    for warning in result["warnings"]:
        print(f"Warning: {warning}")
    if result["local"] + result["cloud"] == 0:
        print("No draft JSON files found. The ZIP contains a manifest explaining the result.")
        return 2
    print("Attach this one ZIP file in ChatGPT to review your drafts.")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
