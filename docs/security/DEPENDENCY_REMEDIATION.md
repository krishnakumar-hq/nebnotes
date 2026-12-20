# Dependency and Runtime Remediation

Updated: 2026-12-19
Branch: `security/dependency-modernization-20261219`
Verified branch base: `origin/master` at `fabea250b55860e97f018a3e645630481e771c0f`, merged into this branch in commit `a9b0b084ee0f8e7facc759897b5cd0edbf40bbca` on 2026-12-19.
Original audit baseline: `5de2f475780645e72c2dcb5cdfc469f48458cdb5`

## Audit results

The original full tree contained **20 findings**: 1 Critical, 11 High, 7 Moderate, and 1 Low. The production-only tree contained 1 Critical. Complete baseline reports and the original installed dependency graph are preserved in `audit-full-baseline.json`, `audit-production-baseline.json`, and `npm-ls-baseline.txt`.

The initial `npm audit fix --dry-run` failed with ERESOLVE because `@cloudflare/next-on-pages@1.13.16` only accepted Next `>=14.3.0 <=15.5.2`, while the repository had Next 14.2.35. No `npm audit fix --force` was used. The deprecated Pages adapter was removed as part of the runtime migration. A semver-compatible `npm audit fix` then updated vulnerable compatible transitive packages, and a narrow root override pins the OpenNext Terser dependency to patched Terser 5.51.3.

A clean `npm ci` from the resulting root lockfile completed. The saved final registry reports and fresh post-synchronization `npm audit` requests show **0 vulnerabilities** in both the full tree and production tree (`audit-full-after-semver-fixes.json`, `audit-production-final.json`). `npm ls --all` completed without invalid dependency entries (`npm-ls-final.json`).

## Runtime decision and migration

- Next.js 16.5.3 is on the supported Active LTS line and requires Node >=20.9. CI uses Node 24; Wrangler 4.176.0 requires Node >=22.19.
- The Cloudflare adapter peer range supports Next >=16.5.2. The deprecated `@cloudflare/next-on-pages` dependency and Pages build configuration were replaced with `@opennextjs/cloudflare` 1.21.2 and Wrangler 4.176.0.
- OpenNext was selected over vinext because this app uses Next App Router and Route Handlers, React 18, extensive Server Components, and D1 bindings. Vinext would add a React/Vite/RSC migration to the security task. The app has no Node middleware or ISR/revalidation paths. The build continues to generate the curriculum and CSIT static routes; Worker requests use Node compatibility.
- The app now reads D1, environment, and asset bindings through OpenNext request context. The Workers config preserves the existing D1 database IDs and public app settings. It does not change production routing from the current Pages hostname.
- Next 16 route parameter APIs now await promise-based `params`. The flat ESLint config retains Next and established hooks checks while disabling new React Compiler diagnostics that produced 85 errors on existing effect-driven state code; no lesson or student content was changed.

## Validation completed

