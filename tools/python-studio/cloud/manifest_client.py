"""Website-to-Studio manifest loader and structure refresh client."""
from __future__ import annotations

import json
import subprocess
import urllib.request
from dataclasses import dataclass
from pathlib import Path
from typing import Any

MANIFEST_REL_PATH = "shared/data/studioManifest.json"
EXPORTER_REL_PATH = "scripts/export-website-manifest.ts"
RUNNER_REL_PATH = "scripts/run-tsx.cjs"


@dataclass
class ManifestRefreshResult:
    ok: bool
    source: str
    schema_version: str = ""
    generated_at: str = ""
    subject_count: int = 0
    chapter_count: int = 0
    bachelor_course_count: int = 0
    error: str = ""
    manifest: dict[str, Any] | None = None


def load_local_manifest(repo: Path) -> dict[str, Any] | None:
    """Load `shared/data/studioManifest.json` if present and valid."""
    path = repo / MANIFEST_REL_PATH
    if not path.is_file():
        return None
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else None
    except Exception:
        return None


def refresh_website_structure(repo: Path, timeout: int = 60) -> ManifestRefreshResult:
    """Regenerate `shared/data/studioManifest.json` from the repository's real registries."""
    runner = repo / RUNNER_REL_PATH
    exporter = repo / EXPORTER_REL_PATH
    if runner.is_file() and exporter.is_file():
        try:
            proc = subprocess.run(
                ["node", str(runner), EXPORTER_REL_PATH, "--write"],
                cwd=repo,
                capture_output=True,
                text=True,
                encoding="utf-8",
                errors="replace",
                timeout=timeout,
            )
            if proc.returncode == 0:
                manifest = load_local_manifest(repo)
                if manifest:
                    return ManifestRefreshResult(
                        ok=True,
                        source="local-registries",
                        schema_version=str(manifest.get("schemaVersion", "")),
                        generated_at=str(manifest.get("generatedAt", "")),
                        subject_count=len(manifest.get("subjects") or []),
                        chapter_count=len(manifest.get("chapters") or []),
                        bachelor_course_count=len(manifest.get("bachelorCourses") or []),
                        manifest=manifest,
                    )
            err = (proc.stderr or proc.stdout or "Manifest export failed").strip()
            return ManifestRefreshResult(ok=False, source="local-registries", error=err[-600:])
        except Exception as exc:
            return ManifestRefreshResult(ok=False, source="local-registries", error=str(exc))

    # Fallback: try reading existing local manifest
    existing = load_local_manifest(repo)
    if existing:
        return ManifestRefreshResult(
            ok=True,
            source="cached-manifest",
            schema_version=str(existing.get("schemaVersion", "")),
            generated_at=str(existing.get("generatedAt", "")),
            subject_count=len(existing.get("subjects") or []),
            chapter_count=len(existing.get("chapters") or []),
            bachelor_course_count=len(existing.get("bachelorCourses") or []),
            manifest=existing,
        )
    return ManifestRefreshResult(ok=False, source="none", error="Website manifest exporter and cached manifest are both missing.")


def check_live_website(url: str = "https://nebnotes.pages.dev", timeout: int = 10) -> tuple[bool, int, str]:
    """Verify the live public website responds with HTTP 2xx/3xx."""
    target = url.rstrip("/") + "/sitemap.xml"
    req = urllib.request.Request(target, headers={"User-Agent": "NEBNotesStudio/2.1"})
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return True, int(resp.status), f"Live website reachable (HTTP {resp.status})."
    except Exception as exc:
        return False, 0, f"Could not reach {target}: {exc}"
