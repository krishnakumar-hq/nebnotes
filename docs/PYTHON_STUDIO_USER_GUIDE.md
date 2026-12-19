# NEB Notes Python Studio — Quick Launch & User Guide

## 1. First-time setup

Use the existing repository checkout. Do not open the older preservation copy.

Workspace:
`C:\\Krishna\\EduAPP-cloud-studio-integration`

Open PowerShell and run:

```powershell
Set-Location "C:\\Krishna\\EduAPP-cloud-studio-integration"
git status --short
```

If `git status --short` shows changes you still need, do not overwrite them. Back them up or finish the current work first.

The Studio reads the real TypeScript curriculum registries to build its catalogue. Therefore, install the repository's locked Node dependencies once from the repository root:

```powershell
npm ci --legacy-peer-deps
```

You need Git, Node.js and Python 3.10 or newer available on PATH. The repository's CI currently uses Node.js 24.

## 2. Launch Python Studio

Double-click the canonical launcher:

`tools\\python-studio\\RUN_PYTHON_STUDIO.bat`

Or launch it from PowerShell:

```powershell
& ".\\tools\\python-studio\\RUN_PYTHON_STUDIO.bat"
```

The older `scripts/Launch_NEbNotes_Universal_Content_Studio.bat` shortcut and direct `scripts/nebnotes_universal_content_studio.py` entrypoint now forward to the canonical application. The supported preview uses a dedicated `127.0.0.1` port and verifies the exact saved draft; it does not reuse an arbitrary process on `localhost:3000`.

The repository pins Node.js `24.12.0` in `.node-version` and CI uses Node.js 24. Diagnostics now show the installed Node.js version and the repository pin separately. A mismatch is an environment consistency warning, not proof that a question or content record is invalid.

On the first launch, the Windows launcher creates a local virtual environment at `tools/python-studio/.venv` and installs the free Python packages in `tools/python-studio/requirements.txt` (Pillow and pypdf). It then opens the desktop application.

If startup fails, open:

`tools\\python-studio\\logs\\startup.log`

The Studio must be launched from the actual NEB Notes Git checkout with the configured GitHub remote. Do not copy the Python Studio folder into a different directory and run it separately.

## 3. Navigation

- **Home**: Project connection status, local draft status, recent activity and health checks.
- **Study Content**: Choose Grade/Stream/Subject/Chapter or TU B.Sc. CSIT Semester/Course/Unit in the curriculum's official order. Edit using **Ordered Blocks (Visual)** or **Markdown + LaTeX Source**.
- **Questions and MCQs**: Use the dedicated School MCQ Manager to create and edit questions, import a complete parsed queue, review missing or conflicting answers/options, preview in the desktop popup or the real website renderer, save private cloud drafts, and prepare static GitHub PRs.
- **Notices and Calendar**: Work with notices and calendar events using Nepal's `Asia/Kathmandu` timezone and the repository's B.S./A.D. calendar conversion.
- **Media Library**: Review local and cloud media assets, file types and storage limits. Animated GIFs are preserved.
- **Website Preview**: Open the website's editor preview and inspect desktop/mobile layouts.
- **Publish and Changes**: Review the exact destination, validation results and changes before using the appropriate publishing route.
- **Diagnostics**: Check connections, dependencies, manifest and draft integrity. Safe repairs create a backup first.
- **Settings and Updates**: Refresh the local website manifest, check the trusted GitHub Studio version and create a backup.

## 4. Basic editing workflow

1. Open **Study Content**.
2. Browse the correct grade, stream, subject and chapter (or the CSIT semester, course and unit).
3. Open the existing item from the website library.
4. Edit existing text or add ordered blocks. Use the Markdown/LaTeX tab when that is easier.
5. Import a PDF, PPTX or DOCX where appropriate. Review the extraction report; scanned PDFs may require local OCR that is not included automatically.
6. Add images, attachments, equations, tables, diagrams or links in the intended reading order.
7. Save a local draft.
8. Open **Website Preview** and verify the content as a student would see it. The Studio starts a dedicated local Next.js development server on a free 127.0.0.1 port, waits for both the preview page and its matching saved draft JSON to respond, and only then opens the browser. It does not use a potentially unrelated service already listening on port 3000.
9. Review the exact destination and warnings before publishing.

Do not treat a successful local import as proof that the file is online. The file must be staged into the GitHub publishing branch or uploaded through the authenticated D1 media workflow. The Studio now rejects local computer paths in public payloads.

If the preview does not open, check `tools/python-studio/drafts/preview-server.log`. The error dialog includes the latest server output. Run `npm ci --legacy-peer-deps` from the repository root if the log reports that Next.js or another Node dependency is missing.\n\n## 5. Publishing routes and access

The project has different sources of truth for different content types:

- Repository-backed curriculum and static MCQ records use a reviewable GitHub Pull Request. For School MCQs, use **School MCQ Management → Prepare Static GitHub PR**; the publisher must regenerate and verify `shared/data/mcqAnswerKeyMap.ts`. Generic **Publish** intentionally blocks private `school-mcq-draft` records because answer-key exposure in the public quiz path has not been removed across every student quiz flow.
- Managed school, notice and supported CSIT content use the existing authenticated website APIs/D1 workflow.
- Calendar records use the dedicated calendar manager rather than the generic editor.

A GitHub CLI sign-in is required for the GitHub-based draft and static-content PR workflows. Sign in using `gh auth login` if the Studio reports that GitHub CLI authentication is missing.

Managed media uploads require the appropriate owner/admin Firebase session and any server-side reauthentication required by the website. The desktop app does not bypass those permissions.

The Python Studio's direct media staging limit is 12 MiB per file. Larger files should use a supported external link or another approved route; the Studio must not enable a paid storage plan automatically.

Never publish a real notice or replace public learning material until you have checked its destination and preview.

## 6. Website structure refresh and Studio updates — important distinction

**Refresh Website Structure** regenerates the manifest from the TypeScript registries in the currently open local repository. It does not independently pull the latest GitHub branch. To pick up website changes committed by someone else, update the repository checkout first, then use this button.

**Check for Updates** checks the trusted NEB Notes GitHub `master` version and shows whether a newer Studio version is available. In this version it is a checker, not an automatic installer. It does not download or replace Studio code. Back up your drafts before updating the repository or Studio files manually.

Use **Backup Studio & Drafts Now** before making significant changes.

## 7. Where to find help

- Startup log: `tools\\python-studio\\logs\\startup.log`
- User guide: `docs\\PYTHON_STUDIO_USER_GUIDE.md`
- Integration progress: `docs\\STUDIO_INTEGRATION_PROGRESS.md`
- Launcher: `tools\\python-studio\\RUN_PYTHON_STUDIO.bat`

The Studio and website support the formats actually implemented in the current renderer. PDF text extraction cannot perfectly reproduce every page layout, a scanned PDF needs OCR, a PPTX/DOCX attachment is preserved as a download, and a video file is not a video-editing timeline. The tool reports these boundaries rather than pretending that an import is lossless when it is not.
