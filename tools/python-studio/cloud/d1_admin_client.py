"""Authenticated client for NEB Notes D1 Admin APIs.

Supports:
- `/api/admin/studio-library` (catalogue + individual record fetch)
- `/api/admin/site-content` (School notes/questions/important_questions/assignments/resources/notices/results)
- `/api/admin/bachelor-resources` (TU B.Sc. CSIT static/server-static/D1/Firestore resources)
- `/api/admin/calendar-events` (BS/AD academic calendar events)

Firebase ID tokens are stored in memory only and never logged or written to disk.
"""
from __future__ import annotations

import json
import urllib.error
import urllib.parse
import urllib.request
from typing import Any


class AdminApiError(RuntimeError):
    """Raised when an Admin API endpoint rejects or fails a request."""

    def __init__(self, message: str, status: int = 0, code: str = ""):
        super().__init__(message)
        self.status = status
        self.code = code


class D1AdminClient:
    """In-memory-token authenticated client for NEB Notes Admin APIs."""

    def __init__(self, base_url: str = "https://nebnotes.pages.dev", id_token: str = ""):
        self.base_url = (base_url or "https://nebnotes.pages.dev").rstrip("/")
        self._id_token = (id_token or "").strip()

    @property
    def connected(self) -> bool:
        return bool(self._id_token)

    def set_token(self, id_token: str) -> None:
        self._id_token = (id_token or "").strip()

    def disconnect(self) -> None:
        self._id_token = ""

    def _require_token(self) -> str:
        if not self._id_token:
            raise PermissionError("Admin Firebase ID token is required.")
        return self._id_token

    def _request(self, method: str, path: str, payload: dict | None = None, timeout: int = 25) -> dict[str, Any]:
        token = self._require_token()
        headers = {
            "Authorization": f"Bearer {token}",
            "Accept": "application/json",
            "Origin": self.base_url,
        }
        body: bytes | None = None
        if payload is not None:
            body = json.dumps(payload, ensure_ascii=False).encode("utf-8")
            headers["Content-Type"] = "application/json"
        req = urllib.request.Request(f"{self.base_url}{path}", data=body, headers=headers, method=method)
        try:
            with urllib.request.urlopen(req, timeout=timeout) as resp:
                raw = resp.read().decode("utf-8")
                return json.loads(raw) if raw else {}
        except urllib.error.HTTPError as exc:
            raw = exc.read().decode("utf-8", errors="replace")
            try:
                parsed = json.loads(raw)
                msg = parsed.get("error") or parsed.get("message") or raw
                code = str(parsed.get("code") or "")
            except Exception:
                msg = raw or f"HTTP {exc.code}"
                code = ""
            raise AdminApiError(msg, status=exc.code, code=code) from exc
        except Exception as exc:
            raise AdminApiError(f"Network error contacting {path}: {type(exc).__name__}") from exc

    # --- Studio Library ---
    def fetch_studio_library(self, **filters: str) -> dict[str, Any]:
        params = {k: v for k, v in filters.items() if v}
        qs = f"?{urllib.parse.urlencode(params)}" if params else ""
        return self._request("GET", f"/api/admin/studio-library{qs}")

    def fetch_studio_record(self, record_id: str, content_type: str) -> dict[str, Any]:
        qs = urllib.parse.urlencode({"action": "record", "id": record_id, "type": content_type})
        return self._request("GET", f"/api/admin/studio-library?{qs}")

    # --- School Site Content (/api/admin/site-content) ---
    def list_site_content(self, content_type: str = "") -> list[dict]:
        qs = f"?{urllib.parse.urlencode({'type': content_type})}" if content_type else ""
        res = self._request("GET", f"/api/admin/site-content{qs}")
        return list(res.get("items") or [])

    def get_site_content_history(self, content_id: str) -> list[dict]:
        qs = urllib.parse.urlencode({"historyFor": content_id})
        res = self._request("GET", f"/api/admin/site-content?{qs}")
        return list(res.get("history") or [])

    def save_site_content(self, payload: dict) -> dict[str, Any]:
        return self._request("POST", "/api/admin/site-content", payload=payload)

    # --- CSIT / Bachelor Resources (/api/admin/bachelor-resources) ---
    def list_bachelor_resources(self) -> list[dict]:
        res = self._request("GET", "/api/admin/bachelor-resources")
        return list(res.get("resources") or [])

    def get_bachelor_history(self, content_id: str) -> list[dict]:
        qs = urllib.parse.urlencode({"historyFor": content_id})
        res = self._request("GET", f"/api/admin/bachelor-resources?{qs}")
        return list(res.get("history") or [])

    def save_bachelor_resource(self, payload: dict) -> dict[str, Any]:
        return self._request("POST", "/api/admin/bachelor-resources", payload=payload)

    # --- Academic Calendar (/api/admin/calendar-events) ---
    def list_calendar_events(self) -> list[dict]:
        res = self._request("GET", "/api/admin/calendar-events")
        return list(res.get("events") or [])

    def get_calendar_history(self, event_id: str) -> list[dict]:
        qs = urllib.parse.urlencode({"historyFor": event_id})
        res = self._request("GET", f"/api/admin/calendar-events?{qs}")
        return list(res.get("history") or [])

    def save_calendar_event(self, payload: dict) -> dict[str, Any]:
        return self._request("POST", "/api/admin/calendar-events", payload=payload)
