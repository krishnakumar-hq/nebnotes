# NEB Notes Nepal — Universal Python Content Studio

This is the Windows desktop authoring and publishing tool for the NEB Notes Nepal website and TU B.Sc. CSIT resources.

Repository: https://github.com/krishnakumar-hq/nebnotes  
Website: https://nebnotes.pages.dev

## Which Studio version should you run?

The current release is **Python Studio 2.2.1** on `master`. It includes the secure student MCQ workflow from PR #84 and the paste-once school Q&A importer from PR #89.

- Use the latest `master` branch; do not use the old PR #84 feature branch.
- The **Paste Q&A bank once…** workflow is for Very Short, Short, Long, Numerical and Important questions.
- MCQs continue to use their separate secure MCQ manager.
- Keep the separate preservation checkout `C:\\Krishna\\EduAPP` untouched. Do not copy individual Python files into it.

The intended integration checkout is:

`C:\\Krishna\\EduAPP-cloud-studio-integration`

Use that existing folder. Do not clone over it or overwrite the preservation checkout.

## 1. Requirements

- Windows 10 or 11.
- Python 3.10 or newer, with Tkinter available.
- Git for Windows.
- GitHub CLI (gh), signed in to the GitHub account that has write access to krishnakumar-hq/nebnotes.
- Node.js and npm for TypeScript/static registry publishing and website preview.
- The repository's Node dependencies installed when using TypeScript patching, MCQ answer-key generation, or the local website renderer. npm workspaces may hoist TypeScript/tsx under root node_modules; the Studio supports both root-hoisted and legacy web-local layouts.

The launcher creates a Python virtual environment under tools/python-studio/.venv and installs the pinned Pillow dependency. It also writes a startup log under tools/python-studio/logs. These are local runtime files, not website content.

## 2. Sync the release before launching

Use the latest `master` branch in the integration checkout. PR #84 and PR #89 are already merged. Do not switch back to the old feature branch. The current repository head is the source of Python Studio 2.2.1.

## 3. Launch the app

Open the synced repository checkout in File Explorer, open the tools folder, then open python-studio.

Double-click **RUN_PYTHON_STUDIO.bat**.

On first launch, the batch file checks for Python 3.10+, creates the .venv folder, installs requirements, then opens NEB Notes Nepal — Universal Content Studio. If startup fails, check tools/python-studio/logs/startup.log.

Do not launch the old Python editor from a different checkout. The application determines its repository root relative to its own file location, so it must be inside the NEB Notes repository.

## 4. Connect to GitHub cloud drafts

The Studio can authenticate with GitHub CLI or the GH_TOKEN / GITHUB_TOKEN process environment. Cloud draft storage is intentionally allowed only when the target GitHub repository is **private**.

**Current limitation — important:** `krishnakumar-hq/nebnotes` is a **public** repository. Its `python-studio-drafts` branch is therefore publicly readable too. The Studio's GitHub connection check rejects this public repository and disables **Save to Cloud** / **Cloud Drafts & Revs** rather than pretending those drafts are private. Do not store unpublished answers, MCQ answer keys, student information or confidential content on this public branch. Existing files on that branch remain publicly visible until the repository owner changes the repository visibility or moves the drafts into a genuinely private repository.

The branch link is:

https://github.com/krishnakumar-hq/nebnotes/tree/python-studio-drafts

**Do not merge `python-studio-drafts` into `master`.** It is a separate draft-data branch, not a software feature branch. A branch in a public repository is not private merely because its name is unfamiliar or it is not linked from the website.

### Local drafts versus cloud drafts — read this carefully

The current implementation still has local recovery behavior:

- The **Save Draft** action writes to the local tools/python-studio/drafts folder.
- The editor's automatic recovery also writes local draft and recovery JSON files.
- Those local draft folders are ignored by Git and are not published to the website.
- **Save to Cloud** writes to GitHub's python-studio-drafts branch and creates remote revision history.

