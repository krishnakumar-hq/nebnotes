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

## Continuation work completed locally

- Added additive D1 migration `migrations/0005_managed_school_content.sql` for versioned managed resources and genuine administrator source-verification history.
- Added server-authorized content management (`/api/admin/site-content`) with curriculum-registry destination validation, draft/publish/unpublish states, optimistic versions, history snapshots, audit events, and recent reauthentication for publication changes. `/api/public-content` returns only published resources for registered routes; the existing subject, chapter, notice and results pages render these resources after page load while retaining bundled material.
- Added an administrator School Content interface with preview, edit, version history and publication state; the existing import tool now persists validated imported records as drafts instead of only reporting that they were staged.
- Added `/api/admin/data-sources` and an Admin Data Sources panel that runs authenticated checks for Firebase Auth, Firestore profile and Unit 1 CSIT, Storage protected namespace, D1, tracked student records, editorial submissions, managed content, audit logs and bundled registries. It persists genuine verification times and reports unavailable/degraded sources separately from content modification time.
- Added verified administrator email-change initiation with reauthentication, email confirmation, Firestore profile synchronization under a narrow verified-token rule, and staff-role email refresh by immutable UID. Primary Super Admin authority now follows the configured UID across a verified email change. Phone input is country-code normalized and explicitly remains UNVERIFIED because no phone-verification service is configured. Existing password change still requires reauthentication, applies the existing 8-character minimum, and clears fields after success.
- Added signed-Firebase-token integration regressions for managed-content persistence/publication and CSIT public/protected API access. No public practical-report attachment path was introduced; Firestore and Storage rules remain protected.
- Browser checked 12 requested routes at 320, 375, 390, 768, 1024 and 1440 CSS pixels. After resolving a header overflow at tablet and desktop widths, the rebuilt local site showed no horizontal overflow, broken images, or client exceptions in that sweep. Keyboard Tab reached a visible focus outline; existing reduced-motion CSS rules were confirmed. Authenticated student/admin screens were checked only as unauthenticated because no test credentials were available.
- The social preview and new APIs are still absent on production: `https://nebnotes.pages.dev/og-nebnotes.png` returned 404, `/api/public-content` returned 404, while the homepage, official logo and Apple icon returned 200. Production has not yet been deployed with this work.

## Verification and deployment status

- Passed locally: `npm run lint` (existing warnings only), `npm run build` (668 generated routes in the master-integrated worktree), `npx tsc -p web/tsconfig.json --noEmit`, `npm run test:site-content`, `npm run test:bachelors-access`, `npm run test:admin-account`, `npm run test:website-repairs`, `npm run test:security`, `npm run test:bachelors-auth`, `npm run test:rbac`, `npm run test:rate-limit`, `npm run test:analytics`, `npm run test:calendar`, and `npm run test:bachelors` (925 checks after correcting its obsolete public-practical expectation). The local `test:pdf` command exited 0 but reported partial verification because `pdftotext` was unavailable and standard jsPDF fonts lacked Nepali glyphs.
- GitHub Actions run 67 for head `7c7650d3933b007855555d9cdcc2cd7a8364c6c6` passed editor validation, security suites, auth, rate limits, analytics, PDF tests, TypeScript, the standard Next build, and the actual `next-on-pages` Cloudflare build.
- The independent Cloudflare Pages PR check for the same commit completed with **failure**. Its status page exposes only “Build failed”; detailed logs are behind Cloudflare's dashboard bot verification and could not be retrieved. Do not treat the passing Actions build as a successful Cloudflare deployment.
- PR [#55](https://github.com/krishnakumar-hq/nebnotes/pull/55) targets `master`, is open and mergeable, but remains unmerged because the Cloudflare Pages check failed. The branch is `codex/website-audit-repair`, head `7c7650d3933b007855555d9cdcc2cd7a8364c6c6`. It contains the continuation commit `cd148fa` and master integration commit `7c7650d`.
- Production `https://nebnotes.pages.dev` has not been deployed with these changes. The prior live checks found `/og-nebnotes.png` and `/api/public-content` returning 404. No production test content was published.
- D1 migration `0005_managed_school_content.sql` has not been applied. Wrangler is not available in the Windows checkout (`wrangler` command not recognized), so the remote database migration status could not be checked or changed.
- The original working checkout's pre-existing deleted scripts and untracked files were preserved. A separate worktree was used for master integration and verification. Windows `npm run pages:build` remains blocked because `next-on-pages` cannot spawn `npx`; the GitHub Ubuntu `next-on-pages` build passed.

## Remaining blockers

- Inspect the Cloudflare Pages failure logs in the authenticated dashboard (the dashboard currently presents a bot verification challenge to automation), fix any Cloudflare project or application issue indicated there, and rerun the PR check.
- Once Cloudflare's check passes, merge PR #55, apply and verify D1 migration 0005 with an authenticated Wrangler environment, then confirm the master deployment and production routes/assets. The task is not complete until those live checks pass.
