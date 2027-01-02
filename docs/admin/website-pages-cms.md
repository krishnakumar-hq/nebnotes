# Website Pages CMS

## Scope

The Website Pages CMS adds a versioned editor for informational and future public pages. It is an extension of the existing Admin Portal and does not replace the school-content or CSIT content workflows.

The records are stored in the existing `ANALYTICS_DB` binding in two new tables:

- `managed_website_pages`: current page content, status and optimistic version.
- `managed_website_page_history`: immutable page snapshots for each saved or workflow version.

Migration: `migrations/0021_managed_website_pages.sql`.

Do not apply this migration to `MEDIA_DB`. It has not been applied to production by this change. Production migration and deployment remain subject to the normal protected release process.

## Where to find it

- Admin section: **Website Pages**.
- Canonical Admin URL: `/admin?tab=pages`.
- Stable navigation path: `/admin/website-pages`.
- New generic public pages: `/pages/<slug>`.

Published content for these existing informational routes uses its normal URL:

- `/about` — slug `about`.
- `/contact` — slug `contact`; the pre-existing feedback form remains below the managed information.
- `/privacy` — slug `privacy`.
- `/terms` — slug `terms`.
- `/cookies` — slug `cookies`.
- `/contribute-notes` — slug `contribute-notes`.
- `/faq` — slug `faq`.
- `/help` — slug `help`.

For the first six routes, the original implementation is retained as a fallback component. If the CMS table is missing, the D1 read fails or no published page exists, the static page remains available. FAQ and Help are intentionally unavailable until a page is published; no placeholder educational or policy text is invented.

## Editorial workflow and permissions

The workflow separates authoring, review and publication:

1. A user with `content.create` creates a private draft.
2. A user with `content.edit` may save an existing draft or revise an item in review/unpublished state. A content edit resets it to Draft and increments the version.
3. A user with `content.create` submits a Draft for review.
4. A user with `content.review` approves a Needs review item.
5. A user with `content.publish` publishes an Approved item.
6. A user with `content.publish` may unpublish, archive or restore an archived item.

A reviewer cannot publish without `content.publish`. A content editor cannot approve their own submission unless their assigned role also includes `content.review`. Each mutation independently verifies Firebase identity, server-side permissions, same-origin requirements and a fresh single-use request-bound reauthentication proof. Hiding a button in the UI is not the security boundary.

The save API also uses optimistic version checks. A stale editor receives a conflict response rather than overwriting a newer change. Page slugs are unique.

## Supported structured blocks

The renderer treats supplied text as text; it does not run administrator JavaScript or arbitrary HTML.

Supported block types:

- Heading (levels 2–4), paragraph, rich text (plain text), announcement, notice, quote and divider.
- Image and image gallery (each image needs descriptive alternative text).
- Button, call-to-action, resource and video link.
- Information card, FAQ, table, two-column and three-column layout.
- Statistics.

Links permit same-site absolute paths and HTTPS, `mailto:` or `tel:` URLs. Video links are restricted to approved YouTube and Vimeo hosts. Raw HTML, script blocks, JavaScript URLs, data URLs, HTTP URLs and credential-bearing URLs are rejected.

Each page is limited to 60 blocks and 60,000 serialized characters. Tables, galleries, FAQs, IDs and individual text fields have additional limits. The API validates every block again; client-side validation is only for the editor experience.

## Operating procedure

1. Open **Website Pages** in the Admin Portal.
2. Select **New page**, enter a title, a lowercase hyphenated slug and a description.
3. Add blocks and edit the structured JSON. The block list supports reordering and removal.
4. Use **Preview** to render the exact same `WebsitePageRenderer` used by public pages.
5. Save the page as a draft.
6. Submit it for review. A reviewer checks the content and marks it approved.
7. A separately authorised publisher publishes the approved version.
8. Verify the public route and page metadata.
9. To correct published content, unpublish it first, save the correction as a new Draft, and repeat review and publication.
10. Archive pages that should no longer be edited. Restore an archived page to Draft; it must be reviewed and published again.

**Revision history** lists the saved snapshots and the actor/time metadata. Loading an old revision places its fields into the editor; saving creates a new version. It does not rewrite or delete the historical snapshot.

## Operational boundaries

- This change adds no R2 bucket, backup destination, email provider, external API credential or new Cloudflare binding.
- The page CMS uses `ANALYTICS_DB`; it does not write page content to `MEDIA_DB`.
- The editor currently accepts image URLs; it does not implement file upload or automatic media-library reference management.
- The homepage builder, navigation/footer editor, theme/branding editor and full SEO management are not part of this CMS slice.
- The public generic page renderer is dynamic and only reads rows with status `published`.
- Missing migration or D1 connectivity returns an explicit private admin error; public informational routes retain their static fallback.
- No production migration, DNS change, Worker secret change or deployment is performed by this implementation.

## Verification

Focused integration test:

```bash
npm run test:website-pages
```

Full repository test entry point (includes the page CMS integration test):

```bash
npm test
```

The integration test uses a mock D1 store and a signed test Firebase token. It covers unauthenticated access, reauthentication, slug uniqueness, optimistic concurrency, draft privacy, editorial approval, publication filtering, unpublishing, archiving, restoration, history and proof replay. CI results—not the existence of these test files—determine whether this change is accepted.
