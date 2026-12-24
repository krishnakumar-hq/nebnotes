"""Distinct Studio Update Checker for NEB Notes Python Studio.

Checks the configured trusted GitHub repository (`krishnakumar-hq/nebnotes`) for
newer `tools/python-studio/VERSION`, creates a full backup of Studio code & user settings/drafts,
and stages updates safely without overwriting user drafts or local configuration.
"""
from __future__ import annotations

import json
import shutil
import urllib.request
from dataclasses import dataclass, field
from datetime import datetime, timezone
from pathlib import Path

TRUSTED_REPO = "krishnakumar-hq/nebnotes"
RAW_VERSION_URL = f"https://raw.githubusercontent.com/{TRUSTED_REPO}/master/tools/python-studio/VERSION"
COMMITS_API_URL = f"https://api.github.com/repos/{TRUSTED_REPO}/commits?path=tools/python-studio&per_page=5"


@dataclass
class StudioUpdateCheck:
    ok: bool
    installed_version: str
    available_version: str = ""
    update_available: bool = False
    recent_changes: list[str] = field(default_factory=list)
    error: str = ""
    source_repo: str = TRUSTED_REPO


def read_installed_version(studio_dir: Path) -> str:
    vf = studio_dir / "VERSION"
    if vf.is_file():
        return vf.read_text(encoding="utf-8").strip() or "2.1.0"
    return "2.1.0"


def _parse_semver(ver: str) -> tuple[int, ...]:
    parts = []
    for seg in ver.strip().lstrip("v").split("."):
        try:
            parts.append(int(seg))
        except ValueError:
            parts.append(0)
    return tuple(parts)


def check_for_studio_updates(studio_dir: Path, timeout: int = 10) -> StudioUpdateCheck:
    """Compare installed Studio VERSION against trusted GitHub master."""
    installed = read_installed_version(studio_dir)
    try:
        req = urllib.request.Request(RAW_VERSION_URL, headers={"User-Agent": "NEBNotesStudio/2.3.0"})
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            available = resp.read().decode("utf-8").strip()
    except Exception as exc:
        return StudioUpdateCheck(
            ok=False,
            installed_version=installed,
            error=f"Could not check GitHub updates ({TRUSTED_REPO}): {exc}",
        )

    changes: list[str] = []
    try:
        creq = urllib.request.Request(
            COMMITS_API_URL,
            headers={"User-Agent": "NEBNotesStudio/2.3.0", "Accept": "application/vnd.github+json"},
        )
        with urllib.request.urlopen(creq, timeout=timeout) as resp:
            commits = json.loads(resp.read().decode("utf-8"))
            if isinstance(commits, list):
                for c in commits[:5]:
                    sha = str(c.get("sha", ""))[:7]
                    msg = str((c.get("commit") or {}).get("message", "")).splitlines()[0]
                    changes.append(f"{sha}: {msg}")
    except Exception:
        pass

    return StudioUpdateCheck(
        ok=True,
        installed_version=installed,
        available_version=available,
        update_available=_parse_semver(available) > _parse_semver(installed),
        recent_changes=changes,
    )


def backup_studio_and_drafts(studio_dir: Path, draft_root: Path) -> Path:
    """Create a timestamped backup of Studio code, settings, and local drafts."""
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    backup_dir = studio_dir / ".studio-backups" / f"backup-{stamp}"
    backup_dir.mkdir(parents=True, exist_ok=True)
    for item in ("nebnotes_studio.py", "VERSION", "requirements.txt", "RUN_PYTHON_STUDIO.bat"):
        src = studio_dir / item
        if src.is_file():
            shutil.copy2(src, backup_dir / item)
    cloud_src = studio_dir / "cloud"
    if cloud_src.is_dir():
        shutil.copytree(cloud_src, backup_dir / "cloud", ignore=shutil.ignore_patterns("__pycache__", "*.pyc"), dirs_exist_ok=True)
    if draft_root.is_dir():
        shutil.copytree(draft_root, backup_dir / "drafts", ignore=shutil.ignore_patterns("*.log"), dirs_exist_ok=True)
    return backup_dir
