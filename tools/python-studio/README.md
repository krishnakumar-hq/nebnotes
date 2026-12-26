# NEB Notes Nepal — Universal Python Content Studio

This is the Windows desktop authoring and publishing tool for the NEB Notes Nepal website and TU B.Sc. CSIT resources.

Repository: https://github.com/krishnakumar-hq/nebnotes  
Website: https://nebnotes.pages.dev

## Which Studio version should you run?

### 2.3.0 draft safety and Windows installation

- The default local draft location is `%LOCALAPPDATA%\NEBNotesNepal\ContentStudio\Drafts`, outside the repository checkout.
- On first launch, legacy drafts in `tools/python-studio/drafts` and `%USERPROFILE%\\.nebnotes-content-editor\\drafts` are copied into the new location. Original files are retained; identical files are skipped and filename collisions are copied under `Legacy Imports` without overwriting the active draft.
- Additions include the dedicated Windows PowerShell installation/update guide at `docs/PYTHON_STUDIO_WINDOWS_INSTALL_UPDATE.md`.
- The repository is currently public. The app's GitHub authentication check disables cloud draft storage for public repositories; do not store unpublished questions, answers, answer keys or other private drafts on any branch of this repository.

### 2.2.6 authoring workspace fixes

- The Study Content page now has its own vertical scrollbar and supports mouse-wheel scrolling without replacing the text editor's own scrollbar.
- The Markdown + LaTeX source editor has a visible border and a larger 360-pixel writing area on initial load. It remains resizable with **Expand writing area…**; use **Ctrl+S** to save a draft and **Ctrl+Shift+E** to open the expanded editor.
- Image/document preview details are shown below the writing area so they do not push the editor out of view. Adding more than one image to the same Chapter Notes body is supported; each image is inserted at the current text cursor and is retained as a separate Markdown image reference.
- Asset hashing is streamed in chunks to avoid reading the entire media file into an additional in-memory buffer. The existing per-image validation limit remains **5 MB**; there is no promise of unlimited storage or unlimited file size. Keep total repository, build and hosting limits in mind.
- **New item in this lesson** verifies the selected lesson, asks before moving on when there is authored content, and saves the current item privately before clearing the editor.
- **Reset current item…** asks for confirmation, saves the current authored item as a private draft first, then clears only the open form. It does not delete previous drafts, uploaded assets or published content.

### 2.2.5 authoring changes

- Main Markdown + LaTeX source is the primary authoring surface; use **Expand writing area…** for a resizable writing window. The main body, MCQ question, MCQ explanation, and both MCQ batch paste areas have vertical scrollbars.
- The main Studio and import windows fit the current display height instead of forcing a 900-pixel-tall window. Empty media preview space is hidden until an attachment is inserted.
- **Chapter Notes is free-form for School and CSIT.** Keep theory, definitions, theorems, solved questions and answers, derivations, numericals and media together in one Markdown + LaTeX document. No question-count or phrase detector blocks Chapter Notes.
- **Publish creates a review-ready PR, not a draft PR.** It does not merge or deploy automatically; review and merge it after checks pass.
- **Paste Q&A bank once…** is optional. It previews each full question and answer, copies formatted Markdown, can append the parsed batch to the current Chapter Notes body, or can deliberately create separate typed question records in one review PR. **Import whole School chapter once…** remains an optional splitter for authors who want separate question pages; MCQs stay separate.
- Grade 6–10 subject selection is independent of the Grade 11–12 stream selection. Grade 6 and 7 subject names were present in the catalogue already; the old filter could hide them after switching from Science/Management.
- The MCQ manager loads the selected lesson before setting the first question number. New question numbers use the highest existing source question number plus one, including private drafts loaded for that lesson.
- The current Grade 6–7 chapter registry is still incomplete. The UI now exposes the subject entries that exist; empty chapter lists must be populated from the correct CDC textbooks before lesson authoring can use those subjects.


The current application release is **Python Studio 2.3.0**. It preserves the 2.2.6 authoring workflows and moves the default local draft store out of the public repository checkout, safely copies supported legacy draft folders, and documents clean installation, updating, backup and rollback on Windows.

