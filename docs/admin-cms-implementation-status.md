# Admin CMS implementation status

## Current scope

Work continues on `feature/nebnotes-unified-admin-cms-20261224` in the existing Codex worktree. The original checkpoints `0e13222` and `72b9e82` remain in history.

The latest fetched master is `3b05343`. It contains three commits absent from the feature branch. Their changed paths were compared with the feature diff and did not overlap. No synchronization has been performed.

## Completed in this iteration

- Added content-body search for static JSON and managed school and CSIT records. Protected registry bodies are not added to search.
- Exposed stream, semester, content type and static visibility filters in the library.
- Added block-specific formula diagnostics using KaTeX and the same normalization as the student renderer. The original source is retained.
- Added desktop and narrow-width controls to the existing renderer preview.
- Shared the published content card between the student feed and Admin preview. This reproduces the content card, and does not yet reproduce the full destination page.
- Replaced blanket calendar and contest migration advice with specific storage diagnostics.

## Verification

- Web TypeScript and targeted ESLint passed.
- Editor math and storage diagnostic assertions passed.
- Static catalog, local SQLite visibility and publication guards passed.
- Calendar date verification passed all 167 checks.
- Content Studio, site-content and Admin Portal security checks passed.
- OpenNext completed the production build after the shared content-card change, using workspace-local temporary and Wrangler configuration directories. Windows compatibility and React 18 deprecation warnings remain.
- A sample scan of generated static JavaScript and assets found no literal matches for the sampled school source text. This does not establish that all public HTML, payloads or other bundles exclude hidden content.
- Authenticated browser acceptance workflows remain unverified.

## Release and database boundaries

The remote feature branch was absent at the latest check. A push remains gated because Cloudflare deployment settings could not be confirmed. GitHub workflow triggers were inspected. No deployment, PR or remote migration was performed.

Migration 0014 was previously tested on isolated local D1 only. Preview and production migration status remain UNKNOWN. No remote migrations were applied.

## Remaining work

1. Complete source-aware editing and adoption for eligible CSIT and other resource types, including reconciliation and revision history.
2. Audit all public routes and generated assets for hidden source exposure. The existing visibility overlays do not remove source from public bundles.
3. Complete independent content-type editing and real destination-page previews, including unpublished content and media.
4. Verify notice, calendar, contest, media, MCQ, review and import workflows against isolated storage and authorized test sessions.
5. Resolve remaining system health and SEO gaps, run the full acceptance suite and production build, then review the complete diff.
6. Verify deployment triggers before any push. Prepare a review PR only when acceptance criteria are met.
