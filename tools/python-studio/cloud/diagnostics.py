"""Diagnostics and safe auto-repair engine for NEB Notes Python Studio."""
from __future__ import annotations

import importlib.util
import json
import shutil
import subprocess
from dataclasses import dataclass, field
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

from .manifest_client import check_live_website, load_local_manifest, refresh_website_structure
from .studio_updater import backup_studio_and_drafts


@dataclass
class DiagnosticCheck:
    key: str
    title: str
    ok: bool
    detail: str
    fix_hint: str = ""
    auto_fixable: bool = False


@dataclass
class DiagnosticsReport:
    checked_at: str
    checks: list[DiagnosticCheck] = field(default_factory=list)
    recent_failures: list[dict[str, Any]] = field(default_factory=list)

    @property
    def passed_count(self) -> int:
        return sum(1 for c in self.checks if c.ok)

    @property
    def failed_count(self) -> int:
        return sum(1 for c in self.checks if not c.ok)


def _run_git_check(repo: Path, args: list[str]) -> tuple[bool, str]:
    try:
        proc = subprocess.run(
            ["git", "-C", str(repo), *args],
            capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=10,
        )
        out = (proc.stdout or proc.stderr or "").strip()
        return proc.returncode == 0, out
    except Exception as exc:
        return False, str(exc)


def run_full_diagnostics(
    *,
    repo: Path,
    studio_dir: Path,
    draft_root: Path,
    website_url: str,
    admin_connected: bool,
    github_connected: bool,
    history_file: Path | None = None,
) -> DiagnosticsReport:
    """Run all connection, dependency, manifest, draft, and media checks."""
    now = datetime.now(timezone.utc).isoformat(timespec="seconds").replace("+00:00", "Z")
    checks: list[DiagnosticCheck] = []

    # 1. Python dependencies
    missing_pkgs = [pkg for pkg in ("PIL", "pypdf") if importlib.util.find_spec(pkg) is None]
    checks.append(DiagnosticCheck(
        key="python_deps",
        title="Python Dependencies (Pillow, pypdf)",
        ok=not missing_pkgs,
        detail="All required Python packages are installed." if not missing_pkgs else f"Missing packages: {', '.join(missing_pkgs)}",
        fix_hint="Run pip install -r tools/python-studio/requirements.txt in .venv.",
        auto_fixable=bool(missing_pkgs),
    ))

    # 2. Git branch & repository check
    ok_branch, branch = _run_git_check(repo, ["rev-parse", "--abbrev-ref", "HEAD"])
    is_master = branch.strip() == "master"
    checks.append(DiagnosticCheck(
        key="git_branch",
        title="Git Repository & Safe Branch",
        ok=ok_branch and not is_master,
        detail=f"Current branch: {branch}" if ok_branch else f"Git error: {branch}",
        fix_hint="Switch to a feature branch before making repository changes; never commit directly to master." if is_master else "",
        auto_fixable=False,
    ))

    # 3. GitHub Token / Auth
    checks.append(DiagnosticCheck(
        key="github_auth",
        title="GitHub Connection",
        ok=github_connected,
        detail="GitHub token is configured and verified." if github_connected else "GitHub token is not configured (needed only for PR publishing).",
        fix_hint="Open Settings and Updates to connect your GitHub token.",
    ))

    # 4. Live website availability
    web_ok, status_code, web_detail = check_live_website(website_url)
    checks.append(DiagnosticCheck(
        key="live_website",
        title="Live Website Reachability",
        ok=web_ok,
        detail=web_detail,
        fix_hint="Check your internet connection or verify the website URL in Settings." if not web_ok else "",
    ))

    # 5. Admin D1 Connection
    checks.append(DiagnosticCheck(
        key="d1_admin",
        title="Website Admin Publishing Connection",
        ok=admin_connected,
        detail="Admin session token is connected." if admin_connected else "Admin token not connected (optional for local drafting; required for publishing notices/D1 content).",
        fix_hint="Click 'Connect Admin' in Publish or Settings when ready to publish.",
    ))

    # 6. Website Manifest Freshness
    manifest = load_local_manifest(repo)
    manifest_ok = bool(manifest and manifest.get("subjects") and manifest.get("chapters"))
    checks.append(DiagnosticCheck(
        key="website_manifest",
        title="Website Structure Manifest",
        ok=manifest_ok,
        detail=(
            f"Loaded {len(manifest.get('subjects', []))} subjects and {len(manifest.get('chapters', []))} chapters."
            if manifest_ok else "Website structure manifest is missing or incomplete."
        ),
        fix_hint="Click 'Refresh Website Structure' or run Auto-Repair.",
        auto_fixable=not manifest_ok,
    ))

    # 7. Local Drafts Integrity
    bad_drafts: list[str] = []
    draft_count = 0
    if draft_root.is_dir():
        for p in draft_root.glob("*.json"):
            if p.name in ("recovery.json", "publishing-history.json"):
                continue
            draft_count += 1
            try:
                json.loads(p.read_text(encoding="utf-8"))
            except Exception:
                bad_drafts.append(p.name)
    checks.append(DiagnosticCheck(
        key="local_drafts",
        title="Local Drafts Integrity",
        ok=not bad_drafts,
        detail=f"{draft_count} local draft(s) valid." if not bad_drafts else f"Corrupted draft JSON: {', '.join(bad_drafts)}",
        fix_hint="Back up and quarantine corrupted draft files." if bad_drafts else "",
        auto_fixable=bool(bad_drafts),
    ))

    # 8. Node.js version and repository pin (preview, TSX publishing & manifest refresh)
    node_path = shutil.which("node")
    detected_node = ""
    node_error = ""
    if node_path:
        try:
            node_result = subprocess.run(
                [node_path, "--version"], capture_output=True, text=True,
                encoding="utf-8", errors="replace", timeout=5,
            )
            if node_result.returncode == 0:
                detected_node = (node_result.stdout or node_result.stderr).strip()
            else:
                node_error = (node_result.stderr or node_result.stdout).strip()
        except Exception as exc:
            node_error = str(exc)
    pin_file = repo / ".node-version"
    pinned_node = pin_file.read_text(encoding="utf-8").strip() if pin_file.is_file() else ""
    node_ok = bool(node_path and detected_node)
    node_matches_pin = bool(node_ok and pinned_node and detected_node.lstrip("v") == pinned_node.lstrip("v"))
    if not node_path:
        node_detail = "Node.js was not found on PATH; preview and TypeScript publishing need Node.js."
        node_hint = "Install Node.js, reopen PowerShell, and run the Studio launcher again."
    elif not node_ok:
        node_detail = f"Found Node.js at {node_path}, but could not read its version. {node_error}".strip()
        node_hint = "Repair Node.js and confirm 'node --version' works in PowerShell."
    elif pinned_node and not node_matches_pin:
        node_detail = f"Detected {detected_node} at {node_path}; repository pin is {pinned_node} (.node-version). CI uses Node.js 24."
        node_hint = f"Use Node.js {pinned_node} for an exact match with this repository and CI. The detected version is installed; this is a version-alignment warning."
    else:
        node_detail = f"Detected {detected_node} at {node_path}; matches the repository runtime pin." if pinned_node else f"Detected {detected_node} at {node_path}; no .node-version pin is set."
        node_hint = ""
    checks.append(DiagnosticCheck(
        key="node_runtime",
        title="Node.js Runtime (Preview & Sync)",
        ok=node_ok and (not pinned_node or node_matches_pin),
        detail=node_detail,
        fix_hint=node_hint,
    ))

    recent_failures: list[dict[str, Any]] = []
    if history_file and history_file.is_file():
        try:
            rows = json.loads(history_file.read_text(encoding="utf-8"))
            if isinstance(rows, list):
                recent_failures = [r for r in rows if isinstance(r, dict) and r.get("status") == "failed"][-10:]
        except Exception:
            pass

    return DiagnosticsReport(checked_at=now, checks=checks, recent_failures=recent_failures)