- Use the latest `master` branch; do not use the old PR #84 feature branch.
- **Import whole School chapter once…** accepts notes plus very-short, short, long, numerical/derivation and important Q&A sections in one paste. Notes and each question are stored separately under the same lesson in one review PR.
- School MCQs remain separate; the MCQ importer accepts a question/options paste first and a separately pasted answer-key/explanation sheet matched by question number.
- For TU B.Sc. CSIT, keep notes, questions and worked solutions together in the Chapter Notes resource body; use the separate MCQ manager only for MCQs.
- **Close and save:** the editor checks whether the exact current item is already saved locally before treating a transient final-write error as a save failure. If no saved copy can be verified, choose **No** to keep editing or **Yes** to close with an explicit warning that unsaved changes may be lost.
- **D1 admin forms:** Calendar, Notice and Result forms now have clear New actions, scrollable labelled fields, pre-save validation, and a post-save refresh that reselects the updated record at its new version.
- Keep the separate preservation checkout `C:\\Krishna\\EduAPP` untouched. Do not copy individual Python files into it.

For a separate installation, use `C:\\Krishna\\NEBNotes-Python-Studio`. Do not clone into, overwrite, or modify `C:\\Krishna\\EduAPP` or any existing worktree. Follow `docs/PYTHON_STUDIO_WINDOWS_INSTALL_UPDATE.md` for the exact PowerShell commands.

## 1. Requirements

- Windows 10 or 11.
- Python 3.10 or newer, with Tkinter available.
- Git for Windows.
- GitHub CLI (gh), signed in to the GitHub account that has write access to krishnakumar-hq/nebnotes.
- Node.js and npm for TypeScript/static registry publishing and website preview.
- The repository's Node dependencies installed when using TypeScript patching, MCQ answer-key generation, or the local website renderer. npm workspaces may hoist TypeScript/tsx under root node_modules; the Studio supports both root-hoisted and legacy web-local layouts.

The launcher creates a Python virtual environment under tools/python-studio/.venv and installs the pinned Pillow dependency. It also writes a startup log under tools/python-studio/logs. These are local runtime files, not website content.

## 2. Sync the release before launching

Use the latest `master` branch in the dedicated installation checkout. PR #84 and PR #93 are merged; do not use the stale `feature/nebnotes-cloud-first-python-studio` branch. The current application release is Python Studio 2.3.0. Chapter Notes is free-form for both School and CSIT. The optional School Q&A importer provides a complete answer preview, Markdown copy and an insert-into-notes action; separate question records are created only when explicitly selected.

## 3. Launch the app

Open the synced repository checkout in File Explorer, open the tools folder, then open python-studio.

Double-click **RUN_PYTHON_STUDIO.bat**.

On first launch, the batch file checks for Python 3.10+, creates the .venv folder, installs requirements, then opens NEB Notes Nepal — Universal Content Studio. If startup fails, check tools/python-studio/logs/startup.log.

Do not launch the old Python editor from a different checkout. The application determines its repository root relative to its own file location, so it must be inside the NEB Notes repository.

## 4. Connect to GitHub cloud drafts

The Studio can authenticate with GitHub CLI or the GH_TOKEN / GITHUB_TOKEN process environment. Cloud draft storage is intentionally allowed only when the target GitHub repository is **private**; this repository is currently public, so that feature is blocked.

**Current repository visibility (verified 2026-12-24):** GitHub reports `krishnakumar-hq/nebnotes` as **public**. The `python-studio-drafts` branch is therefore publicly readable. The existing `check_github_connection` implementation rejects cloud-draft sessions when the repository is public. Keep unpublished/private material in the LocalAppData draft folder; do not place it on any repository branch.

The branch link is:

https://github.com/krishnakumar-hq/nebnotes/tree/python-studio-drafts

**Do not merge `python-studio-drafts` into `master`.** It is a draft-data branch, not a software feature branch. Because this repository is public, any content on that branch is also publicly readable; audit its existing contents before assuming it contains only safe-to-share material. Unpublished cloud-draft data is not student-facing curriculum, but it is not private while the repository is public.

### Local drafts versus cloud drafts — read this carefully

The current implementation still has local recovery behavior:

- **Save Draft** and automatic recovery use the per-user LocalAppData draft folder by default.
- Existing repository-local and legacy editor draft folders are copy-migrated on first launch; originals are not deleted.
- **Save to Cloud** is unavailable while this repository is public. The application rejects the cloud-draft session instead of writing unpublished content to a publicly readable branch.

