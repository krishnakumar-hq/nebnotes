# NEB Notes Python Studio — Quick Launch & User Guide

## 1. How to Open Python Studio
Double-click:
`tools\python-studio\RUN_PYTHON_STUDIO.bat`

The launcher automatically checks Python 3.10+, installs lightweight free dependencies (`Pillow` and `pypdf`), and opens the desktop Studio.

## 2. Navigation Overview (Non-Programmer Friendly)
- **Home**: Shows your live connection to GitHub, the live website (`https://nebnotes.pages.dev`), Studio version, website structure status, local drafts, and a **Run Full Health Check** button.
- **Study Content**: Choose Grade/Stream/Subject/Chapter (or TU B.Sc. CSIT Semester/Course/Unit) in official curriculum order, then build or edit content using the **Ordered Blocks (Visual)** editor or **Markdown + LaTeX Source** tab.
- **Questions and MCQs**: Create, edit, import from structured text (`Import Text…`), preview as a student (`Preview as Student`), and prepare MCQs for publication.
- **Notices and Calendar**: Create and publish official notices and Nepal-time (`Asia/Kathmandu`) B.S./A.D. calendar events.
- **Media Library**: Browse local and cloud media, validate file types and sizes (12 MB free-tier limit), and preserve animated GIFs.
- **Website Preview**: Opens the real website renderer (`/editor-preview`) with Desktop and Mobile viewport toggles.
- **Publish and Changes**: Shows destination, changed files, validation checks, and publishes via the configured website API or GitHub Pull Request (never pushes directly to `master`).
- **Diagnostics**: Checks connections, dependencies, manifest freshness, and draft integrity, with **Auto-Repair Safe Issues (With Backup)**.
- **Settings and Updates**:
  - **Refresh Website Structure**: Updates grades, subjects, chapters, CSIT courses, theme tokens, and media rules from the website.
  - **Check for Updates**: Checks the trusted GitHub repository for newer Studio versions without overwriting your drafts or settings.
