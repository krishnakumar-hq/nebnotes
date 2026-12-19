"""Authenticated client for NEB Notes D1 Managed Media Library (`/api/admin/media`).

Matches the exact server contract in `web/app/api/admin/media/route.ts` and `web/lib/d1MediaStorage.ts`:
- Chunked upload protocol: `init` -> `chunk` (raw binary + session/index/sha256 headers) -> `finalize` (or `abort` on failure).
- Deletion: `DELETE /api/admin/media` with JSON body `{"storageKey": ...}`.
- Firebase ID token is kept in memory only and never written to disk or logs.
"""
from __future__ import annotations

import hashlib
import json
import mimetypes
import urllib.error
import urllib.request
import zipfile
from pathlib import Path
from typing import Any

MAX_MEDIA_BYTES = 20 * 1024 * 1024  # Matches D1_MEDIA_MAX_FILE_BYTES (20 MiB)

SUPPORTED_MEDIA_TYPES: dict[str, tuple[str, str]] = {
    ".jpg": ("image/jpeg", "image"),
    ".jpeg": ("image/jpeg", "image"),
    ".png": ("image/png", "image"),
    ".webp": ("image/webp", "image"),
    ".gif": ("image/gif", "image"),
    ".mp4": ("video/mp4", "video"),
    ".webm": ("video/webm", "video"),
    ".mov": ("video/quicktime", "video"),
    ".mp3": ("audio/mpeg", "audio"),
    ".m4a": ("audio/mp4", "audio"),
    ".ogg": ("audio/ogg", "audio"),
    ".wav": ("audio/wav", "audio"),
    ".pdf": ("application/pdf", "pdf"),
    ".doc": ("application/msword", "document"),
    ".docx": ("application/vnd.openxmlformats-officedocument.wordprocessingml.document", "document"),
    ".ppt": ("application/vnd.ms-powerpoint", "document"),
    ".pptx": ("application/vnd.openxmlformats-officedocument.presentationml.presentation", "document"),
    ".xls": ("application/vnd.ms-excel", "document"),
    ".xlsx": ("application/vnd.openxmlformats-officedocument.spreadsheetml.sheet", "document"),
    ".txt": ("text/plain", "document"),
    ".csv": ("text/csv", "document"),
}


class MediaValidationError(ValueError):
    """Raised when a local file fails media type, signature, or size checks."""


class MediaApiError(RuntimeError):
    """Raised when `/api/admin/media` rejects or fails a request."""

    def __init__(self, message: str, status: int = 0, code: str = ""):
        super().__init__(message)
        self.status = status
        self.code = code


def compute_file_sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def validate_upload_candidate(path: Path) -> dict[str, Any]:
    """Validate extension, size, magic signature, and compute local SHA-256 before uploading."""
    if not path.is_file():
        raise MediaValidationError(f"File does not exist: {path}")
    ext = path.suffix.lower()
    if ext not in SUPPORTED_MEDIA_TYPES:
        raise MediaValidationError(f"Unsupported media file type '{ext}' for /api/admin/media.")
    size = path.stat().st_size
    if size <= 0:
        raise MediaValidationError("Media file is empty (0 bytes).")
    if size > MAX_MEDIA_BYTES:
        raise MediaValidationError(f"File size ({size:,} bytes) exceeds the 20 MiB D1 media limit ({MAX_MEDIA_BYTES:,} bytes).")

    head = path.read_bytes()[:16]
    if ext == ".png" and not head.startswith(b"\x89PNG\r\n\x1a\n"):
        raise MediaValidationError("Invalid PNG signature.")
    if ext in (".jpg", ".jpeg") and not head.startswith(b"\xff\xd8\xff"):
        raise MediaValidationError("Invalid JPEG signature.")
    if ext == ".gif" and not (head.startswith(b"GIF87a") or head.startswith(b"GIF89a")):
        raise MediaValidationError("Invalid GIF signature.")
    if ext == ".webp" and not (head[:4] == b"RIFF" and head[8:12] == b"WEBP"):
        raise MediaValidationError("Invalid WebP signature.")
    if ext == ".pdf" and not head.startswith(b"%PDF-"):
        raise MediaValidationError("Invalid PDF signature.")
    if ext in (".docx", ".pptx", ".xlsx"):
        if not zipfile.is_zipfile(path):
            raise MediaValidationError(f"Invalid {ext.upper()} archive.")
        with zipfile.ZipFile(path) as zf:
            names = set(zf.namelist())
            if ext == ".docx" and "word/document.xml" not in names:
                raise MediaValidationError("DOCX file is missing word/document.xml.")
            if ext == ".pptx" and "ppt/presentation.xml" not in names:
                raise MediaValidationError("PPTX file is missing ppt/presentation.xml.")
    if ext == ".mp4" and b"ftyp" not in head[4:12]:
        raise MediaValidationError("Invalid MP4 signature (missing ftyp box).")
    if ext == ".webm" and not head.startswith(b"\x1a\x45\xdf\xa3"):
        raise MediaValidationError("Invalid WebM signature.")

    mime, kind = SUPPORTED_MEDIA_TYPES[ext]
    return {
        "path": str(path),
        "filename": path.name,
        "extension": ext,
        "contentType": mime or mimetypes.guess_type(path.name)[0] or "application/octet-stream",
        "kind": kind,
        "size": size,
        "sha256": compute_file_sha256(path),
    }