The application retains local recovery data. **Local Save Draft** is stored on this computer and is not published to the website. In the current public-repository configuration, **Save to Cloud** and **Cloud Drafts & Revs** are disabled by the private-repository check. They will remain unavailable until a genuinely private draft repository is configured. Do not use the public `python-studio-drafts` branch for unpublished answers or answer keys.

### Export all drafts as one file

When you need help reviewing your unfinished work, use the one-click exporter:

1. Open the repository folder in File Explorer.
2. Open `tools/python-studio`.
3. Double-click `EXPORT_PYTHON_STUDIO_DRAFTS.bat`.
4. Attach the resulting `NEBNotes-Python-Drafts.zip` from your Desktop (or Documents) in ChatGPT.

The ZIP gathers JSON drafts from the configured Studio draft folder, the preserved LocalAppData folder, the older editor draft folder, and the repository-local draft folder. It can also download JSON from the publicly readable `python-studio-drafts` branch. Those branch contents are not private; inspect the archive carefully before sharing it. A cloud-network failure does not stop the local export. It never changes, deletes, uploads or publishes your drafts. Review the ZIP before sharing; it contains unpublished content. Tokens, passwords, environment variables and Git credentials are excluded.

## 5. Sync existing website content

1. Open **Site Library & Sync**.
2. Connect an Admin Firebase ID token using the in-app prompt.
3. Select **Sync Now / Refresh Website**.
4. Check every source status shown at the top before editing. A source marked unavailable is not an empty source; it means that source was not retrieved.
5. Filter by grade, stream, subject, chapter, semester, course, unit, content type, status, and source.
6. Open a record only after verifying its title, ID, source, destination, and version.

Important limitation: the Python Studio does **not** currently provide its own Firebase sign-in flow or fetch this token from your browser session. The in-app prompt only accepts a short-lived Admin Firebase ID token that you already obtained through an approved administrator process. If you do not have a safe, approved way to obtain that token, do not try to copy secrets from browser storage or paste credentials into chat; the live D1/CSIT/calendar/media features cannot be used until a proper sign-in flow is added. GitHub PR publishing uses GitHub authentication and remains separate from cloud draft storage, which is currently blocked because this repository is public.

The Admin Firebase ID token is short-lived and is held in memory by the Python app. Do not place it in a source file, GitHub draft, screenshot, or plain-text configuration. Disconnect or close the app when finished.

The mirror loads repository-backed JSON and static TypeScript registries locally. The TypeScript registry export is generated by `scripts/export-studio-static-catalog.ts`; it keeps large school and CSIT data out of the Cloudflare Pages Edge API bundle. Authenticated Website Studio Library, D1 school content, CSIT, calendar, and media data are retrieved from their dedicated Admin APIs. This source-aware view does not make every legacy aggregator or external asset writable. Respect the source status and read-only warnings shown by the app.

### Existing static notices and results

The Site Library includes the public TypeScript registries `NOTICES` and `OFFICIAL_RESULTS`. They appear as source **static** and are repository-backed records, not D1 items. Open a static notice or result and use **Publish · Create GitHub PR** to update that exact record. The generic editor updates the title, summary, and the primary body field (`details` for a notice or `gradingSystemSummary` for a result); the other structured fields, official links, portals, SMS instructions, dates, images, attachments and metadata are retained unchanged. For other structured static records (such as nested question steps, MCQs, model-paper sections or note outlines), the generic text editor refuses a body change unless it has a lossless primary text field. Use the dedicated manager where available; otherwise keep the structured body unchanged. Changes are not live until the generated PR is reviewed and merged.

D1-managed notices/results remain separate and are updated using **Update in D1 (Admin)** after confirming the source is `cloudflare-d1`.

## 6. Which workflow should be used?

### School notes, questions, worked examples, assignments and model papers

