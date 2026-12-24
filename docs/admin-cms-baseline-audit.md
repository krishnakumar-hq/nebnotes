# Admin CMS baseline audit

**Branch:** `feature/nebnotes-unified-admin-cms-20261224`  
**Baseline commit:** `19a2e345a51a398ee0d3e44afed98929cb16046c`  
**Audit scope:** Repository source and configuration only. No production or preview database was queried, no migration was applied, and no live Admin session was available.

## Working functionality found in source

- `/admin` is protected by `requirePrimaryAdminPage`; the dashboard uses `AdminShell` and renders overview, analytics, students, school content, CSIT, media, reviews, calendar, contests, reports, roles, audit and health panels.
- Admin APIs use Firebase bearer-token verification through the server RBAC layer. Sensitive updates commonly require primary-owner authorization and fresh reauthentication.
- School and CSIT managed records have D1-backed routes, version/history tables and separate lifecycle values. Media has a separate `MEDIA_DB` adapter and health/quota reporting.
- The public school-content endpoint validates destinations against the static subject/chapter registry and returns only D1 records with `status='published'`.
- CSIT has official static course/resource registries and separately stored managed resources. Source comments preserve the Unit 1 public / later-unit protected boundary.
- Preview D1 bindings are explicitly isolated from production in `web/wrangler.worker.toml`.

These findings are source-level; they do not prove live bindings, applied migrations, authentication or end-to-end behavior.

## Broken or disconnected behavior

- `web/app/admin/[...slug]/page.tsx` is a catch-all 404. The Admin UI is tab state inside `/admin`, so expected deep links to sections or records do not resolve.
- `/api/admin/studio-library` is not called by any current Admin component. Its own comment explicitly limits it to D1 records; static curriculum and lesson data are excluded. It therefore does not provide the requested unified content library.
- School, CSIT, review, media and curriculum views are separate modules. The library endpoint’s filtering and pagination cannot currently be reached through the Admin UI.
- The public school-content endpoint merges only managed D1 content into a validated static destination; there is no implemented static-vs-managed reconciliation or visibility override for a static lesson.
- `MathRenderer` catches KaTeX errors and renders a lossy text fallback. It does not return structured diagnostics (formula, source location, KaTeX error) to the editor, and publishing is not visibly gated on a shared validation result.
- The System Health endpoint has generic query failures and several migration-specific messages that can be wrong when a binding, table, column, permission or query is the actual problem.

## Partial functionality

- School and CSIT managed content support drafts, review/published states, version history and attachments, but their editing/publishing routes and data models remain separate.
- Editorial Review aggregates school records, CSIT records and submissions, but its queue includes drafts as review items and exposes a checklist in the client; this is not equivalent to a full shared review state machine.
- Static curriculum hierarchy and CSIT registries can be browsed, but are not dynamically editable from the web CMS.
- Media and analytics have real backing APIs, though end-to-end operation depends on external bindings, migrations, Firebase and permissions not verified here.
- The dashboard contains user-facing management areas, but source presence alone does not establish that every action, error state, export or permission workflow works.

## Missing from the inspected implementation

- One searchable library spanning static and D1 school/CSIT records, with source identifiers and duplicate reconciliation.
- Safe static-record adoption and visibility overrides that preserve original content while preventing student-facing duplicates.
- General dynamic academic catalog persistence and routable new structures beyond the existing registries.
- Exact student-renderer preview for edited unsaved content across destinations, plus protected draft preview links.
- Complete question-bank and paper-builder workflows, broad website/SEO content management, and a unified import/export package workflow.
- Verified full acceptance workflows for preview and student-facing publication.

## Database and source map

- `ANALYTICS_DB` points to `nebnotes-analytics` in production and `nebnotes-analytics-preview` in preview; both use `../migrations`.
- `MEDIA_DB` points to `nebnotes-media-prod` in production and `nebnotes-media-preview` in preview; both use `../media-migrations`.
- School managed content, history, review queue, CSIT managed content, calendar, contests and activity migrations live in the root `migrations/` directory.
- Media schema lives in `media-migrations/` and is separate from analytics/content D1.
- Static school structure/content is under `shared/data/` and `shared/data/editor-content/`; CSIT registry/content is under `shared/data/bachelors/`.
- Wrangler configuration was inspected, but live/local/preview/production migration status was not queried. No D1 command was run.

## Python Studio duplication

- `tools/python-studio` contains a full editor, importers, preview, D1 and GitHub adapters, static publishing code and its own tests.
- Legacy launchers/editors remain under `scripts/`. The repository currently has multiple launch entry points, so the single canonical launcher requirement is not met.
- This audit did not change Python Studio or its launchers.

## Security and operational notes

- Admin API authorization is substantially server-enforced in inspected routes; `primaryOwnerOnly` restrictions are intentionally retained.
- Public school content selects published rows only. A database failure currently returns an empty `static-only` response with an `unavailable` flag, which may mask operational failure from clients.
- No secrets were changed or queried. Wrangler contains public Firebase client configuration, not proof of an admin credential.
- Current production migration state and actual media quota are unknown. Production migration commands must remain approval-gated.

## Prioritized implementation plan

1. Add an Admin-facing unified content library with stable source-aware static and D1 records, safe search/filtering and clear edit/adopt capabilities.
2. Reconcile public delivery so managed/static duplicates and visibility overrides are explicit and testable.
3. Align editor persistence, revision checks, diagnostics and preview with the actual student renderer; keep invalid equations from silently degrading.
4. Consolidate publication/review lifecycle and verify secure student visibility on local or isolated preview D1.
5. Complete assessments, media, CSIT and platform-management workflows against real APIs; add tests for each operation.
6. Make System Health errors distinguish bindings, schema drift, permission failures, conflicts and database/network failures; verify migration state separately per configured database.
7. Audit Python launchers and publishing paths; preserve preparation/import functionality while preventing competing publication.

## Implemented in this branch so far

- The owner-only `studio-library` summary now indexes the static grade, subject, chapter, CSIT course, public resource and protected server resource registries together with school/CSIT/calendar D1 summaries. Static entries carry stable registry IDs and a source label; protected resource bodies are not returned.
- `/admin` now has a unified searchable library view with source/status filters, pagination and source availability counts.
- System Health D1 failure details now distinguish common missing-table, missing-column, permission, network and query failures. It no longer prescribes migrations 0005/0006/0007 for unrelated errors.

The library is currently a source-aware browser, not a complete reconciliation or editing workflow. Repository-backed `shared/data/editor-content` JSON records are not indexed yet, static records cannot yet be adopted or hidden through D1, and rows do not yet deep-link to an exact edit record. These remain Phase 1 work.

