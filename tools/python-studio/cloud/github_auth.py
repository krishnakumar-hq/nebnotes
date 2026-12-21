"""Secure GitHub authentication using GitHub CLI (`gh`) or runtime environment tokens.

Never embeds PATs in source code, never writes tokens to disk/logs, and supports explicit disconnect.
"""
from __future__ import annotations

import json
import os
import shutil
import subprocess
import urllib.error
import urllib.request
from dataclasses import dataclass


@dataclass
class GitHubAuthSession:
    connected: bool
    can_push: bool = False
    username: str = ""
    repo: str = "krishnakumar-hq/nebnotes"
    source: str = ""
    error: str = ""


def get_github_token_secure() -> tuple[str, str]:
    """Retrieve a GitHub token from `gh` CLI or runtime env without persisting it."""
    gh = shutil.which("gh")
    if gh:
        proc = subprocess.run(
            [gh, "auth", "token"],
            capture_output=True,
            text=True,
            encoding="utf-8",
            errors="replace",
            timeout=10,
        )
        token = (proc.stdout or "").strip()
        if proc.returncode == 0 and token:
            return token, "GitHub CLI (gh)"
    for var in ("GH_TOKEN", "GITHUB_TOKEN"):
        val = os.environ.get(var, "").strip()
        if val:
            return val, f"Environment ({var})"
    return "", ""


def check_github_connection(repo: str = "krishnakumar-hq/nebnotes", token_override: str = "") -> GitHubAuthSession:
    """Verify live GitHub authentication and read/write access to the private repository."""
    token = token_override.strip()
    source = "Session" if token else ""
    if not token:
        token, source = get_github_token_secure()
    if not token:
        return GitHubAuthSession(
            connected=False,
            repo=repo,
            error="No GitHub authentication found. Sign in with `gh auth login`.",
        )

    req = urllib.request.Request(
        f"https://api.github.com/repos/{repo}",
        headers={
            "Authorization": f"Bearer {token}",
            "Accept": "application/vnd.github+json",
            "User-Agent": "NEBNotes-Python-Studio",
            "X-GitHub-Api-Version": "2022-11-28",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = json.loads(resp.read().decode("utf-8"))
        user_req = urllib.request.Request(
            "https://api.github.com/user",
            headers={
                "Authorization": f"Bearer {token}",
                "Accept": "application/vnd.github+json",
                "User-Agent": "NEBNotes-Python-Studio",
            },
        )
        username = ""
        try:
            with urllib.request.urlopen(user_req, timeout=10) as uresp:
                username = json.loads(uresp.read().decode("utf-8")).get("login", "")
        except Exception:
            username = "authenticated-user"
        if not data.get("private", False):
            return GitHubAuthSession(connected=False, can_push=False, repo=repo, source=source, error="GitHub cloud drafts are disabled because this repository is public. The python-studio-drafts branch is publicly readable. Do not store unpublished questions, answers or answer keys there. Cloud drafts require a private repository.")
        perms = data.get("permissions") or {}
        can_push = bool(perms.get("push", False))
        if not can_push:
            return GitHubAuthSession(
                connected=False,
                can_push=False,
                username=username,
                repo=repo,
                source=source,
                error="GitHub token lacks write/push permission (permissions.push=false).",
            )
        return GitHubAuthSession(connected=True, can_push=True, username=username, repo=repo, source=source)
    except urllib.error.HTTPError as exc:
        return GitHubAuthSession(connected=False, repo=repo, source=source, error=f"GitHub API HTTP {exc.code}")
    except Exception as exc:
        return GitHubAuthSession(connected=False, repo=repo, source=source, error=f"Connection check failed: {type(exc).__name__}")