def auto_repair_issues(repo: Path, studio_dir: Path, draft_root: Path) -> list[str]:
    """Perform safe deterministic repairs after creating a full backup."""
    actions: list[str] = []
    backup_dir = backup_studio_and_drafts(studio_dir, draft_root)
    actions.append(f"Created safety backup at {backup_dir}")

    # Repair 1: Refresh missing/corrupt website manifest
    manifest = load_local_manifest(repo)
    if not manifest or not manifest.get("subjects"):
        res = refresh_website_structure(repo)
        if res.ok:
            actions.append(f"Refreshed website structure manifest ({res.subject_count} subjects, {res.chapter_count} chapters).")
        else:
            actions.append(f"Could not refresh manifest: {res.error}")

    # Repair 2: Quarantine malformed draft JSON files instead of deleting them
    if draft_root.is_dir():
        quarantine = draft_root / "quarantine"
        for p in draft_root.glob("*.json"):
            if p.name in ("recovery.json", "publishing-history.json"):
                continue
            try:
                json.loads(p.read_text(encoding="utf-8"))
            except Exception:
                quarantine.mkdir(parents=True, exist_ok=True)
                shutil.move(str(p), str(quarantine / p.name))
                actions.append(f"Moved unreadable draft {p.name} to {quarantine} (backup preserved).")

    return actions
