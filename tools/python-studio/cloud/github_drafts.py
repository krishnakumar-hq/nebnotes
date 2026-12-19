"""GitHub cloud draft storage on the dedicated `python-studio-drafts` branch.

Never writes drafts to `master` or legacy `content-drafts`. All operations report whether remote persistence succeeded.
"""
from __future__ import annotations

import base64
import json
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from typing import Any


class CloudDraftError(RuntimeError):
    """Raised when a remote GitHub draft operation fails."""


class ConcurrentEditError(CloudDraftError):
    """Raised when the remote draft SHA changed since it was last loaded."""

    def __init__(self, message: str, remote_sha: str = "", remote_draft: dict | None = None):
        super().__init__(message)
        self.remote_sha = remote_sha
        self.remote_draft = remote_draft


def _now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")


def _safe_id(raw: str) -> str:
    cleaned = "".join(ch for ch in (raw or "").strip() if ch.isalnum() or ch in "-_")
    if not cleaned:
        raise CloudDraftError("Draft ID must contain alphanumeric, '-' or '_' characters.")
    return cleaned[:96]


class GitHubDraftStore:
    """Manages drafts, metadata index, revisions, and templates on GitHub `python-studio-drafts`."""

    DRAFTS_PREFIX = "content-studio/drafts"
    METADATA_INDEX_PATH = "content-studio/metadata/index.json"
    REVISIONS_PREFIX = "content-studio/revisions"
    TEMPLATES_PREFIX = "content-studio/templates"

    def __init__(self, token: str, repo: str = "krishnakumar-hq/nebnotes", branch: str = "python-studio-drafts"):
        if not token or not token.strip():
            raise CloudDraftError("GitHub authentication token is required for cloud draft operations.")
        if branch in ("master", "main"):
            raise CloudDraftError("Refusing to store unfinished drafts on production branch.")
        self.token = token.strip()
        self.repo = repo
        self.branch = branch
        self._pending_recovery: dict[str, dict] = {}

    def _api(self, method: str, path: str, payload: dict | None = None) -> tuple[int, Any]:
        url = f"https://api.github.com/repos/{self.repo}{path}"
        headers = {
            "Authorization": f"Bearer {self.token}",
            "Accept": "application/vnd.github+json",
            "User-Agent": "NEBNotes-Python-Studio",
            "X-GitHub-Api-Version": "2022-11-28",
        }
        data = None
        if payload is not None:
            data = json.dumps(payload, ensure_ascii=False).encode("utf-8")
            headers["Content-Type"] = "application/json"
        req = urllib.request.Request(url, data=data, headers=headers, method=method)
        try:
            with urllib.request.urlopen(req, timeout=20) as resp:
                raw = resp.read().decode("utf-8")
                return resp.status, (json.loads(raw) if raw else {})
        except urllib.error.HTTPError as exc:
            body = exc.read().decode("utf-8", errors="replace")
            try:
                parsed = json.loads(body)
                msg = parsed.get("message", body)
            except Exception:
                msg = body or f"HTTP {exc.code}"
            if exc.code == 409:
                raise ConcurrentEditError(f"Concurrent modification detected on cloud draft: {msg}") from exc
            raise CloudDraftError(f"GitHub API error ({exc.code}): {msg}") from exc
        except Exception as exc:
            raise CloudDraftError(f"Network error during GitHub operation: {type(exc).__name__}") from exc

    def _get_file(self, rel_path: str) -> tuple[str, dict | str] | None:
        encoded = urllib.parse.quote(rel_path, safe="/")
        try:
            _, data = self._api("GET", f"/contents/{encoded}?ref={urllib.parse.quote(self.branch)}")
        except CloudDraftError as exc:
            if "(404)" in str(exc):
                return None
            raise
        content_b64 = data.get("content", "")
        text = base64.b64decode(content_b64).decode("utf-8")
        sha = data.get("sha", "")
        if rel_path.endswith(".json"):
            return sha, json.loads(text)
        return sha, text

    def _put_file(self, rel_path: str, content_text: str, message: str, sha: str | None = None) -> str:
        encoded = urllib.parse.quote(rel_path, safe="/")
        payload: dict[str, Any] = {
            "message": message,
            "content": base64.b64encode(content_text.encode("utf-8")).decode("ascii"),
            "branch": self.branch,
        }
        if sha:
            payload["sha"] = sha
        _, resp = self._api("PUT", f"/contents/{encoded}", payload)
        return str((resp.get("content") or {}).get("sha", ""))

    def _load_index(self) -> tuple[str | None, list[dict]]:
        res = self._get_file(self.METADATA_INDEX_PATH)
        if res is None:
            return None, []
        sha, data = res
        items = data.get("items", []) if isinstance(data, dict) else []
        return sha, (items if isinstance(items, list) else [])

    def _save_index_entry(self, draft: dict, draft_sha: str) -> None:
        index_sha, items = self._load_index()
        entry = {
            "id": draft["id"],
            "title": draft.get("title") or "Untitled",
            "contentType": draft.get("contentType", ""),
            "destination": (draft.get("context") or {}).get("label", ""),
            "status": draft.get("status", "draft"),
            "revision": int(draft.get("revision", 1)),
            "createdAt": draft.get("createdAt", ""),
            "updatedAt": draft.get("updatedAt", ""),
            "archived": draft.get("status") == "archived",
            "sha": draft_sha,
        }
        filtered = [item for item in items if item.get("id") != draft["id"]]
        filtered.insert(0, entry)
        body = json.dumps({"schemaVersion": 1, "updatedAt": _now_iso(), "items": filtered}, ensure_ascii=False, indent=2) + "\n"
        self._put_file(self.METADATA_INDEX_PATH, body, f"chore(studio): update metadata index for {draft['id']}", sha=index_sha)

    def create_or_save_draft(self, draft: dict, expected_sha: str | None = None) -> dict:
        """Save draft + immutable revision + metadata index to `content-drafts`."""
        draft_id = _safe_id(str(draft.get("id", "")))
        rel_path = f"{self.DRAFTS_PREFIX}/{draft_id}.json"
        existing = self._get_file(rel_path)
        remote_sha = existing[0] if existing else None
        remote_data = existing[1] if existing and isinstance(existing[1], dict) else None

        if expected_sha and remote_sha and expected_sha != remote_sha:
            raise ConcurrentEditError(
                "Cloud draft was updated elsewhere. Reload the latest version before saving.",
                remote_sha=remote_sha,
                remote_draft=remote_data,
            )

        now = _now_iso()
        next_rev = (int(remote_data.get("revision", 0)) if remote_data else int(draft.get("revision", 0))) + 1
        record = dict(draft)
        record["id"] = draft_id
        record["createdAt"] = record.get("createdAt") or (remote_data.get("createdAt") if remote_data else now) or now
        record["updatedAt"] = now
        record["revision"] = next_rev
        record["status"] = record.get("status") or "draft"

        serialized = json.dumps(record, ensure_ascii=False, indent=2) + "\n"
        try:
            new_sha = self._put_file(
                rel_path,
                serialized,
                f"content-studio: save draft {draft_id} (rev {next_rev})",
                sha=remote_sha,
            )
            stamp = now.replace(":", "-")
            rev_path = f"{self.REVISIONS_PREFIX}/{draft_id}/{stamp}_r{next_rev}.json"
            self._put_file(rev_path, serialized, f"content-studio: snapshot {draft_id} rev {next_rev}")
            self._save_index_entry(record, new_sha)
            self._pending_recovery.pop(draft_id, None)
            return {
                "savedRemotely": True,
                "branch": self.branch,
                "path": rel_path,
                "sha": new_sha,
                "revision": next_rev,
                "updatedAt": now,
                "draft": record,
            }
        except Exception:
            self._pending_recovery[draft_id] = {"draft": record, "expectedSha": expected_sha}
            raise

    def pending_recoveries(self) -> list[str]:
        return list(self._pending_recovery.keys())

    def retry_interrupted_upload(self, draft_id: str) -> dict:
        item = self._pending_recovery.get(draft_id)
        if not item:
            raise CloudDraftError(f"No interrupted upload pending for '{draft_id}'.")
        return self.create_or_save_draft(item["draft"], expected_sha=item.get("expectedSha"))

    def get_draft(self, draft_id: str) -> tuple[dict, str]:
        safe = _safe_id(draft_id)
        res = self._get_file(f"{self.DRAFTS_PREFIX}/{safe}.json")
        if res is None or not isinstance(res[1], dict):
            raise CloudDraftError(f"Cloud draft '{safe}' was not found on '{self.branch}'.")
        return res[1], res[0]

    def list_drafts(self, query: str = "", status: str | None = None, include_archived: bool = False) -> list[dict]:
        _, items = self._load_index()
        needle = (query or "").strip().casefold()
        out = []
        for item in items:
            item_status = item.get("status", "draft")
            if not include_archived and item_status == "archived":
                continue
            if status and item_status != status:
                continue
            hay = f"{item.get('title', '')} {item.get('id', '')} {item.get('contentType', '')} {item.get('destination', '')}".casefold()
            if needle and needle not in hay:
                continue
            out.append(item)
        return out

    def archive_draft(self, draft_id: str, expected_sha: str | None = None) -> dict:
        draft, sha = self.get_draft(draft_id)
        draft["status"] = "archived"
        return self.create_or_save_draft(draft, expected_sha=expected_sha or sha)

    def restore_draft(self, draft_id: str, expected_sha: str | None = None) -> dict:
        draft, sha = self.get_draft(draft_id)
        draft["status"] = "draft"
        return self.create_or_save_draft(draft, expected_sha=expected_sha or sha)

    def list_revisions(self, draft_id: str) -> list[dict]:
        safe = _safe_id(draft_id)
        encoded = urllib.parse.quote(f"{self.REVISIONS_PREFIX}/{safe}", safe="/")
        try:
            _, data = self._api("GET", f"/contents/{encoded}?ref={urllib.parse.quote(self.branch)}")
        except CloudDraftError as exc:
            if "(404)" in str(exc):
                return []
            raise
        if not isinstance(data, list):
            return []
        return sorted(
            [{"name": entry.get("name", ""), "path": entry.get("path", ""), "sha": entry.get("sha", "")} for entry in data],
            key=lambda row: row["name"],
            reverse=True,
        )

    def restore_revision(self, draft_id: str, revision_path: str, expected_sha: str | None = None) -> dict:
        res = self._get_file(revision_path)
        if res is None or not isinstance(res[1], dict):
            raise CloudDraftError(f"Revision '{revision_path}' not found.")
        restored = dict(res[1])
        restored["id"] = _safe_id(draft_id)
        restored["status"] = "draft"
        return self.create_or_save_draft(restored, expected_sha=expected_sha)

    def sync_template(self, name: str, markdown_text: str) -> str:
        safe_name = _safe_id(name.replace(".md", ""))
        rel_path = f"{self.TEMPLATES_PREFIX}/{safe_name}.md"
        existing = self._get_file(rel_path)
        sha = existing[0] if existing else None
        return self._put_file(rel_path, markdown_text, f"content-studio: sync template {safe_name}", sha=sha)
