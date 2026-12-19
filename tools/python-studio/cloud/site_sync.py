"""Complete website content synchronization engine for NEB Notes Python Studio.

Synchronizes from:
1. Repository static TypeScript modules & GitHub commit SHA (`shared/data/`).
2. Authenticated `/api/admin/studio-library`, `/api/admin/site-content`, `/api/admin/bachelor-resources`, `/api/admin/calendar-events`, and `/api/admin/media`.

Unavailable sources are always reported explicitly and never treated as empty libraries.
"""
from __future__ import annotations

import json
import re
import subprocess
from dataclasses import dataclass, field
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from .d1_admin_client import AdminApiError, D1AdminClient
from .media_client import D1MediaClient


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


@dataclass
class SourceStatus:
    name: str
    ok: bool
    count: int = 0
    error: str = ""


@dataclass
class WebsiteSyncSnapshot:
    synced_at: str = ""
    repo_commit_sha: str = ""
    remote_master_sha: str = ""
    sources: dict[str, SourceStatus] = field(default_factory=dict)
    items: list[dict] = field(default_factory=list)
    bachelor_resources: list[dict] = field(default_factory=list)
    calendar_events: list[dict] = field(default_factory=list)
    media_assets: list[dict] = field(default_factory=list)
    media_quota: dict | None = None

    def counts(self) -> dict[str, int]:
        return {
            "total": len(self.items),
            "published": sum(1 for i in self.items if i.get("status") in ("published", "verified")),
            "draft": sum(1 for i in self.items if i.get("status") == "draft"),
            "needs_review": sum(1 for i in self.items if i.get("status") in ("needs_review", "pending_review")),
            "unpublished": sum(1 for i in self.items if i.get("status") == "unpublished"),
            "expired": sum(1 for i in self.items if i.get("status") == "expired"),
            "archived": sum(1 for i in self.items if i.get("status") == "archived"),
            "mcqs": sum(1 for i in self.items if i.get("contentType") in ("mcq", "csit:mcqs")),
        }


def _git_head_sha(repo: Path) -> str:
    try:
        res = subprocess.run(
            ["git", "-C", str(repo), "rev-parse", "--short=12", "HEAD"],
            capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=8,
        )
        return (res.stdout or "").strip() if res.returncode == 0 else ""
    except Exception:
        return ""


def _remote_master_sha(repo: Path) -> str:
    try:
        res = subprocess.run(
            ["git", "-C", str(repo), "ls-remote", "origin", "refs/heads/master"],
            capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=8,
        )
        if res.returncode == 0 and res.stdout.strip():
            return res.stdout.strip().split()[0][:12]
    except Exception:
        pass
    return ""


def scan_static_json_records(repo: Path) -> list[dict]:
    """Scan local repository `shared/data/editor-content/` and `shared/data/bachelors/editor-content/` JSON records."""
    items: list[dict] = []
    roots = [
        (repo / "shared/data/editor-content", "static"),
        (repo / "shared/data/bachelors/editor-content", "static"),
    ]
    for base, source_kind in roots:
        if not base.is_dir():
            continue
        for p in sorted(base.rglob("*.json")):
            try:
                rec = json.loads(p.read_text(encoding="utf-8"))
            except Exception:
                continue
            if not isinstance(rec, dict) or not rec.get("id"):
                continue
            rel = p.relative_to(repo).as_posix()
            ctype = "mcq" if rec.get("type") == "mcq" else (
                f"csit:{rec['resourceType']}" if rec.get("resourceType") else
                "note" if "lessonText" in rec or "sections" in rec else
                "question" if "questionText" in rec else
                "resource"
            )
            items.append({
                "id": str(rec["id"]),
                "contentType": ctype,
                "source": source_kind,
                "sourcePath": rel,
                "title": str(rec.get("title") or rec.get("questionText") or rec["id"])[:140],
                "grade": str(rec.get("grade") or ""),
                "stream": str(rec.get("stream") or ""),
                "subjectId": str(rec.get("subjectId") or ""),
                "chapterId": str(rec.get("chapterId") or ""),
                "courseId": str(rec.get("courseId") or ""),
                "semesterNumber": rec.get("semesterNumber"),
                "unitNumber": rec.get("unitNumber"),
                "status": str(rec.get("status") or "published"),
                "version": int(rec.get("version") or 1),
                "updatedAt": str(rec.get("lastUpdated") or rec.get("updatedAt") or ""),
                "attachmentCount": len(rec.get("attachments") or []),
                "_rawRecord": rec,
            })
    return items