Use the lesson-first **Study Content** composer. Select Grade → Stream → Subject → Chapter first. The same chapter can hold separate Chapter Notes, Very Short, Short, Long, Conceptual, Definition, Vocabulary, Diagram-based, Comprehension, Critical-thinking, Grammar, Writing, Numerical, Derivation, Important-question and Assignment items.

Changing the resource type saves the current authored draft under its original type and lesson, then restores the matching draft for the newly selected type. Use **New item in this lesson** to create another independent question of the same type without changing the chapter. Use **This lesson’s drafts…** to inspect all local draft items for that chapter.

For **Very short**, **Short**, **Long**, **Numerical** and **Important** questions, use **Paste multiple Q&A…** when you have a whole question bank. Paste all Question / Answer pairs once, preview the detected count, then create one reviewable PR for the batch. The Studio saves each question as a separate record under the same selected Grade / Subject / Chapter. It preserves Markdown and LaTeX. Use explicit `Question 1:` and `Answer:` labels; use the dedicated MCQ manager for MCQs.

The default authoring tab is **Markdown + LaTeX Source**. **Visual content order** is an optional block-based alternative. See [docs/PYTHON_STUDIO_USER_GUIDE.md](../../docs/PYTHON_STUDIO_USER_GUIDE.md) for the meaning of every question type, block type, template, advanced field and CSIT destination.

Use **Preview in website renderer** before publishing. A local preview does not publish. For supported repository-backed content, **Publish · Create GitHub PR** stages a separate branch and opens a reviewable pull request; it does not merge the PR or deploy production.

### Existing School content stored in Cloudflare D1

Use **Site Library & Sync** to identify the record and verify its source and version. The source-aware **Update in D1 (Admin)** action routes D1 records through the appropriate endpoint and honours version conflicts. It requires a valid Admin Firebase ID token.

Do not use the generic composer to try to overwrite an arbitrary legacy TypeScript record. Static records and D1-managed records are different storage systems.

### Short and long questions — paste the whole bank once

Select the Grade, Stream, Subject, Chapter, Topic and Subtopic, then choose **Very short answer question**, **Short answer question**, or **Long answer question**. Click **Paste Q&A bank once…**. Paste the complete question-and-answer document into the large text area.

Accepted starts include `Question 1:`, `Q1:`, or numbered headings such as `1. Question text`. Each question must have an `Answer:`, `Ans:`, or `Solution:` section. Answers may contain multiple paragraphs, Markdown and LaTeX. Click **Preview questions** to confirm the number of detected pairs, then create one reviewable GitHub PR for the entire batch. The importer creates a separate website record for each pair automatically; you do not need to open or edit each question individually. One batch can contain up to 250 pairs and must belong to the same selected lesson and question type. This importer does not handle MCQs.

### School MCQs

Use **MCQ bank for this chapter…** from the lesson composer. It inherits the selected Grade, Stream, Subject, Chapter, Topic and Subtopic. You can author one MCQ or use **Import batch…** to parse a source containing many questions and inspect entries marked `needs_review`. The cloud-draft save and load actions require a private GitHub repository and are currently unavailable while this repository remains public. You can still use the separate **Create Public MCQ PR** workflow without first saving a private cloud draft.

- **Save Cloud Draft**, **Save ALL as Cloud Drafts** and **Load private drafts** require private-repository access. They are blocked in the current public-repository configuration.
- **Create Public MCQ PR** does not require a cloud draft; it creates a reviewable publishing PR directly.
- **Preview as Student** and **Preview in Website Renderer** let you inspect the question without publishing it.
- **Create Public MCQ PR** validates the Published status, exact Grade/Subject/Chapter destination, four A–D options, correct answer and explanation. It adds the question to `shared/data/publishedMcqs.json`, regenerates the server-only answer-key map, and opens a GitHub PR.

**Current MCQ content status:** The publishing and server-grading workflow is implemented, but `shared/data/publishedMcqs.json` is currently empty. The automated 22-item test uses synthetic questions; it does not mean the real Grade 12 Physics Chapter 25 question set has been entered.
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