The application retains local recovery data in `%LOCALAPPDATA%\\NEBNotesNepal\\ContentStudio\\Drafts` by default. GitHub currently reports this repository as public, so **Save to Cloud** and **Cloud Drafts & Revs** are blocked by the app's private-repository gate. Never treat a branch in a public repository as private storage.

### Export all drafts as one file

When you need help reviewing your unfinished work, use the one-click exporter:

1. Open the repository folder in File Explorer.
2. Open `tools/python-studio`.
3. Double-click `EXPORT_PYTHON_STUDIO_DRAFTS.bat`.
4. Attach the resulting `NEBNotes-Python-Drafts.zip` from your Desktop (or Documents) in ChatGPT.

The ZIP gathers JSON drafts from the configured Studio draft folder, the LocalAppData folder, the older editor draft folder, and the repository-local draft folder. It can also download JSON from the `python-studio-drafts` branch. That branch is publicly readable because the repository is public; audit existing content before downloading or sharing it. A cloud-network failure does not stop the local export. It never changes, deletes, uploads or publishes your drafts. Review the ZIP before sharing; it contains unpublished content. Tokens, passwords, environment variables and Git credentials are excluded.

## 5. Sync existing website content

1. Open **Site Library & Sync**.
2. Connect an Admin Firebase ID token using the in-app prompt.
3. Select **Sync Now / Refresh Website**.
4. Check every source status shown at the top before editing. A source marked unavailable is not an empty source; it means that source was not retrieved.
5. Filter by grade, stream, subject, chapter, semester, course, unit, content type, status, and source.
6. Open a record only after verifying its title, ID, source, destination, and version.

**What is this token?** It is a short-lived Firebase Authentication ID token from a signed-in NEB Notes primary-owner/admin session. It is **not** a Cloudflare API token, Cloudflare global API key, Firebase web API key, or GitHub token. Python Studio sends it as a Bearer token to protected server routes such as `/api/admin/site-content`, `/api/admin/calendar-events` and `/api/admin/media`. Those server routes verify the Firebase identity, account permissions and (for publishing-sensitive changes) recent reauthentication before they access D1.

The Python Studio does **not** currently include its own Firebase administrator sign-in or a button to generate/copy this token. Paste it only when you have obtained it through an approved secure administrator process. Do not extract secrets from browser storage or send tokens in chat, screenshots, GitHub issues, drafts or source files. The token is held in memory only and expires; after expiry, reconnect with a fresh token. If you do not have an approved way to obtain it, the live D1 Library, Calendar, Notices/Results, CSIT and Cloud Media functions cannot authenticate yet. GitHub PR publishing is separate and uses GitHub CLI authentication.

**What “Refresh from API (Admin)” does:** it asks the secured NEB Notes server endpoints to fetch the latest records from Cloudflare D1. It does not publish, edit or overwrite anything. “Save to D1” sends the edited record to the matching server endpoint; the server checks permission and record version first.

The mirror loads repository-backed JSON and static TypeScript registries locally. The TypeScript registry export is generated by `scripts/export-studio-static-catalog.ts`; it keeps large school and CSIT data out of the Cloudflare Pages Edge API bundle. Authenticated Website Studio Library, D1 school content, CSIT, calendar, and media data are retrieved from their dedicated Admin APIs. This source-aware view does not make every legacy aggregator or external asset writable. Respect the source status and read-only warnings shown by the app.

### Existing static notices and results

The Site Library includes the public TypeScript registries `NOTICES` and `OFFICIAL_RESULTS`. They appear as source **static** and are repository-backed records, not D1 items. Open a static notice or result and use **Publish · Create GitHub PR** to update that exact record. The generic editor updates the title, summary, and the primary body field (`details` for a notice or `gradingSystemSummary` for a result); the other structured fields, official links, portals, SMS instructions, dates, images, attachments and metadata are retained unchanged. For other structured static records (such as nested question steps, MCQs, model-paper sections or note outlines), the generic text editor refuses a body change unless it has a lossless primary text field. Use the dedicated manager where available; otherwise keep the structured body unchanged. Changes are not live until the generated PR is reviewed and merged.

