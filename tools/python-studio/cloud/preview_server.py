"""Reliable loopback helpers for the Python Studio website preview."""
from __future__ import annotations

import json
import os
import re
import socket
from urllib.error import HTTPError, URLError
from urllib.request import ProxyHandler, Request, build_opener


_PREVIEW_ID = re.compile(r"^[a-f0-9]{32}$")

_EXISTING_SERVER_PORT = re.compile(
    r"You can access the existing server at http://127\\.0\\.0\\.1:(\\d{1,5})\\b",
    re.IGNORECASE,
)


def find_existing_preview_port(server_output: str) -> int | None:
    """Read the loopback port from Next.js' explicit existing-server message."""
    if not isinstance(server_output, str) or not server_output:
        return None
    matches = list(_EXISTING_SERVER_PORT.finditer(server_output))
    for match in reversed(matches):
        try:
            port = int(match.group(1))
        except (TypeError, ValueError):
            continue
        if 1 <= port <= 65535:
            return port
    return None



def build_preview_server_env(base_env: dict[str, str] | None = None) -> dict[str, str]:
    """Mark a child Next.js process as the Studio preview and isolate its distDir."""
    environment = dict(os.environ if base_env is None else base_env)
    environment["NEBNOTES_PYTHON_STUDIO_PREVIEW"] = "1"
    return environment



def find_available_loopback_port() -> int:
    """Ask the OS for an available IPv4 loopback TCP port."""
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as listener:
        listener.bind(("127.0.0.1", 0))
        return int(listener.getsockname()[1])


def build_preview_urls(port: int, preview_id: str) -> tuple[str, str]:
    """Return the browser page and private draft URLs for one local preview."""
    if not 1 <= int(port) <= 65535:
        raise ValueError("Preview port must be between 1 and 65535.")
    if not _PREVIEW_ID.fullmatch(str(preview_id or "")):
        raise ValueError("Preview ID must be a 32-character lowercase hexadecimal value.")
    origin = f"http://127.0.0.1:{int(port)}"
    return (
        f"{origin}/editor-preview?id={preview_id}",
        f"{origin}/__editor-preview/{preview_id}.json",
    )


def preview_server_ready(
    page_url: str,
    draft_url: str,
    expected_id: str,
    timeout: float = 1.5,
) -> bool:
    """Require both the Next.js preview page and its exact draft JSON to respond."""
    if not _PREVIEW_ID.fullmatch(str(expected_id or "")):
        return False

    # Bypass configured system proxies: these requests must stay on loopback.
    opener = build_opener(ProxyHandler({}))
    headers = {"Cache-Control": "no-cache", "Pragma": "no-cache"}
    try:
        page_request = Request(page_url, headers=headers)
        with opener.open(page_request, timeout=timeout) as response:
            if response.status != 200:
                return False
            if response.headers.get_content_type() not in {"text/html", "application/xhtml+xml"}:
                return False
            page_html = response.read(64 * 1024).lower()
            if b"<html" not in page_html:
                return False

        draft_request = Request(draft_url, headers=headers)
        with opener.open(draft_request, timeout=timeout) as response:
            if response.status != 200:
                return False
            if response.headers.get_content_type() != "application/json":
                return False
            payload = json.loads(response.read().decode("utf-8"))
        return isinstance(payload, dict) and payload.get("id") == expected_id
    except (HTTPError, URLError, OSError, TimeoutError, ValueError, json.JSONDecodeError):
        return False
