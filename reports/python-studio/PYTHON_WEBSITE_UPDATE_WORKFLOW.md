# Python Studio — Website Update and Publishing Workflow

The Python Studio can author and prepare content, but different record sources must use different publishing paths. Do not assume every record is stored in the same database.

## 1. Start the current application

While the Studio feature is still on its feature branch, launch it from C:\Krishna\EduAPP-cloud-studio-integration\tools\python-studio\RUN_PYTHON_STUDIO.bat. After the feature is merged, use the updated master checkout. The older preservation checkout must not be overwritten just to launch the app.

See tools/python-studio/README.md for requirements, authentication and troubleshooting.

## 2. Retrieve existing content

Open Site Library & Sync, connect an Admin Firebase ID token, then choose Sync Now / Refresh Website. Check the availability status for every source. Unavailable means the source was not retrieved; it does not mean the source has no data.

Use the hierarchy filters to locate the record. Before opening or saving it, confirm its source, ID, version, type, destination and publication status.

## 3. Select the correct editor

- New school notes, questions, worked examples, assignments and model papers: Create content.
- Existing Cloudflare D1 school items: source-aware Update in D1 (Admin).
- School MCQs: School MCQs manager; cloud draft or static GitHub PR.
- TU B.Sc. CSIT resources: CSIT Manager. Only records marked `cloudflare-d1` may use **Save D1 Resource**. Records marked `static` or `server-static` use **Prepare Static GitHub PR**; `legacy-firestore` records are read-only.
- Academic calendar: Academic Calendar (D1).
- Notices and results: D1-managed items use Notices & Results (D1). Static public registry items from `NOTICES` and `OFFICIAL_RESULTS` appear in Site Library as `static`; use **Publish · Create GitHub PR** to update the exact TypeScript record. The editor changes title, summary and the primary notice/result body text while preserving other fields. Other structured static records (question steps, MCQs, model-paper sections, nested note outlines) cannot be changed through the generic text box unless there is a lossless primary text field; their body edits are blocked rather than flattened.
- Managed images, GIFs, videos, PDFs, PPTX and DOCX: Media Library / Cloud Media (D1).

Legacy static TypeScript aggregators and unrecognised source records may be read-only. Existing records opened from Site Library are blocked from the generic Create content publisher: use the source-specific update path instead. Do not force them into a D1 endpoint or publish them as a duplicate.

## 4. Draft storage

The GitHub cloud draft branch is python-studio-drafts. Save to Cloud stores a private draft and revision history there. Cloud Drafts & Revs opens those remote drafts. Static TypeScript registries are exported locally by `scripts/export-studio-static-catalog.ts`; the owner-only Cloudflare Edge API is reserved for live D1 records so the large curriculum arrays do not exceed the Pages Worker bundle limit.

The application also currently keeps local auto-recovery and local Save Draft files. This is separate from GitHub cloud drafts. Do not interpret a local saved status as proof of a remote save.

Do not merge python-studio-drafts into master. It is an authoring-data branch, not application source code.

## 5. Publishing

### D1-managed records
Use the source-specific Admin API save action. These changes are written directly to the managed website database, after server authorization and validation. Preview the selected public route and verify the live result.

### Static repository records
Use the GitHub PR publishing action. The Studio creates a dedicated feature branch and a pull request against master. It never pushes directly to master and does not deploy production. Review the exact record, generated indexes, media references, destination and Cloudflare Pages preview. Merge only after the required checks pass.

### Future publishing
A draft saved to GitHub is not published automatically. When content is ready, open it in the Studio, validate and preview it, then use the appropriate D1 save or PR workflow. PR-based content becomes live only after review and merge. This remains subject to the website's current APIs, authentication policy, GitHub access and Cloudflare deployment configuration.

## 6. Known limitations before production sign-off

The feature branch still needs complete Python unit tests, AST patcher coverage, authenticated live API round-trips, a final standard/Cloudflare build and a controlled end-to-end publishing verification. The current Studio Library also surfaces only the source records exposed by its API and local registry scanner; it is not proof that every imported TypeScript array or external asset is editable.
