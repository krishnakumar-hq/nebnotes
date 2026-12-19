# NEB Notes Nepal SEO and performance baseline

**Production origin:** `https://nebnotes.pages.dev`
**Live snapshot:** 2026-12-19 UTC, observed over HTTPS
**Source snapshot:** WebKiln report supplied with the SEO maintenance request (report date 2026-12-19)

## Supplied report baseline

These are values from the supplied report. They have not been independently reproduced and must not be treated as current measurements.

| Measurement | Supplied result | Evidence type |
| --- | ---: | --- |
| On-page SEO | 91/100 | Third-party report |
| Lighthouse performance | 85/100 | Third-party report |
| Lighthouse SEO | 100/100 | Third-party report |
| Accessibility | 90/100 | Third-party report |
| Best practices | 92/100 | Third-party report |
| LCP / FCP | 2.0 s / 2.0 s | Single reported lab run |
| Total Blocking Time | 490 ms | Lab diagnostic, not a Core Web Vital |
| CLS | 0 | Single reported lab run |
| Unused JavaScript / CSS estimate | 261 KB / 150 ms | Third-party Lighthouse estimate |

The report also mentioned contrast, heading, link-name and form-label concerns. Those need a repeatable accessibility run and manual review; this snapshot does not by itself identify affected components.

## Production observations

| Page or signal | Observation | Method and limits |
| --- | --- | --- |
| Homepage | HTTP 200; title 65 characters; description 170 characters; canonical `https://nebnotes.pages.dev`; one visible H1 | Direct HTTPS GET on 2026-12-19 |
| Grades index | `/grades/12` returns 200 | Direct HTTPS GET |
| Curriculum pages | `/subjects/g12-sci-chem` and `/subjects/g11-sci-chem` returned 500; `/subjects/g12-sci-chem/chapters/g12-chem-c01` returned 500 | Direct HTTPS GET. This is a real production blocker requiring Cloudflare request logs to diagnose. |
| CSIT public Unit 1 | CSC114 Unit 1 returns 200 and renders its public outline | Anonymous browser inspection |
| CSIT protected Unit 2 | CSC114 Unit 2 returns 200 but renders only the verified-account sign-in gate; no notes, questions or protected resources were present in the anonymous DOM | Anonymous browser inspection. Initial response lacked a `noindex` directive; this maintenance change adds it. |
| Sitemap | 728 unique URLs, all using the configured production origin | Parsed live `/sitemap.xml`; route status validation is still required after the runtime issue is fixed |
| Sitemap dates | 725 entries used the same `2026-12-16T00:00:00.000Z` date | Parsed live sitemap. No page-specific evidence supports this blanket value. |
| Robots | HTTP 200; private route families are disallowed; sitemap location is the production sitemap | Direct HTTPS GET |
| Protected app routes | Dashboard, profile and login HTML carry `noindex`; anonymous `/admin` redirects to the owner login gate | Direct HTTPS GET |
| HTTPS | Valid certificate for `nebnotes.pages.dev`, issued by Let's Encrypt, expires 2027-01-22; TLS 1.3 negotiated | Direct TLS handshake. Online revocation was not checked. Renewal is controlled by the Cloudflare Pages hostname. |
| Compression | Homepage response serves Gzip when `Accept-Encoding` permits it | Direct HTTP headers |
| Security headers | HSTS, CSP, `X-Content-Type-Options` and `X-Frame-Options` present | Direct HTTPS response headers |

PageSpeed Insights returned HTTP 429 from its unauthenticated API during this audit. No Search Console or CrUX account data was available. Current Lighthouse scores, field Core Web Vitals, indexing status, rankings and traffic are therefore **not measured**. The supplied three-run Lighthouse request remains outstanding.

The live sitemap's full `HEAD` crawl returned 500 for 612 of 728 URLs; selected dynamic curriculum pages also returned 500 to normal `GET` requests. HEAD results alone are not considered proof of broken pages, but the GET failures establish a production routing/runtime problem. Do not claim all sitemap routes work until they have been checked with GET after the underlying runtime error is resolved.
