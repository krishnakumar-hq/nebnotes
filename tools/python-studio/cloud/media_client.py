"""Authenticated client for NEB Notes D1 Managed Media Library (`/api/admin/media`).

Verified backend: Cloudflare D1 `MEDIA_DB` (`nebnotes-media-prod`), 20 MiB max file size, 400 MiB quota.
Never stores or logs Firebase ID tokens on disk.
"""
from __future__ import annotations

import hashlib
import json
import mimetypes
import urllib.error
import urllib.parse
import urllib.request
import uuid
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


def compute_file_sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(65536), b""):
            h.update(chunk)
    return h.hexdigest()


def validate_upload_candidate(path: Path) -> dict[str, Any]:
    """Validate extension, size, magic signature, and SHA-256 before uploading."""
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


def _encode_multipart(field_name: str, filename: str, content_type: str, data: bytes) -> tuple[str, bytes]:
    boundary = f"----NEBNotesBoundary{uuid.uuid4().hex}"
    body = (
        f"--{boundary}\r\n"
        f'Content-Disposition: form-data; name="{field_name}"; filename="{filename}"\r\n'
        f"Content-Type: {content_type}\r\n\r\n"
    ).encode("utf-8") + data + f"\r\n--{boundary}--\r\n".encode("utf-8")
    return f"multipart/form-data; boundary={boundary}", body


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

    def list_media(self, query: str = "") -> dict[str, Any]:
        token = self._require_token()
        req = urllib.request.Request(
            f"{self.base_url}/api/admin/media",
            headers={"Authorization": f"Bearer {token}", "Accept": "application/json"},
        )
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        assets = data.get("assets", [])
        needle = (query or "").strip().casefold()
        if needle:
            assets = [
                a for a in assets
                if needle in f"{a.get('label', '')} {a.get('kind', '')} {a.get('storageKey', '')}".casefold()
            ]
        return {"assets": assets, "quota": data.get("quota"), "maxFileBytes": data.get("maxFileBytes", MAX_MEDIA_BYTES)}

    def upload_media(self, file_path: Path, existing_assets: list[dict] | None = None) -> dict[str, Any]:
        token = self._require_token()
        meta = validate_upload_candidate(file_path)
        if existing_assets:
            for asset in existing_assets:
                if asset.get("label") == meta["filename"] and asset.get("size") == meta["size"]:
                    return {"duplicate": True, "asset": asset, "sha256": meta["sha256"], "uploadedRemotely": False}

        ctype, body = _encode_multipart("file", meta["filename"], meta["contentType"], file_path.read_bytes())
        req = urllib.request.Request(
            f"{self.base_url}/api/admin/media",
            data=body,
            headers={
                "Authorization": f"Bearer {token}",
                "Content-Type": ctype,
                "Origin": self.base_url,
            },
            method="POST",
        )
        with urllib.request.urlopen(req, timeout=60) as resp:
            result = json.loads(resp.read().decode("utf-8"))
        result["sha256"] = meta["sha256"]
        result["uploadedRemotely"] = True
        return result

    def delete_media(self, storage_key: str) -> dict[str, Any]:
        token = self._require_token()
        encoded = urllib.parse.quote(storage_key, safe="")
        req = urllib.request.Request(
            f"{self.base_url}/api/admin/media?file={encoded}",
            headers={"Authorization": f"Bearer {token}", "Origin": self.base_url},
            method="DELETE",
        )
        with urllib.request.urlopen(req, timeout=20) as resp:
            return json.loads(resp.read().decode("utf-8"))