D1-managed notices/results remain separate and are updated using **Update in D1 (Admin)** after confirming the source is `cloudflare-d1`.

## 6. Which workflow should be used?

### School notes, questions, worked examples, assignments and model papers

Use the lesson-first **Study Content** composer. Select Grade → Stream → Subject → Chapter first. The same chapter can hold separate Chapter Notes, Very Short, Short, Long, Conceptual, Definition, Vocabulary, Diagram-based, Comprehension, Critical-thinking, Grammar, Writing, Numerical, Derivation, Important-question and Assignment items.

Changing the resource type saves the current authored draft under its original type and lesson, then restores the matching draft for the newly selected type. Use **New item in this lesson** to create another independent question of the same type without changing the chapter. Use **This lesson’s drafts…** to inspect all local draft items for that chapter.

For a complete Grades 6–12 lesson, use **Import whole School chapter once…**. Paste the entire chapter with clear headings such as `# Chapter Notes`, `# Very Short Answer Questions`, `# Short Answer Questions`, `# Long Answer Questions`, `# Numericals / Derivations` and `# Important Questions`. Under each question heading, use `Question 1:` followed by `Answer:`, `Ans:` or `Solution:`. Preview the counts before creating one reviewable PR. Chapter Notes become one Chapter Notes record; every Q&A pair becomes a separate typed question record under that same Grade / Subject / Chapter. The parser uses your section headings, not LaTeX alone, to decide the destination. MCQs are excluded and stay in the MCQ manager.

The older **Paste multiple Q&A…** workflow remains available when you already have one category of question bank. It also creates separate records in one PR; you do not need to add questions one by one.

**TU B.Sc. CSIT:** select the official Semester → Course → Unit and choose Chapter Notes. Keep the unit explanation, question sets, numerical workings and solutions together in the same Chapter Notes body. Do not use the School chapter splitter for CSIT. MCQs alone belong in the separate CSIT/School MCQ workflow.

The default authoring tab is **Markdown + LaTeX Source**. **Visual content order** is an optional block-based alternative. See [docs/PYTHON_STUDIO_USER_GUIDE.md](../../docs/PYTHON_STUDIO_USER_GUIDE.md) for the meaning of every question type, block type, template, advanced field and CSIT destination.

Use **Preview in website renderer** before publishing. A local preview does not publish. For supported repository-backed content, **Publish · Create GitHub PR** stages a separate branch and opens a reviewable pull request; it does not merge the PR or deploy production.

### Existing School content stored in Cloudflare D1

Use **Site Library & Sync** to identify the record and verify its source and version. The source-aware **Update in D1 (Admin)** action routes D1 records through the appropriate endpoint and honours version conflicts. It requires a valid Admin Firebase ID token.

Do not use the generic composer to try to overwrite an arbitrary legacy TypeScript record. Static records and D1-managed records are different storage systems.

### Short and long questions — paste the whole bank once

Select the Grade, Stream, Subject, Chapter, Topic and Subtopic, then choose **Very short answer question**, **Short answer question**, or **Long answer question**. Click **Paste Q&A bank once…**. Paste the complete question-and-answer document into the large text area.

Accepted starts include `Question 1:`, `Q1:`, or numbered headings such as `1. Question text`. Each question must have an `Answer:`, `Ans:`, or `Solution:` section. Answers may contain multiple paragraphs, Markdown and LaTeX. Click **Preview questions** to confirm the number of detected pairs, then create one reviewable GitHub PR for the entire batch. The importer creates a separate website record for each pair automatically; you do not need to open or edit each question individually. One batch can contain up to 250 pairs and must belong to the same selected lesson and question type. This importer does not handle MCQs.

### School MCQs

Use **MCQ bank for this chapter…** from the lesson composer. It inherits the selected Grade, Stream, Subject, Chapter, Topic and Subtopic. In **Import batch…**, paste all numbered questions and A–D options into the first box. Paste the separate answer-key and explanation source into the second box. Click **Parse questions + options + answer sheet**, inspect the complete queue, then click **Create one public MCQ PR**. The importer matches answer rows by the question numbers, not by list order.

