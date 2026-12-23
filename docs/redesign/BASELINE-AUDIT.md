# NEB Notes Nepal — Baseline Audit & Gap Inventory

**Branch:** `feature/nebnotes-complete-ui-ux-redesign` (merged with `origin/master` @ `f5a9c0d`)  
**Audit Date:** 2026-12-23  
**Scope:** Full repository (`web/`, `shared/`, `scripts/`, `tools/python-studio/`, `migrations/`, `.github/workflows/`).

---

## 1. Route Inventory

### Public & Student Routes (`web/app/`)
- `/` — Public homepage (`HomeClient.tsx`)
- `/grades`, `/grades/[grade]` — Grade 6–12 directory & grade landing
- `/subjects`, `/subjects/[subjectId]` — Subject explorer & subject detail
- `/subjects/[subjectId]/chapters/[chapterId]` (+ `exercises/1-1`, `1-2`, `1-3`, `2-1`, `2-2`) — Chapter/lesson reading & interactive exercises
- `/bachelors`, `/bachelors/csit`, `/bachelors/csit/[semester]`, `/bachelors/csit/[semester]/[course]`, `/bachelors/csit/[semester]/[course]/[unit]` — TU B.Sc. CSIT 8-semester portal (Unit 1 public, Unit 2+ verified student gated)
- `/solutions`, `/questions/[questionId]` — Question Bank & individual question pages
- `/important-questions`, `/model-papers`, `/assignments`, `/study-tools`, `/glossary` — Exam prep & study tools
- `/notices`, `/notices/[slug]`, `/results`, `/calendar` — Notices, results, dual B.S./A.D. calendar (`Asia/Kathmandu`)
- `/community`, `/contact`, `/about`, `/privacy`, `/terms`, `/cookies`, `/guides`, `/guides/[slug]` — Informational & legal routes
- `/ai-solver` — Legacy AI Question Solver (to be retired/marked non-interactive Coming Soon per owner directive)
- `/auth/login`, `/auth/register`, `/auth/forgot-password`, `/auth/verify-email`, `/auth/complete-profile` — Firebase Auth + Turnstile
- `/dashboard`, `/profile` — Authenticated student dashboard & profile

### Protected Admin & Developer Routes
- `/admin/login`, `/admin`, `/admin/profile` — Standalone Admin Portal (`AdminShell.tsx`, `AdminDashboardClient.tsx`)
- `/developer/login`, `/developer` — Separate Developer Portal
- `/editor-preview` — Python Studio local/preview route

### API Routes (`web/app/api/`)
- Public: `/api/search`, `/api/public-content`, `/api/public-calendar-events`, `/api/published-mcqs`, `/api/published-mcqs/attempts`, `/api/bachelors/resources`, `/api/bachelors/media/[...key]`, `/api/media/[...key]`, `/api/proxy-pdf`, `/api/contact`, `/api/auth/verify-turnstile`
- Student Analytics: `/api/analytics/events`, `/api/analytics/student`
- Solver: `/api/solver` (to be retired from active student UI)
- Admin: `/api/admin/{activity,audit-logs,auth-events,bachelor-resources,calendar-events,content-reviews,contests,data-sources,media,overview,roles,session,site-content,students,studio-library,verify}`, `/api/analytics/admin`, `/api/analytics/admin/export`
- Developer: `/api/developer/{diagnostics,verify}`

---

## 2. Baseline Verification Results (Post-Merge with `origin/master`)

- `npx tsc -p web/tsconfig.json --noEmit`: **PASS** (`TSC=0`)
- `npm run test:redesign`: **PASS** (stream isolation, Grade 11/12 Nepali & English integrity, student progress)
- `npm run test:security`: **PASS** (all 9 security, 5 bachelor auth, admin auth events, 9 RBAC, 6 portal/upload suites)
- `npm run test:seo`: **PASS** (813 unique public URLs)
- `npm run test:glossary`: **PASS** (1050 sourced entries)
- `npm run test:consent-navigation`: **PASS**
- `npm run test:analytics`: **PASS** (all 12 suites)
- `npm run test:calendar`: **PASS** (167/167 tests)
- `npm run cloudflare:build`: Verified locally with `@opennextjs/cloudflare` v1.21.2 + Next.js 16.5.3

---

## 3. Cloudflare Build Failure Diagnosis (Section 24A)

