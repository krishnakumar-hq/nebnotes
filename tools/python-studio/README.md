# NEB Notes Nepal — Universal Python Content Studio

This is the Windows desktop authoring and publishing tool for the NEB Notes Nepal website and TU B.Sc. CSIT resources.

Repository: https://github.com/krishnakumar-hq/nebnotes  
Website: https://nebnotes.pages.dev

## Important: use the correct repository checkout

The cloud-first Universal Python Studio was merged into **master** through [PR #66](https://github.com/krishnakumar-hq/nebnotes/pull/66). The merge commit is `524ae1d7e3d497e26d320413f53ed8e0554209fb`. Use the master branch for the current supported version.

The integration checkout currently used for this work is:

- C:\Krishna\EduAPP-cloud-studio-integration

The older C:\Krishna\EduAPP checkout is a separate preservation checkout and does not contain the latest Studio branch work. Do not overwrite it to install this version.

Use the existing integration checkout at `C:\Krishna\EduAPP-cloud-studio-integration` and update it to the latest `master` branch before launching. Keep the separate preservation checkout `C:\Krishna\EduAPP` untouched.

## 1. Requirements

- Windows 10 or 11.
- Python 3.10 or newer, with Tkinter available.
- Git for Windows.
- GitHub CLI (gh), signed in to the GitHub account that has write access to krishnakumar-hq/nebnotes.
- Node.js and npm for TypeScript/static registry publishing and website preview.
- The repository's Node dependencies installed when using TypeScript patching, MCQ answer-key generation, or the local website renderer. npm workspaces may hoist TypeScript/tsx under root node_modules; the Studio supports both root-hoisted and legacy web-local layouts.

The launcher creates a Python virtual environment under tools/python-studio/.venv and installs the pinned Pillow dependency. It also writes a startup log under tools/python-studio/logs. These are local runtime files, not website content.

## 2. Sync the correct branch before launching

The Studio is now part of `master` (PR #66 is merged). GitHub commits do not automatically update a copy already on your computer.

When using GitHub Desktop:
1. Open the repository `nebnotes` from `C:\Krishna\EduAPP-cloud-studio-integration`.
2. Click **Fetch origin**.
3. Select **master** in the Current Branch menu.
4. Click **Pull origin** to update the integration checkout to the merged Studio release.
5. Confirm the Current Branch label says `master` and the latest commit includes PR #66. Do not alter the separate preservation checkout `C:\Krishna\EduAPP`.

If this repository is not already listed in GitHub Desktop, add the existing local repository by selecting that folder; do not clone over or replace either existing checkout.

## 3. Launch the app

Open the synced repository checkout in File Explorer, open the tools folder, then open python-studio.

Double-click **RUN_PYTHON_STUDIO.bat**.

On first launch, the batch file checks for Python 3.10+, creates the .venv folder, installs requirements, then opens NEB Notes Nepal — Universal Content Studio. If startup fails, check tools/python-studio/logs/startup.log.

Do not launch the old Python editor from a different checkout. The application determines its repository root relative to its own file location, so it must be inside the NEB Notes repository.

## 4. Connect to GitHub cloud drafts

The Studio retrieves GitHub authentication from GitHub CLI or the GH_TOKEN / GITHUB_TOKEN process environment. The recommended method is GitHub CLI sign-in. The app checks that the account can write to the private repository before enabling cloud draft operations.

The cloud draft store is the separate branch:

https://github.com/krishnakumar-hq/nebnotes/tree/python-studio-drafts

Use the Studio's **Save to Cloud** action to create or update a remote draft. Use **Cloud Drafts & Revs** to find drafts, review revisions, and restore an earlier version. Cloud drafts are saved under content-studio/drafts, with revision snapshots under content-studio/revisions and an index under content-studio/metadata.

**Do not merge python-studio-drafts into master.** It is a private data-storage branch, not a software feature branch. It is intentionally separate from the website's production code.

### Local drafts versus cloud drafts — read this carefully

The current implementation still has local recovery behavior:

- The **Save Draft** action writes to the local tools/python-studio/drafts folder.
- The editor's automatic recovery also writes local draft and recovery JSON files.
- Those local draft folders are ignored by Git and are not published to the website.
- **Save to Cloud** writes to GitHub's python-studio-drafts branch and creates remote revision history.

Therefore, the current application is cloud-capable, but it is not a zero-local-draft-storage application. Use **Save to Cloud** and **Cloud Drafts & Revs** for persistent, cross-device drafts. Do not mistake the local Save Draft status for a remote GitHub save. The application still keeps local recovery data unless that behavior is changed in a later code update.

## 5. Sync existing website content

1. Open **Site Library & Sync**.
2. Connect an Admin Firebase ID token using the in-app prompt.
3. Select **Sync Now / Refresh Website**.
4. Check every source status shown at the top before editing. A source marked unavailable is not an empty source; it means that source was not retrieved.
5. Filter by grade, stream, subject, chapter, semester, course, unit, content type, status, and source.
6. Open a record only after verifying its title, ID, source, destination, and version.

Important limitation: the Python Studio does **not** currently provide its own Firebase sign-in flow or fetch this token from your browser session. The in-app prompt only accepts a short-lived Admin Firebase ID token that you already obtained through an approved administrator process. If you do not have a safe, approved way to obtain that token, do not try to copy secrets from browser storage or paste credentials into chat; the live D1/CSIT/calendar/media features cannot be used until a proper sign-in flow is added. GitHub cloud drafts and repository PR publishing are separate and use GitHub authentication.

The Admin Firebase ID token is short-lived and is held in memory by the Python app. Do not place it in a source file, GitHub draft, screenshot, or plain-text configuration. Disconnect or close the app when finished.

The mirror loads repository-backed JSON and static TypeScript registries locally. The TypeScript registry export is generated by `scripts/export-studio-static-catalog.ts`; it keeps large school and CSIT data out of the Cloudflare Pages Edge API bundle. Authenticated Website Studio Library, D1 school content, CSIT, calendar, and media data are retrieved from their dedicated Admin APIs. This source-aware view does not make every legacy aggregator or external asset writable. Respect the source status and read-only warnings shown by the app.

### Existing static notices and results

The Site Library includes the public TypeScript registries `NOTICES` and `OFFICIAL_RESULTS`. They appear as source **static** and are repository-backed records, not D1 items. Open a static notice or result and use **Publish · Create GitHub PR** to update that exact record. The generic editor updates the title, summary, and the primary body field (`details` for a notice or `gradingSystemSummary` for a result); the other structured fields, official links, portals, SMS instructions, dates, images, attachments and metadata are retained unchanged. For other structured static records (such as nested question steps, MCQs, model-paper sections or note outlines), the generic text editor refuses a body change unless it has a lossless primary text field. Use the dedicated manager where available; otherwise keep the structured body unchanged. Changes are not live until the generated PR is reviewed and merged.

D1-managed notices/results remain separate and are updated using **Update in D1 (Admin)** after confirming the source is `cloudflare-d1`.

## 6. Which workflow should be used?

### School notes, questions, worked examples, assignments and model papers

Use **Study Content**. Select Grade → Stream → Subject → Chapter, then choose the material type. Write the complete chapter in **Markdown + LaTeX Source**. For a question/answer item, put the exam question in **Question / prompt** and its answer or worked solution in the main source editor. Use **New item in this lesson** for the next separate question.

Each material type is an independent item under the selected lesson. Switching types saves the current item and reopens the matching item for that same lesson. If the primary local save fails, the selection change is cancelled and the editor is retained; do not close the app until the save error has been resolved.

Use **Lesson Materials…** to see and reopen all saved items for the current Grade/Stream/Subject/Chapter/Topic. Use **MCQs for this lesson…** (or **Questions and MCQs** in navigation) to create MCQs. Batch import saves every parsed MCQ as a separate private item under that exact lesson; 22 parsed questions become 22 individually identified lesson items. Public MCQ release remains disabled until answer checking is safely server-side.

The source editor is the normal authoring path. **Visual Layout** is an optional alternative for arranging headings, paragraphs, equations, lists, tables, diagrams and attachments. You do not need to manually create visual blocks when writing Markdown + LaTeX. **Optional metadata (Advanced)** is structured JSON for site fields; most authors should leave it unchanged. **Templates…** inserts a previewed outline at the cursor and does not generate academic answers.

Use **Preview in website renderer** before publishing. Use **Publish · Create GitHub PR** to stage repository-backed content in a separate branch and open a pull request. It does not merge the pull request and does not deploy production.

### Existing School content stored in Cloudflare D1

Use **Site Library & Sync** to identify the record and verify its source and version. The source-aware **Update in D1 (Admin)** action routes D1 records through the appropriate endpoint and honours version conflicts. It requires a valid Admin Firebase ID token.

Do not use the generic composer to try to overwrite an arbitrary legacy TypeScript record. Static records and D1-managed records are different storage systems.

### School MCQs

Use **School MCQs**. Sync the question list, select the exact grade, subject, chapter, and record, then edit the question, four options, correct answer, explanation, marks, and difficulty.

- **Save Cloud Draft** stores an unpublished MCQ draft on python-studio-drafts.
- **Preview in Website Renderer** opens the current MCQ in the real NEB Notes website UI; student feedback and the explanation stay hidden until an answer is checked.
- **Prepare Static GitHub PR** updates the static question registry, regenerates and verifies `MCQ_ANSWER_KEY_MAP`, and opens a reviewable feature-branch PR. The workflow stops with an explicit error if tsx is missing or the generated map does not contain the new question ID.

MCQ answer keys are security-sensitive. Do not put student-visible answer keys into a public client bundle without the repository's answer-key handling. Review the generated PR diff and preview before merging.

### TU B.Sc. CSIT

Use **CSIT Manager** for the dedicated bachelor resource types: notes, textbook questions, solved questions, practical labs, assignments, MCQs, important questions, past questions, and resources.

Connect the Admin token, refresh the resource list, select a record, and review its source and version before editing.

- **Cloudflare D1** records may use **Save D1 Resource**. This is an authenticated update of the existing D1 record; the adapter retains the ID, version, questions, attachments and ordered blocks.
- **Static / server-static** records must use **Prepare Static GitHub PR**. The Studio locates the repository source, preserves unrelated fields, creates a feature branch and opens a reviewable PR. Review the exact diff before merging.
- **Legacy Firestore** records are read-only in this manager. They are not copied to D1.

The generic Create content publisher is blocked when an existing website record is open. This prevents the Studio from silently creating a duplicate instead of updating the record's original source.

### Notices, results and academic calendar

Use **Calendar (D1)** for calendar events and the Notices & Results tab for notices/results. Check dates, source URLs, verification status, audience, priority, and publication status before saving.

### Media

Use **Media library** or **Cloud Media (D1)** for managed assets. Connect the Admin token first. Supported files include images/GIFs, MP4/WebM, PDF, PPTX, and DOCX. The media client validates the file and uploads in chunks; it reports the remote result. Do not assume a local file was uploaded merely because it was selected.

## 7. How publishing reaches the website

There are two distinct publishing paths:

**Managed D1 content:** The authenticated Studio sends the record to the matching website Admin API. This can update D1 immediately, subject to server-side authorization and validation. Preview the destination and verify it on the live website.

**Repository-backed static content:** The Studio creates a feature branch and GitHub pull request. Review the full diff, check that the destination and generated indexes are correct, inspect the Cloudflare Pages preview, and merge only after required checks pass. The merge triggers the repository's configured deployment workflow. The Python Studio itself never pushes directly to master and never performs a production deployment.

A GitHub pull request being created is not the same as a page being published. For PR-based content, the PR must be reviewed and merged before the production website changes.

## 8. Authentication and troubleshooting

- **GitHub cloud save fails:** verify GitHub CLI is signed in to the correct account and that the account has write access to the private repository.
- **Site Library shows unavailable sources:** connect a fresh Admin Firebase ID token and sync again. Do not interpret an unavailable source as zero records.
- **D1 save returns a version conflict:** reload the current website record, compare versions, then re-apply the intended edit. Do not force an overwrite.
- **Static PR cannot be prepared:** verify Git, GitHub CLI, Node.js, repository remote access, and the `tsx` dependency under root `node_modules` (npm workspace-hoisted) or `web/node_modules`. Run `npm ci --legacy-peer-deps` from the repository root if needed.
- **Website preview does not open:** launch with `tools/python-studio/RUN_PYTHON_STUDIO.bat`. The renderer binds to a dedicated `127.0.0.1` port; check `tools/python-studio/drafts/preview-server.log` and confirm root Node dependencies are installed with `npm ci --legacy-peer-deps`.
- **MCQ answer-key map generation fails:** the publisher checks root-hoisted and web-local TSX paths, then verifies that the generated map contains the MCQ ID. Run `npm ci --legacy-peer-deps` at the repository root if dependencies are missing, then retry.
- **Launcher fails:** read tools/python-studio/logs/startup.log.

Never paste access tokens into GitHub issues, pull-request descriptions, content drafts, screenshots, or this documentation.

## 9. Current verification limits

This documentation describes the Studio now merged into `master` through PR #66. GitHub Actions passed the full Python Studio unit-test step, TypeScript AST patcher verification, security suites, TypeScript typecheck, standard Next.js build, Cloudflare Pages build, disposable local D1 migrations, and browser tests on the merged PR head. This is strong code-level verification, but it is not a complete live production acceptance test.

Still not verified end-to-end:

- Authenticated, non-destructive live reads and writes against production Studio Library, school D1, CSIT, calendar, and media APIs.
- A real managed-media upload and retrieval.
- A controlled content update, version-conflict test, restore, PR preview review, merge, and live-page verification.

The Studio does not yet provide its own Firebase administrator sign-in. D1/CSIT/calendar/media operations therefore remain unavailable unless you obtain a short-lived Admin Firebase ID token through an approved secure process. GitHub cloud drafts and GitHub PR publishing use GitHub CLI authentication and do not require that Firebase token.