def scan_static_typescript_records(repo: Path) -> list[dict]:
    """Read public and server-static TypeScript registries outside the Cloudflare Worker bundle."""
    runner = repo / "scripts" / "run-tsx.cjs"
    exporter = repo / "scripts" / "export-studio-static-catalog.ts"
    if not runner.is_file() or not exporter.is_file():
        raise RuntimeError("The repository TypeScript static-catalogue exporter is missing.")
    result = subprocess.run(
        ["node", str(runner), "scripts/export-studio-static-catalog.ts", "--json"],
        cwd=repo,
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
        timeout=90,
    )
    if result.returncode:
        detail = (result.stderr or result.stdout or "Unknown TypeScript catalogue error").strip()
        raise RuntimeError(detail[-2000:])
    try:
        payload = json.loads(result.stdout)
    except json.JSONDecodeError as exc:
        raise RuntimeError("Static TypeScript catalogue exporter returned invalid JSON.") from exc
    rows = payload.get("items") if isinstance(payload, dict) else None
    if not isinstance(rows, list):
        raise RuntimeError("Static TypeScript catalogue exporter did not return an items array.")
    records: list[dict] = []
    for item in rows:
        if not isinstance(item, dict) or not item.get("id") or not item.get("contentType"):
            continue
        if item.get("source") not in ("static", "server-static"):
            continue
        records.append(item)
    return records


