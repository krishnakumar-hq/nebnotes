# NEB Notes Nepal — Python Studio User Guide

The full operating guide is maintained at **tools/python-studio/README.md** in the repository.

## Launch
Use the current feature-branch checkout at C:\Krishna\EduAPP-cloud-studio-integration while the feature remains unmerged. Open tools/python-studio and double-click RUN_PYTHON_STUDIO.bat. The preserved C:\Krishna\EduAPP checkout does not contain this latest branch version.

## Core workflow
- Use Site Library & Sync to retrieve existing content. Live D1, CSIT, calendar, and media sources require a short-lived Admin Firebase ID token. The app has no Firebase sign-in/token retrieval flow yet; without an approved way to obtain that token, use GitHub drafts and PR publishing only.
- Use Save to Cloud and Cloud Drafts & Revs for GitHub-hosted private drafts on python-studio-drafts.
- Use the School MCQ Manager for school MCQs.
- Use CSIT Manager for TU B.Sc. CSIT resource records.
- Use Calendar / Notices / Results managers for D1 records. Existing public static `NOTICES` and `OFFICIAL_RESULTS` entries appear in Site Library as source `static` and can be updated with **Publish · Create GitHub PR**; their remaining structured fields are preserved.
- Use Publish · Create GitHub PR for repository-backed static content. Review and merge the pull request before expecting the production website to change.

## Important storage distinction
The current editor still writes local recovery and local Save Draft files under tools/python-studio/drafts. These are ignored by Git and are not the cloud drafts. Save to Cloud writes to the separate python-studio-drafts branch. The app is cloud-capable, not fully local-storage-free.

## Safety and publishing
The Python Studio does not push directly to master or deploy production. D1 actions require the Admin token; static repository publishing creates a feature branch and pull request. Inspect the source, record ID, destination, version, diff, preview, and CI status before a PR is merged.

## Verification status
GitHub Actions has passed the Python Studio unit tests and TypeScript AST patcher tests. The latest Cloudflare Pages deployment still needs a successful Worker bundle-size check and subject/chapter route smoke test. Authenticated production Admin API round-trips and an end-to-end live content publication have not yet been verified. Do not treat live D1/media publishing as production-verified until those checks pass.
