# Website audit and follow-up execution report

Date: 2026-12-13 (Nepal time)
Repository: `krishnakumar-hq/nebnotes`
Production origin: `https://nebnotes.pages.dev`

## Baseline and merged work

- Follow-up work started from the exact requested baseline `7bf82df8a3d9349e4457a3c174b3569f70a83c50` on `origin/master` in an isolated worktree. The original `C:\Krishna\EduAPP` checkout, including its pre-existing deleted and untracked files, was left untouched.
- PR [#55](https://github.com/krishnakumar-hq/nebnotes/pull/55) merged at `05d1764a7172a9a3580c0f8cd3d9612a2ed07c93`.
- PR [#56](https://github.com/krishnakumar-hq/nebnotes/pull/56) fixed the Cloudflare Pages Worker bundle-size failure and merged at `7bf82df8a3d9349e4457a3c174b3569f70a83c50`.
- The GitHub Actions workflow and the Cloudflare Pages check on PR #56 both succeeded. The Cloudflare check linked deployment `47515990-0bec-49c9-b870-b227fbc3d08f`.
- Consolidated website follow-up PR [#57](https://github.com/krishnakumar-hq/nebnotes/pull/57) merged at `846fd4b364c55259aef42e56a3687dd48ef1b370`. Its check run and Cloudflare Pages preview passed on head `97add8b60526688c7f1958ad90a4ae9a306c6906`.
- The later owner-page server session change was pushed after PR #57 merged. Follow-up PR [#58](https://github.com/krishnakumar-hq/nebnotes/pull/58) contains commit `40a8faa2fece6496ec3e076ccbee443d0cc0189c`; its fresh GitHub Actions and Cloudflare Pages checks are running. The owner-only API checks from PR #57 are already deployed; server-gated `/admin` and `/admin/profile` remain pending this follow-up deployment.

## Website changes in the follow-up branch

- Replaced the crowded header with Grades, Exam Preparation and Notices as the primary content links; retained secondary destinations, student account links and the distinct Admin Portal link in the hamburger menu.
- Removed the homepage calendar preview as well as the small calendar widget. Promoted one existing TU B.Sc. CSIT presentation with course illustrations already in the repository.
- Added logo-derived 16px and 32px PNG icons, a multi-size `favicon.ico`, a 180px Apple touch icon and matching Next metadata.
- Added `/terms` and `/cookies`, revised `/privacy`, and added persistent analytics consent controls. Optional first-party and GA analytics are disabled until consent; GA remains inactive unless a real measurement ID is configured.
- Added server-side Turnstile verification and strict field typing to contact submissions. Contact delivery remains dependent on genuine Turnstile and Resend configuration.
- Removed wildcard CORS headers from solver and PDF proxy APIs; preserved same-origin use.
- Added `noindex` metadata to dashboard, profile, authentication and administration layouts; removed private student routes from sitemap and robots discovery rules.
- Restricted all 17 permission checks across `/api/admin/*` to the immutable primary owner UID, after Firebase token and verified-email validation. Developer Portal checks remain separate. Sensitive operations retain their reauthentication checks.
- Updated the Cloudflare adapter declaration and both lockfiles to 1.13.16, matching the Pages build command. Version 1.13.16 advertises a Next peer range starting at 14.3; the project remains on Next 14.2.35 and the build uses the same `--legacy-peer-deps` compatibility mode as the repository build command/CI.
- Kept editor preview and math-rendering test routes development-only.

## Security and implementation limits

- The Admin API tests deny ordinary students, stale legacy admin claims, D1 staff role entries and `ADMIN_UIDS`/`ADMIN_EMAILS` allowlists. The immutable owner UID is still authorized when no D1 role record exists.
- `/admin` and `/admin/profile` are server-rendered route wrappers that require a signed Firebase ID token in a short-lived `HttpOnly`, `Secure`, `SameSite=Strict` cookie. The cookie is issued only after server verification of the immutable primary UID and verified email, expires no later than the ID token, and is refreshed while an authorized admin page is open. Logout clears it. The routes redirect to admin login when verification fails; Admin APIs independently require a verified bearer token and the same primary UID.
- The registered student view is based on available analytics/profile records, not a complete Firebase Authentication directory. A Firebase Admin service-account integration is not configured; do not interpret analytics records as every registered user.
- The phone field remains explicitly unverified because no phone verification provider is configured. No MFA setup is advertised as active.
- `npm audit` reported 25 total dependency advisories (including 1 critical and 16 high across the complete dependency graph). `npm audit --omit=dev` reported 7 production dependency findings (1 critical, 5 high and 1 low), involving Next.js, Firebase/Firestore gRPC and KaTeX. The available Next remediation is a major-version upgrade; it was not applied because it would invalidate the current Cloudflare adapter compatibility without a separate migration and full verification. A semver-safe audit-fix dry run stalled on registry access and was stopped without changing files.
- Gitleaks is not installed in this environment. A complete Git-history secret scan and credential rotation were not performed; no secret value is included in this report.

## Database, Cloudflare and live status

- Migration `migrations/0005_managed_school_content.sql` is in the merged repository history; its remote D1 application status has not been verified. Wrangler is unavailable in this Windows checkout, so no remote migration or backup was attempted. No production data was changed.
- The merged PR #56 and PR #57 Cloudflare Pages checks succeeded. PR #58 CI and Pages deployment checks are pending.
- Current live smoke requests returned 200 for `/`, `/apple-icon.png`, `/robots.txt`, `/sitemap.xml`, `/og-nebnotes.png`, `/grades`, `/bachelors`, `/bachelors/csit`, `/notices`, `/privacy`, `/auth/login`, `/profile`, `/dashboard`, `/admin/login` and `/admin`. The new `/favicon.ico`, favicon size variants, `/apple-touch-icon.png`, `/terms` and `/cookies` are not yet deployed (404 on the current production version).
- Anonymous direct request to `/api/bachelors/resources?courseId=csit-2079-csc115&unitNumber=2` returned 401 on production. Anonymous `/api/admin/verify` also returned 401. Local access integration tests cover visitor, unverified and verified student cases and Firestore/Storage rules.
- The Windows `next-on-pages` command fails at adapter startup with `spawn bash ENOENT`; the Ubuntu GitHub Actions Pages build on merged commit `7bf82df` passed. Follow-up code must pass the same GitHub Pages check before merge.
- Cloudflare dashboard build logs were not open in Chrome during this run. The earlier Pages issue was resolved by PR #56. PR #58 has a new Pages check in progress; inspect its dashboard log if that check fails.

## Verification on this follow-up branch

Passed locally:

- `npm run test:website-repairs`
- `npm run test:consent-navigation`
- `npm run test:security` (all four suites)
- `npm run test:site-content`
- `npm run test:bachelors-access` (including Firestore and Storage rules)
- `npm run test:bachelors-auth`
- `npm run test:admin-account`
- `npm run test:rbac` (owner-only Admin API and secure server-session assertions)
- `npm run test:rate-limit`
- `npm run test:calendar` (167/167; calendar page functionality remains while homepage/navigation promotion is removed)
- `npx tsc -p web/tsconfig.json --noEmit`
- `npm run lint` (passes with existing warnings)
- `npm run build` (Next 14.2.35; generated 670 routes after server-gating admin pages)
- `git diff --check`

The follow-up Cloudflare Pages build must be confirmed in GitHub Actions because this local Windows environment cannot spawn the adapter's `bash` subprocess.

## Outstanding work

- Wait for PR #58 GitHub security, typecheck, standard build and Cloudflare Pages checks; merge only if all required checks pass.
- After merge, verify the Cloudflare production deployment and rerun live smoke tests for the favicon, legal pages, sitemap, robots, metadata and APIs.
- Use authenticated Wrangler access to inspect migration 0005 status, make a protected readable backup before any migration, and apply only if pending.
- Obtain Cloudflare dashboard access if a future Pages check fails, and owner-provisioned credentials for features that explicitly require Firebase Admin, Turnstile, Resend or GA4.
- Plan a supported Next.js/Cloudflare adapter upgrade to resolve remaining production dependency advisories.
