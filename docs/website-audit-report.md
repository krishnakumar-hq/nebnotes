# Website audit and repair report

Date: 2026-12-13
Scope: existing Next.js website only (`web/`); mobile app was not changed.

## Repository state

- Branch created: `codex/website-audit-repair` (from the checked-out `master`).
- The checkout began dirty: many tracked files under `scripts/` were already deleted and multiple untracked directories/files were present. Those changes were preserved and not staged or reset.
- Root and website package scripts, `README.md`, `AGENTS.md`, Next configuration, `web/wrangler.toml`, Firebase/Firestore/Storage rules, route handlers, and the student/admin pages were inspected.

## Findings confirmed in code

### Authentication and protected CSIT resources

- `web/app/api/bachelors/resources/route.ts` already checks Firebase ID tokens and verified email for Unit 2+ requests; the course-wide path was intended to return only Unit 1 to visitors.
- The course-wide response had an explicit exception returning the CSC115 practical collection publicly. That exception is removed. The filtering rule now lives in `shared/data/bachelors/resourceAccessPolicy.ts` and is covered by a regression check.
- CSC115 practical material is embedded in the server protected resource module, not a public static asset. `storage.rules` denies reads by default and limits `/bachelors/protected/**` to verified users or administrators. No attachment URLs were found in the practical collection source.
- The authoritative primary administrator UID is resolved in `web/lib/rbacServer.ts`; browser-supplied role values are not used for role resolution. `web/app/api/admin/roles/route.ts` blocks creating another `SUPER_ADMIN`, changing or revoking the primary identity, and self-revocation.

### Student workspace

- `/dashboard` already calculates bookmarks, school progress, CSIT saved courses/units, and streak display from existing student state. School bookmarks/progress are local browser storage (`web/lib/dataStore.ts`); CSIT state attempts Firebase persistence (`web/lib/bachelorStore.ts`) and keeps a local copy. The dashboard now says this plainly and shows the student profile image when available.
- The desktop nav previously exposed the dashboard as an unlabeled bookmark icon; desktop, account dropdown, mobile navigation, profile, and footer now identify **Student Dashboard**.
- `/profile` saves the student's existing profile/preferences through the auth context and has a direct dashboard link. No new data store was introduced.

### Administration and content architecture

- `/admin` verifies its session through `/api/admin/verify`. The existing Cloudflare D1 overview endpoint returns actual aggregate metrics; its UI has a refresh control. The overview now reports a server-generated successful D1 refresh time and handles failures with retry feedback. This timestamp describes that D1 request only, not all site data sources.
- Admin student support and role/audit endpoints are server-authorized. Bachelor's resource create/update/delete uses `/api/admin/bachelor-resources`, verifies permission, and writes through Firestore REST with audit logging.
- Important limitation: school curriculum pages read build-time data from `shared/data/*` via `web/lib/dataStore.ts`. In `/admin`, school review status updates are client state (`handleUpdateStatus`) and the import action validates JSON only (`handleBulkImport`); they do not update the public static curriculum. `/api/admin/content-reviews` persists submission metadata in D1, not complete curriculum bodies. Do not treat these controls as a complete published content-management system.
- Admin profile already supports display name/contact phone and a Firebase reauthenticated password update. It currently displays email as read-only; no safe email-change flow is implemented. Adding email changes requires preserving the server's primary-owner identity behavior and verification lifecycle.

### Branding, calendar and curriculum display

- The existing `web/public/neb-notes-logo.png`, `icon.png`, `logo.png`, and `apple-icon.png` are byte-identical. Metadata now declares the official logo as the favicon/shortcut/Apple icon source rather than emitting four competing declarations.
- A 1200×630 branded Open Graph/Twitter image was generated from the official logo. Root canonical metadata remains on `https://nebnotes.pages.dev`.
- The homepage's requested English label and Nepali tagline were removed from the identity card. Its compact month grid uses `generateBSMonthGrid` and `getCurrentNepalDate`, with BS month navigation and the engine's current-date flag.
- The Grade 12 Nepali `पाठ्यक्रम अवलोकन` table and its dedicated CSS were removed; the existing subject lessons and chapter navigation remain.
- Coverage previously displayed the fixed value `2026-10-23` as “Last verified sync.” Coverage data is build-time bundled, so it now has no sync date and the UI identifies that limitation instead of asserting a live sync.

## Changes in this work

- Protected course-wide resource filtering: `shared/data/bachelors/resourceAccessPolicy.ts`, `web/app/api/bachelors/resources/route.ts`.
- Student/admin entry points: `web/components/Navbar.tsx`, `web/components/Footer.tsx`, `web/app/profile/page.tsx`, `web/app/auth/login/page.tsx`, `web/app/dashboard/page.tsx`.
- Branding and social metadata: `web/app/layout.tsx`, `web/public/og-nebnotes.png`.
- Homepage calendar: `web/components/calendar/MiniNepalCalendar.tsx`, `web/app/page.tsx`.
- Coverage timestamp correction: `shared/data/coverage.ts`, `shared/types.ts`, `web/components/CoverageMatrix.tsx`, `web/app/api/admin/overview/route.ts`, `web/components/admin/AdminGovernancePanels.tsx`.
- Nepali table removal: `web/app/subjects/[subjectId]/page.tsx`, `web/app/globals.css`.
- Regression checks: `scripts/verify-website-repairs.ts`, `package.json`.

## Outstanding work

- Implement persistent management of build-time school notes, notices, results, and other public content; define a migration/publication model first so each resource has a strict destination and existing routes keep working.
- The overview does not yet verify all requested data sources (Firestore curriculum, CSIT catalog, editorial content and all audit sources). It only timestamps a successful D1 analytics refresh. `/api/admin/verify` remains an authentication verification record.
- Add the administrator email-change and phone validation/verification flows; keep the primary-owner identity stable through any verified email change.
- The complete responsive/keyboard/auth-boundary matrix and live deployment verification have not been performed. No files were pushed, no PR was created, and no production deployment was made.
- The repository's existing verification scripts referenced by `test:security`, `test:rbac`, `test:bachelors-auth`, `test:bachelors`, `test:calendar`, and `test:analytics` were absent at task start. The requested scripts therefore cannot run without restoring/replacing those user-deleted files.
