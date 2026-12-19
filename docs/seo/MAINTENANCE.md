# SEO maintenance procedure

Use this checklist for future Search Console, PageSpeed, Lighthouse, accessibility and crawler reports. Preserve the production origin and access policy.

## Before changing code

1. Start from the latest `origin/master` in an isolated feature branch. Inspect status first and leave unrelated user work untouched.
2. Read `BASELINE.md` and `AUDIT_HISTORY.md`. Recheck reported findings against production; do not treat third-party scores as proof.
3. Inventory the affected route and its data source. Confirm whether it is public, user-generated, authenticated or protected.
4. Check Google Search Central and the relevant Next.js, Cloudflare or W3C primary documentation when a recommendation depends on current platform behavior.
5. Record current status, title, description, canonical, robots, sitemap membership, response headers and representative browser behavior.

## Implementation checks

- Titles and descriptions must describe visible, real page content. Avoid keyword repetition and unsupported claims.
- Canonicals, sitemap entries, Open Graph URLs and robots sitemap pointers must use `https://nebnotes.pages.dev`, never a preview hostname.
- Include only routes that exist and are intentionally indexable. Keep authentication, admin, student-specific and CSIT Unit 2+ routes out of the public sitemap. Keep the Unit 2+ `noindex` gate.
- Emit sitemap `lastmod` only from a real per-record content update timestamp. Do not use build time, deployment time or one shared timestamp.
- Preserve Firebase authentication, email verification, Turnstile, admin authorization and protected resource APIs.
- Keep below-the-fold images lazy-loaded with reserved dimensions. Do not lazy-load a genuine LCP image.
- Preserve existing Cloudflare compression and security headers unless a measured problem demonstrates the need for a change.
- Do not publish source maps or sensitive operational data to improve a checker score.

## Verification

1. Run `npm run test:seo`, TypeScript, lint, security tests and the standard build when the changed surface warrants them.
2. Run `npm run test:e2e` against the Cloudflare Pages runtime. Check desktop and mobile layouts, actual response status, page metadata, protected-route behavior, browser errors and screenshots.
3. Validate the generated sitemap against the current curriculum and notice/guide registries. Confirm canonical origin, uniqueness, HTTP success, and protected-route exclusion.
4. Run Lighthouse/PageSpeed under comparable settings. Use three runs per mobile/desktop configuration and report medians. Do not compare one lab run to field CrUX data as if they were equivalent.
5. Run an accessibility scanner and keyboard/manual checks for heading order, link names, contrast, form labels, focus, dialogs and touch targets.
6. Review the complete diff and CI results. Keep changes in a pull request; do not push directly to `master` or deploy unreviewed changes.
7. After an approved deployment, verify the deployed commit, live public pages, robots, sitemap, canonical metadata, browser errors and authentication gates. Update `AUDIT_HISTORY.md` and measured values in `BASELINE.md`.

## Automated CI guard

`npm run test:seo` verifies production-origin URLs, sitemap route membership, duplicate URLs, private route exclusion, CSIT Unit 1-only sitemap entries, robots rules, timestamp validity and representative route metadata. Browser CI adds checks for rendered public curriculum pages and the anonymous protected Unit 2 gate. These checks do not replace Search Console, CrUX, Lighthouse or a human accessibility review.