class WebsiteSyncClient:
    """Synchronizes website catalogue, D1 records, CSIT resources, calendar events, and media."""

    def __init__(self, repo: Path, admin_client: D1AdminClient, media_client: D1MediaClient):
        self.repo = repo
        self.admin_client = admin_client
        self.media_client = media_client
        self.snapshot = WebsiteSyncSnapshot()

    def sync_now(self) -> WebsiteSyncSnapshot:
        snap = WebsiteSyncSnapshot(
            synced_at=_now_iso(),
            repo_commit_sha=_git_head_sha(self.repo),
            remote_master_sha=_remote_master_sha(self.repo),
        )
        seen_keys: set[tuple[str, str]] = set()

        # 1. Repository-backed JSON and TypeScript records are read locally.
        # The production Edge API intentionally returns D1 records only to keep
        # large curriculum registries out of the Cloudflare Pages Worker bundle.
        static_items = scan_static_json_records(self.repo)
        snap.sources["repo-static-json"] = SourceStatus("Repository Static JSON", True, len(static_items))
        for item in static_items:
            key = (item["id"], item["contentType"])
            seen_keys.add(key)
            snap.items.append(item)

        try:
            static_ts_items = scan_static_typescript_records(self.repo)
            snap.sources["repo-static-typescript"] = SourceStatus(
                "Repository Static TypeScript", True, len(static_ts_items)
            )
            for item in static_ts_items:
                key = (str(item.get("id")), str(item.get("contentType")))
                if key not in seen_keys:
                    seen_keys.add(key)
                    snap.items.append(item)
        except Exception as exc:
            snap.sources["repo-static-typescript"] = SourceStatus(
                "Repository Static TypeScript", False, 0, str(exc)
            )

        # 2. Authenticated Website Admin APIs (if Admin Firebase token is connected)
        if not self.admin_client.connected:
            msg = "Not connected (sign in with Admin Firebase ID token to sync live D1 & server-static records)."
            for key, label in (
                ("studio-library", "Website Studio Library"),
                ("d1-site-content", "D1 School Site Content"),
                ("d1-bachelor", "Admin CSIT Resources"),
                ("d1-calendar", "D1 Calendar Events"),
                ("d1-media", "D1 Media Library"),
            ):
                snap.sources[key] = SourceStatus(label, False, 0, msg)
            self.snapshot = snap
            return snap

        # Fetch Studio Library (paginated)
        try:
            cursor = "0"
            lib_items: list[dict] = []
            while True:
                res = self.admin_client.fetch_studio_library(cursor=cursor, limit="200")
                lib_items.extend(res.get("items") or [])
                for sk, sv in (res.get("sources") or {}).items():
                    snap.sources[sk] = SourceStatus(sk, bool(sv.get("ok")), int(sv.get("count") or 0), str(sv.get("error") or ""))
                nxt = res.get("nextCursor")
                if not nxt:
                    break
                cursor = str(nxt)
            snap.sources["studio-library"] = SourceStatus("Website Studio Library", True, len(lib_items))
            for item in lib_items:
                k = (str(item.get("id")), str(item.get("contentType")))
                if k not in seen_keys:
                    seen_keys.add(k)
                    snap.items.append(item)
        except (AdminApiError, PermissionError, Exception) as exc:
            snap.sources["studio-library"] = SourceStatus("Website Studio Library", False, 0, str(exc))

        # Fetch Bachelor / CSIT resources
        try:
            bach = self.admin_client.list_bachelor_resources()
            snap.bachelor_resources = bach
            snap.sources["d1-bachelor"] = SourceStatus("Admin CSIT Resources", True, len(bach))
        except (AdminApiError, PermissionError, Exception) as exc:
            snap.sources["d1-bachelor"] = SourceStatus("Admin CSIT Resources", False, 0, str(exc))

        # Fetch Calendar events
        try:
            cal = self.admin_client.list_calendar_events()
            snap.calendar_events = cal
            snap.sources["d1-calendar"] = SourceStatus("D1 Calendar Events", True, len(cal))
        except (AdminApiError, PermissionError, Exception) as exc:
            snap.sources["d1-calendar"] = SourceStatus("D1 Calendar Events", False, 0, str(exc))

        # Fetch D1 Media Library
        if self.media_client.connected:
            try:
                mres = self.media_client.list_media()
                snap.media_assets = list(mres.get("assets") or [])
                snap.media_quota = mres.get("quota")
                snap.sources["d1-media"] = SourceStatus("D1 Media Library", True, len(snap.media_assets))
            except Exception as exc:
                snap.sources["d1-media"] = SourceStatus("D1 Media Library", False, 0, str(exc))

        self.snapshot = snap
        return snap

    def filter_items(
        self,
        *,
        grade: str = "",
        stream: str = "",
        subject_id: str = "",
        chapter_id: str = "",
        semester_number: str = "",
        course_id: str = "",
        unit_number: str = "",
        content_type: str = "",
        status: str = "",
        source: str = "",
        query: str = "",
    ) -> list[dict]:
        q = (query or "").strip().casefold()
        out = []
        for item in self.snapshot.items:
            if grade and str(item.get("grade") or "") != grade:
                continue
            if stream and str(item.get("stream") or "") != stream:
                continue
            if subject_id and str(item.get("subjectId") or "") != subject_id:
                continue
            if chapter_id and str(item.get("chapterId") or "") != chapter_id:
                continue
            if semester_number and str(item.get("semesterNumber") or "") != semester_number:
                continue
            if course_id and str(item.get("courseId") or "") != course_id:
                continue
            if unit_number and str(item.get("unitNumber") or "") != unit_number:
                continue
            if content_type and str(item.get("contentType") or "") != content_type:
                continue
            if status and str(item.get("status") or "") != status:
                continue
            if source and str(item.get("source") or "") != source:
                continue
            if q:
                hay = f"{item.get('id', '')} {item.get('title', '')} {item.get('contentType', '')} {item.get('subjectId', '')} {item.get('chapterId', '')} {item.get('courseId', '')}".casefold()
                if q not in hay:
                    continue
            out.append(item)
        return out