class D1MediaClient:
    """Client for NEB Notes `/api/admin/media` using an in-memory Admin Firebase ID token."""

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
            raise PermissionError("Admin Firebase ID token is required for /api/admin/media.")
        return self._id_token

    def _request_json(
        self,
        method: str,
        path: str,
        body: bytes | None = None,
        extra_headers: dict[str, str] | None = None,
        timeout: int = 30,
    ) -> dict[str, Any]:
        token = self._require_token()
        headers = {
            "Authorization": f"Bearer {token}",
            "Accept": "application/json",
            "Origin": self.base_url,
        }
        if extra_headers:
            headers.update(extra_headers)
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
            raise MediaApiError(msg, status=exc.code, code=code) from exc
        except Exception as exc:
            raise MediaApiError(f"Network error contacting media API: {type(exc).__name__}") from exc

    def list_media(self, query: str = "") -> dict[str, Any]:
        self._require_token()
        data = self._request_json("GET", "/api/admin/media", timeout=20)
        assets = data.get("assets", [])
        needle = (query or "").strip().casefold()
        if needle:
            assets = [
                a for a in assets
                if needle in f"{a.get('label', '')} {a.get('kind', '')} {a.get('storageKey', '')}".casefold()
            ]
        return {
            "assets": assets,
            "quota": data.get("quota"),
            "maxFileBytes": data.get("maxFileBytes", MAX_MEDIA_BYTES),
            "chunkSizeBytes": data.get("chunkSizeBytes"),
        }

    def _abort_session(self, session_id: str) -> None:
        if not session_id:
            return
        try:
            self._request_json(
                "POST",
                "/api/admin/media",
                body=json.dumps({"sessionId": session_id}).encode("utf-8"),
                extra_headers={"Content-Type": "application/json", "x-media-action": "abort"},
                timeout=15,
            )
        except Exception:
            pass

    def upload_media(self, file_path: Path, existing_assets: list[dict] | None = None) -> dict[str, Any]:
        """Upload a validated file using the D1 chunked upload protocol (`init` -> `chunk` -> `finalize`)."""
        self._require_token()
        meta = validate_upload_candidate(file_path)

        # Remote listing exposes label & size (not SHA-256), so check filename + size match accurately.
        if existing_assets:
            for asset in existing_assets:
                if asset.get("label") == meta["filename"] and asset.get("size") == meta["size"]:
                    return {
                        "duplicate": True,
                        "duplicateCheck": "filename_and_size",
                        "asset": asset,
                        "sha256": meta["sha256"],
                        "uploadedRemotely": False,
                    }

        init_payload = json.dumps({
            "filename": meta["filename"],
            "contentType": meta["contentType"],
            "size": meta["size"],
        }).encode("utf-8")
        session = self._request_json(
            "POST",
            "/api/admin/media",
            body=init_payload,
            extra_headers={"Content-Type": "application/json", "x-media-action": "init"},
            timeout=20,
        )
        session_id = str(session.get("sessionId") or "")
        chunk_size = int(session.get("chunkSizeBytes") or 0)
        expected_chunks = int(session.get("expectedChunks") or 0)
        if not session_id or chunk_size <= 0 or expected_chunks <= 0:
            raise MediaApiError("Media init returned an invalid upload session schema.")

        raw_bytes = file_path.read_bytes()
        try:
            for chunk_index in range(expected_chunks):
                start = chunk_index * chunk_size
                chunk_bytes = raw_bytes[start:start + chunk_size]
                chunk_sha256 = hashlib.sha256(chunk_bytes).hexdigest()
                last_err: Exception | None = None
                for attempt in range(2):
                    try:
                        self._request_json(
                            "POST",
                            "/api/admin/media",
                            body=chunk_bytes,
                            extra_headers={
                                "Content-Type": "application/octet-stream",
                                "x-media-action": "chunk",
                                "x-upload-session-id": session_id,
                                "x-chunk-index": str(chunk_index),
                                "x-chunk-sha256": chunk_sha256,
                            },
                            timeout=60,
                        )
                        last_err = None
                        break
                    except MediaApiError as exc:
                        last_err = exc
                        if 400 <= exc.status < 500:
                            raise
                if last_err is not None:
                    raise last_err

            final_payload = json.dumps({
                "sessionId": session_id,
                "contentType": meta["contentType"],
                "label": meta["filename"],
                "sha256": meta["sha256"],
            }).encode("utf-8")
            result = self._request_json(
                "POST",
                "/api/admin/media",
                body=final_payload,
                extra_headers={"Content-Type": "application/json", "x-media-action": "finalize"},
                timeout=30,
            )
            result["sha256"] = meta["sha256"]
            result["uploadedRemotely"] = True
            return result
        except Exception:
            self._abort_session(session_id)
            raise

    def delete_media(self, storage_key: str) -> dict[str, Any]:
        """Delete an unreferenced media object by sending `{"storageKey": ...}` in the JSON body."""
        if not storage_key or not storage_key.strip():
            raise ValueError("storageKey is required.")
        payload = json.dumps({"storageKey": storage_key.strip()}).encode("utf-8")
        return self._request_json(
            "DELETE",
            "/api/admin/media",
            body=payload,
            extra_headers={"Content-Type": "application/json"},
            timeout=20,
        )