Use **Calendar (D1)** for calendar events and the Notices & Results tab for notices/results. Check dates, source URLs, verification status, audience, priority, and publication status before saving.

### Media

Use **Media library** or **Cloud Media (D1)** for managed assets. Connect the Admin token first. Supported files include images/GIFs, MP4/WebM, PDF, PPTX, and DOCX. The media client validates the file and uploads in chunks; it reports the remote result. Do not assume a local file was uploaded merely because it was selected.

## 7. How publishing reaches the website

There are two distinct publishing paths:

**Managed D1 content:** The authenticated Studio sends the record to the matching website Admin API. This can update D1 immediately, subject to server-side authorization and validation. Preview the destination and verify it on the live website.

**Repository-backed static content:** The Studio creates a feature branch and GitHub pull request. Review the full diff, check that the destination and generated indexes are correct, inspect the Cloudflare Pages preview, and merge only after required checks pass. The merge triggers the repository's configured deployment workflow. The Python Studio itself never pushes directly to master and never performs a production deployment.

A GitHub pull request being created is not the same as a page being published. For PR-based content, the PR must be reviewed and merged before the production website changes.

## 8. Authentication and troubleshooting

- **GitHub cloud save is disabled:** the main `nebnotes` repository is public. The Studio blocks cloud draft storage because the draft branch would be publicly readable. Do not work around this by saving answer keys to that branch; a separate private draft repository must be configured.
- **Site Library shows unavailable sources:** connect a fresh Admin Firebase ID token and sync again. Do not interpret an unavailable source as zero records.
- **D1 save returns a version conflict:** reload the current website record, compare versions, then re-apply the intended edit. Do not force an overwrite.
- **Static PR cannot be prepared:** verify Git, GitHub CLI, Node.js, repository remote access, and the `tsx` dependency under root `node_modules` (npm workspace-hoisted) or `web/node_modules`. Run `npm ci --legacy-peer-deps` from the repository root if needed.
- **Website preview does not open:** launch with `tools/python-studio/RUN_PYTHON_STUDIO.bat`. The renderer binds to a dedicated `127.0.0.1` port and uses the isolated `web/.next-python-studio-preview` output directory. Check `tools/python-studio/drafts/preview-server.log`. Run `npm ci --legacy-peer-deps` only if `npm ls --workspace web --depth=0` reports missing or invalid dependencies, or the package lock has changed.
- **MCQ PR does not show the question yet:** private Cloud Drafts are not public. A school MCQ must be set to Published and sent with Create Public MCQ PR; a CSIT resource must be published from its exact Course/Unit. Merge the generated content PR and wait for a successful production deployment. Check that learning-progress recording is enabled for the student if attempt storage reports an opt-out.
- **Launcher fails:** read tools/python-studio/logs/startup.log.

Never paste access tokens into GitHub issues, pull-request descriptions, content drafts, screenshots, or this documentation.

## 9. Current verification limits

This documentation is maintained with the current Python Studio source. The complete lesson-authoring workflow, non-destructive draft switching, paste-once bulk Q&A importer, secure MCQ publishing workflow and in-app authoring guide are covered by the merged master branch and its CI run. Cloud draft storage is gated until a private repository is configured. A green CI run verifies automated tests/builds; it is not a substitute for checking your actual lesson in the local browser preview.

Still not verified end-to-end:

- Authenticated, non-destructive live reads and writes against production Studio Library, school D1, CSIT, calendar, and media APIs.
- A real managed-media upload and retrieval.
- A controlled content update, version-conflict test, restore, PR preview review, merge, and live-page verification.

The Studio does not yet provide its own Firebase administrator sign-in. D1/CSIT/calendar/media operations therefore remain unavailable unless you obtain a short-lived Admin Firebase ID token through an approved secure process. GitHub PR publishing uses GitHub CLI authentication and does not require that Firebase token. Cloud draft storage is separately disabled while the repository is public.