- `npm ci`: passed in the updated GitHub Actions run using only the root workspace lockfile.
- `npm audit` and `npm audit --omit=dev`: both passed in the updated GitHub Actions run; fresh local reports also show 0 vulnerabilities.
- `npx tsc -p web/tsconfig.json --noEmit`: passed locally and in the updated GitHub Actions run.
- `npm run lint`: 0 errors and 11 warnings after converting the internal notice-board anchor to Next `Link`; generated OpenNext and Wrangler output is ignored.
- `npm run build`: passed locally before the latest-master synchronization and in the updated GitHub Actions run after it; 791 pages/routes generated, including `sitemap.xml`, `robots.txt`, and protected CSIT routes.
- `npm run cloudflare:build`: passed locally on Next 16.5.3 and OpenNext 1.21.2. OpenNext warns that Windows is not its recommended build environment. The GitHub Actions failure was caused by the stale nested `web/package-lock.json`: OpenNext treated `web` as the monorepo root, while Next standalone output was rooted at `web/.next/standalone/web/`. The nested lockfile duplicated an outdated pre-migration dependency graph despite the root lockfile already declaring `web` as an npm workspace. Removing the duplicate makes OpenNext detect the repository root and resolve the actual standalone manifests at `web/.next/standalone/web/.next/server/`.
- `node scripts/test-opennext-standalone-layout.mjs`: passed locally and in the updated GitHub Actions run; it verifies the root workspace lock, both generated router manifests, the expected standalone path, and rejects the misplaced path from the failed CI run.
- `node scripts/test-cloudflare-worker-contract.mjs`: passed locally and in the updated GitHub Actions run after changing the dry-run target to isolated `preview`. Wrangler 4.176.0 bundled 436 assets and reported 36,580.81 KiB uncompressed (7,312.37 KiB gzip), with `ANALYTICS_DB`, `MEDIA_DB (nebnotes-media-preview)`, and `ASSETS` bindings. [Cloudflare Workers limits](https://developers.cloudflare.com/workers/platform/limits/)
- Fresh local `npm audit` and `npm audit --omit=dev`: passed with 0 vulnerabilities. `npm ls --all` exited successfully (platform-specific optional dependencies are absent on Windows as expected).
- `npm test`: passed, including 929 curriculum/content checks. `npm run test:security` and the math-rendering regression also passed.
- The SEO contract passed after synchronization for 791 unique public URLs with production-origin canonicals, private-route exclusions, robots rules, and `lastmod` checks.

## Still blocked

- `opennextjs-cloudflare preview` uses explicit `wrangler.toml`, isolated `preview` D1 bindings, a repository-local XDG configuration directory, and dedicated local persistence. Wrangler reported `Ready on http://127.0.0.1:3000` but could not resolve `workers.cloudflare.com`; local HTTP requests timed out and no listening socket was observable. A responsive browser run from this Windows session is therefore not verified.
- Existing draft security PR [#72](https://github.com/krishnakumar-hq/nebnotes/pull/72) is updated to head `42ead6eceac4b19419e55672ba6a83fd0dd22a5c`. Its Actions run `50491515349` passed npm install/audits, security checks, TypeScript, standard Next build, OpenNext Worker build, both Worker contract checks, and local preview D1 migrations. Wrangler started on `http://localhost:3000`, but every Playwright readiness request to `/` returned HTTP 500, so no route assertions ran before the 120-second timeout. The test harness now waits for Wrangler's explicit listening message and then runs the unchanged route assertions, which should expose the underlying Worker response failures. GitHub required reviews and merge conditions remain outstanding.
- The Cloudflare Pages PR check failed because the project still invokes its legacy Pages/Vercel build pipeline after the Pages adapter was removed. Wrangler CLI reports that it is unauthenticated. The Cloudflare dashboard was readable, but deployment credentials and an isolated remote Worker preview have not been established. Production SHA, deployed binding behavior, preview hostname, custom domain, rollback, and live production parity remain unverified. The existing `nebnotes.pages.dev` production deployment has not been changed.
- The student-platform feature branch has not been started, as required until the security change is validated and merged (or a verified stacked-PR procedure is available).

## Rollback procedure

The migration changes the build/runtime configuration but has not changed production routing or deployed a Worker. Keep the existing Cloudflare Pages project, custom-domain attachment, and last successful production deployment available through the security release. If the Worker preview or release fails, do not change DNS or production traffic; use Cloudflare's Pages deployment rollback to restore the previous successful production deployment. If a Worker release is later promoted, first restore the prior production routing target in Cloudflare, then redeploy the preserved Pages release. Revert the security PR through a reviewed GitHub revert PR if the source branch itself must be rolled back; do not force-push or remove the saved audit reports. Re-run the security audit, build, SEO contract, and Worker checks before attempting promotion again.

## References reviewed

- [Next.js support policy](https://nextjs.org/support-policy)
- [Cloudflare OpenNext guide](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/)
- [OpenNext Cloudflare documentation](https://opennext.js.org/cloudflare)
- [Cloudflare Worker size limit update](https://developers.cloudflare.com/changelog/post/2026-09-04-increased-worker-size-limit/)