- **Save Cloud Draft**, **Save ALL as Cloud Drafts** and **Load private drafts** require private-repository access and valid GitHub authentication. They are disabled while this repository is public. Do not store unpublished MCQ questions, correct answers or answer keys on any branch here.
- **Create one public MCQ PR** publishes the complete validated import queue in one reviewable PR without using cloud drafts. It generates a unique ID for each MCQ and retains its source question number.
- **NEEDS REVIEW** items (missing A–D option, answer key, explanation or other validation issue) block the public batch.
- The publisher validates the exact Grade/Stream/Subject/Chapter destination, adds the questions to `shared/data/publishedMcqs.json`, regenerates the server-only answer-key map, and opens one GitHub PR. Correct answers are not sent to the student browser.
- **Preview as Student** and **Preview in Website Renderer** let you inspect individual questions without publishing them.

**Current MCQ content status (verified against `master` on 2026-12-24):** `shared/data/publishedMcqs.json` contains one Grade 12 Physics record for Chapter 22 (`g12-phy-c22`). It does not contain the requested Grade 12 Physics Chapter 25 collection of 22 MCQs. The automated 22-item test uses synthetic questions; it does not prove that the real Chapter 25 set has been entered. No fabricated MCQs were added as part of this software release.
- Students see the question only after the content PR passes required checks, is reviewed and merged, and the production website deployment succeeds. The question/options are sent to the browser without the answer key. The server grades a verified student's submission and then returns correct/incorrect feedback and the explanation.

**CSIT programming MCQs:** choose TU B.Sc. CSIT → Semester → Course → Unit in the main Study Content composer. Structured MCQs are extracted into the same server-only registry, keeping correctIndex out of the public course resource; long-answer questions remain in the normal resource. The published MCQ player appears on that matching CSIT Unit page.

New Studio MCQs use this secure server-graded path. This does not migrate every older static website quiz or the mobile quiz screen; those legacy quiz flows remain separate technical work.
### TU B.Sc. CSIT

For a new resource, use the main lesson composer: choose **TU B.Sc. CSIT**, then Semester → official Course → Unit. The Course ID is assigned from the repository's verified course registry. Do not invent or type one.

Use **Existing CSIT Resources…** only to manage resources that already exist in D1 or repository source. Its Course ID display is read-only; it shows the record's existing registry ID. Connect the Admin token, refresh the resource list, select a record, and review its source and version before editing.
- **Cloudflare D1** records may use **Save D1 Resource**. This is an authenticated update of the existing D1 record; the adapter retains the ID, version, questions, attachments and ordered blocks.
- **Static / server-static** records must use **Prepare Static GitHub PR**. The Studio locates the repository source, preserves unrelated fields, creates a feature branch and opens a reviewable PR. Review the exact diff before merging.
- **Legacy Firestore** records are read-only in this manager. They are not copied to D1.

The generic Create content publisher is blocked when an existing website record is open. This prevents the Studio from silently creating a duplicate instead of updating the record's original source.

### Notices, results and academic calendar

Open **Notices and Calendar** from the left navigation. These are D1-managed records and need a connected Admin Firebase ID token.

**Academic Calendar (D1):**
1. Click **Refresh Calendar** to load saved events, then click an event in the left list to edit it.
2. Click **New event** to create a new record. On the right, enter **English title**, start A.D. date as `YYYY-MM-DD`, category, applicable grade and scope. The B.S. date is optional; use **Convert start A.D. date to B.S.** when needed.
3. The official source defaults to **NEB Notes Nepal** because the API requires a non-empty source. Add an official HTTPS source URL and last-verified date when you have them. Choose a verification label that matches your evidence.
4. Keep status **draft** while preparing. Click **Save event to D1**. The form refreshes and reselects the saved record. Publishing or archiving requires the primary owner and fresh reauthentication.

**Notices & Results (D1):**
1. Click **Refresh Notices & Results** to load saved D1 items.
2. Click **New Notice** or **New Result** to start a new record. To edit an existing D1 record, select it in the left list.
3. Enter the **Title** and write the actual student-facing text in the large **Full body / instructions** text area. Summary, priority, audience and publish/expiry schedule are optional metadata. The schedule uses ISO date/time, for example `2026-12-22T09:00:00+05:45`.
4. Keep status **draft** while preparing and click **Save Notice / Result to D1**. Use a published status only when the record is ready and your account can pass the required publishing reauthentication.

