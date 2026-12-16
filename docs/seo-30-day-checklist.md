# NEB Notes Nepal — 30-Day Technical SEO & AEO Monitoring Checklist

> **Target Origin:** `https://nebnotes.pages.dev`

## Week 1 — Verification, Sitemaps & Baseline Crawl
- [ ] **Sitemap submission:** Confirm `https://nebnotes.pages.dev/sitemap.xml` is submitted in Google Search Console and Bing Webmaster Tools without XML parsing errors.
- [ ] **robots.txt & llms.txt check:** Verify `https://nebnotes.pages.dev/robots.txt` allows public routes and disallows `/admin`, `/developer`, `/api/`, `/auth/`, `/profile`, `/dashboard`, and confirm `https://nebnotes.pages.dev/llms.txt` returns `200 OK`.
- [ ] **IndexNow key check:** Verify `https://nebnotes.pages.dev/ab4cd55849586c84f4d828730ffc2fb2.txt` returns `200 OK` and run `node scripts/submit-indexnow.mjs --dry-run https://nebnotes.pages.dev/guides` before live submission.
- [ ] **Canonical errors:** Spot-check raw HTML `<link rel="canonical">` on `/`, `/grades/12`, `/bachelors/csit`, and `/guides/*` to ensure `https://nebnotes.pages.dev` (never `*.pages.dev` preview URLs).

## Week 2 — Index Coverage & Structured Data
- [ ] **Index coverage:** Review Google Search Console *Pages* report for unexpected `Excluded` or `Crawled - currently not indexed` URLs.
- [ ] **Page indexing:** Confirm `/guides` and all 6 `/guides/*` pages are indexed, and confirm `/admin`, `/developer`, `/auth/*`, and `/dashboard` remain excluded.
- [ ] **Structured data errors:** Validate `Organization`, `WebSite`, `BreadcrumbList`, `Article`, and `FAQPage` JSON-LD using `https://search.google.com/test/rich-results` and `https://validator.schema.org/`.
- [ ] **Broken links:** Crawl internal links across `/`, `/grades`, `/subjects`, `/notices`, `/bachelors/csit`, and `/guides` for any `404` or `5xx` responses.

## Week 3 — Search Performance & Mobile Usability
- [ ] **Search impressions & clicks:** Record baseline impressions and clicks in Google Search Console for NEB Grade 10–12, Exam Preparation, and TU B.Sc. CSIT queries.
- [ ] **CTR & Search queries:** Identify top queries with high impressions and low CTR (< 2%) and refine page titles/descriptions where appropriate.
- [ ] **Mobile usability:** Check Search Console mobile usability and test key templates at 375px and 768px for horizontal overflow or tap-target issues.
- [ ] **Page speed:** Run PageSpeed Insights / Core Web Vitals checks on `/`, `/grades/12`, and a lesson reader page (LCP, INP, CLS).

## Week 4 — Bing Indexing & Ongoing Governance
- [ ] **Bing indexing:** Review Bing Webmaster Tools index count, crawl errors, and IndexNow submission history.
- [ ] **Crawl errors:** Resolve any 4xx/5xx or redirect-chain issues reported in Google Search Console or Bing Webmaster Tools.
- [ ] **Content freshness:** Update `lastmod` dates in `web/app/sitemap.ts` only when underlying guide or curriculum content genuinely changes.
