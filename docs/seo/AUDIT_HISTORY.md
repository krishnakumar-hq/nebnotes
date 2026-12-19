# SEO audit history

## 2026-12-19 — initial technical SEO maintenance pass

### Changed in this branch

- Shortened the homepage title and replaced the long homepage description with a concise summary of the real grade and CSIT resources.
- Added route-specific titles, descriptions, Open Graph data and production canonicals for grades, subjects, chapters, notices, results, study tools, model papers, assignments, contact, about and CSIT course pages.
- Added indexable metadata for public CSIT Unit 1 and `noindex` metadata for Unit 2 and later. Added public Unit 1 pages to the sitemap while keeping protected units out.
- Removed the shared December 16 timestamp from routes without actual content update dates. `lastmod` now appears only when a content record provides a meaningful timestamp.
- Excluded the student community route from the sitemap and set it to `noindex`, because its current page is a client-side discussion interface with sample posts rather than a stable, editorial public resource.
- Lazy-loaded the below-the-fold homepage announcement image and reserved its intrinsic square dimensions.
- Added `scripts/verify-seo-contract.ts`, CI coverage for sitemap, robots and metadata contracts, and real-browser route checks for Grade 12, representative subject/chapter pages and the protected CSIT Unit 2 gate.

### Verified live before changes

- Homepage, `/grades/12`, CSIT semester/course routes and Unit 1/Unit 2 route responses.
- Anonymous Unit 2 displays the sign-in gate; no protected note or question text appeared in the rendered DOM.
- Subject and chapter routes returned HTTP 500. The Cloudflare deployment check succeeded, but the cause was not present in the response and per-request Cloudflare logs were not available through GitHub CLI.
- PageSpeed Insights API was rate-limited (429); Search Console, Lighthouse and axe results were not available.

### Pending evidence

- Cloudflare request/error logs for the subject and chapter 500 responses.
- CI on this branch, followed by a Cloudflare preview smoke test.
- A PageSpeed Insights run repeated three times on mobile and desktop, or a local Lighthouse run with equivalent settings.
- Search Console coverage and CrUX field data from an authorized account.
- Automated WCAG 2.2 AA scan and a manual keyboard/screen-reader review.
- Production verification after review and deployment; no production changes are part of this branch.