- **Last passing build:** `2026-12-20T09:12:59.443595Z`, commit `29afc4cd6377189d52454ad23d27377207e8a6a8` (PR #78), Cloudflare Pages (`Using v2 root directory strategy`), Next.js `14.2.35`, `@cloudflare/next-on-pages@1.13.16`.
- **Failing build:** `2026-12-23T10:09:01.291594Z`, commit `f5a9c0d17334c4a2705c141243d551e9a31ee0c2` (PR #98 on `master`), Cloudflare Pages (`Using v2 root directory strategy`), still invoking `npx --yes --legacy-peer-deps @cloudflare/next-on-pages@1.13.16`.
- **Earliest causal error:** `web/wrangler.toml` was migrated to OpenNext Cloudflare Workers (`main = ".open-next/worker.js"`, no `pages_build_output_dir`), causing Pages to skip `wrangler.toml` and `@cloudflare/next-on-pages` to fail with `The following routes were not configured to run with the Edge Runtime: /admin/profile, /admin, /api/...`.
- **Root cause:** Account-side Cloudflare Pages build configuration still runs legacy `@cloudflare/next-on-pages` on `master`, whereas the codebase uses `@opennextjs/cloudflare` (Node.js runtime Workers). `nebnotes.pages.dev` continues serving the previous successful Pages deployment (`29afc4cd`). No code workaround (`runtime = 'edge'`) should be added; per `docs/deployment/cloudflare-workers-production-cutover.md`, Workers Builds should be used for `nebnotes` and Pages auto-builds paused/disconnected by the owner.

---

## 4. Gap Inventory (PR #86 vs. Owner Requirements)

### Already Satisfied by PR #86 + PR #84
- Sage/forest-green design tokens (`design-system/neb-notes-nepal/tokens.css`), shared UI states (`web/components/ui/states.tsx`), `AdminShell.tsx`, developer portal separation.
- Question Bank pagination, Model Paper practice, Calendar B.S./A.D. + `Asia/Kathmandu` handling.
- Secure published MCQs, Python Studio cloud-first authoring, B.Sc. CSIT 8-semester structure & Unit 2+ gating.

### Missing / Needs Fixing
1. **Grade 6–12 Curriculum Catalogue (Sec 4A):** Grades 6, 7, 8, 9 and several Grade 11/12 Humanities/Education/Law/Management subjects have `0` or `1` chapters (notably Grade 6 Math = 1, Grade 6/7/8/9 English = 0). Need canonical CDC/NEB-aligned units/chapters and lesson pages with truthful editorial-preparation states + official support email contact action.
2. **Educational Reading Spacing & View-Only Access (Sec 5, 5A):**
   - Consolidate lesson reading spacing so Nepali/English/Math/Science have consistent, compact vertical rhythm without altering educational text, and ensure previous/next lesson navigation appears only at the bottom of the lesson.
   - Remove learner-facing download controls (`PdfDownloadButton` in `/assignments` and any student-facing download links in `EditorPreviewClient` / lesson views) while keeping admin exports/media manager intact and on-site viewing functional.
3. **AI Question Solver Retirement (Sec 7) & Search Cleanup (Sec 20):**
   - Retire `/ai-solver` active form/Gemini calls; render a non-interactive Coming Soon/Unavailable page on `/ai-solver`, and ensure no active solver links appear in navigation, homepage, dashboard, or study tools.
   - Audit `SearchModal.tsx` and `/api/search` for any redundant/placeholder UI elements.
4. **Auth Redirects, Branded Transition & Marketing Consent (Sec 9, 15):**
   - Change default post-login and post-signup redirect from `/profile` to `/` (except admin/developer portals), and ensure logout navigates cleanly to `/`.
   - Ensure login/register primary button has a non-book branded success morph before navigating to `/`.
   - Add separate, unchecked-by-default optional marketing email consent checkbox at registration/profile, independent of cookie/terms consent, stored with timestamp/source/policy version.
5. **Student Dashboard Sync & Admin-Only Activity Deletion (Sec 10):**
   - Remove self-service `Delete My Learning Analysis` from `/dashboard` and `/api/analytics/student` `DELETE` (or restrict deletion to admin-only `/api/admin/students` with audit log + confirmation), and show email-request instructions using the configured support email.
   - Ensure `/dashboard` syncs with D1 `/api/analytics/student`, shows only opened/in-progress/completed items, and obeys consent/opt-out.
6. **Copyright & Attribution Wording (Sec 15):**
   - Update footer/about/terms/privacy attribution to accurately distinguish CDC, NEB, TU/CDCSIT materials from independent NEB Notes Nepal content without implying affiliation.