The form is scrollable: use the right-hand scrollbar to reach the lower fields and the body editor. The big body text box is where you write the notice/result, not the Title, Type or Status controls.

**Static vs D1:** this D1 window shows only records stored in Cloudflare D1. Existing static `NOTICES` and `OFFICIAL_RESULTS` entries are edited from **Site Library & Sync** by filtering Source = `static`, opening the record, then using **Publish · Create GitHub PR**. Do not try to find a static registry item in the D1 list.

### Media

Use **Media library** or **Cloud Media (D1)** for managed assets. Connect the Admin token first. Supported files include images/GIFs, MP4/WebM, PDF, PPTX, and DOCX. The media client validates the file and uploads in chunks; it reports the remote result. Do not assume a local file was uploaded merely because it was selected.

## 7. How publishing reaches the website

There are two distinct publishing paths:

**Managed D1 content:** The authenticated Studio sends the record to the matching website Admin API. This can update D1 immediately, subject to server-side authorization and validation. Preview the destination and verify it on the live website.

**Repository-backed static content:** The Studio creates a feature branch and GitHub pull request. Review the full diff, check that the destination and generated indexes are correct, inspect the Cloudflare Pages preview, and merge only after required checks pass. The merge triggers the repository's configured deployment workflow. The Python Studio itself never pushes directly to master and never performs a production deployment.

A GitHub pull request being created is not the same as a page being published. For PR-based content, the PR must be reviewed and merged before the production website changes.

## 8. Authentication and troubleshooting

- **GitHub cloud save is disabled:** this repository is currently public, so the application rejects cloud-draft connections. `gh auth status` only verifies CLI authentication; it does not make public branches private.
- **Site Library shows unavailable sources:** connect a fresh Admin Firebase ID token and sync again. Do not interpret an unavailable source as zero records.
- **D1 save returns a version conflict:** reload the current website record, compare versions, then re-apply the intended edit. Do not force an overwrite.
- **Static PR cannot be prepared:** verify Git, GitHub CLI, Node.js, repository remote access, and the `tsx` dependency under root `node_modules` (npm workspace-hoisted) or `web/node_modules`. Run `npm ci --legacy-peer-deps` from the repository root if needed.
- **Website preview does not open:** launch with `tools/python-studio/RUN_PYTHON_STUDIO.bat`. The renderer binds to a dedicated `127.0.0.1` port and uses the isolated `web/.next-python-studio-preview` output directory. Check `tools/python-studio/drafts/preview-server.log`. Run `npm ci --legacy-peer-deps` only if `npm ls --workspace web --depth=0` reports missing or invalid dependencies, or the package lock has changed.
- **MCQ PR does not show the question yet:** saving a local private draft does not publish it, and cloud drafts are disabled while this repository is public. A school MCQ must be set to Published and sent with Create Public MCQ PR; a CSIT resource must be published from its exact Course/Unit. Merge the generated content PR and wait for a successful production deployment. Check that learning-progress recording is enabled for the student if attempt storage reports an opt-out.
- **Launcher fails:** read tools/python-studio/logs/startup.log.

Never paste access tokens into GitHub issues, pull-request descriptions, content drafts, screenshots, or this documentation.

## 9. Current verification limits

This documentation describes the current Python Studio source. The whole-chapter importer, two-source MCQ batch import, question-category tabs and reader spacing work from PR #93 are merged into master. Cloud draft storage requires private-repository access and remains disabled while this repository is public. A green CI run verifies automated tests/builds; it is not a substitute for checking your actual lesson in the local browser preview.

Still not verified end-to-end:

- Authenticated, non-destructive live reads and writes against production Studio Library, school D1, CSIT, calendar, and media APIs.
- A real managed-media upload and retrieval.
- A controlled content update, version-conflict test, restore, PR preview review, merge, and live-page verification.

The Studio does not yet provide its own Firebase administrator sign-in. D1/CSIT/calendar/media operations therefore remain unavailable unless you obtain a short-lived Admin Firebase ID token through an approved secure process. GitHub PR publishing uses GitHub CLI authentication and does not require that Firebase token. Cloud draft storage is allowed only while the repository is private and GitHub authentication is valid.
