# Admin CMS Phase 1 verification

## Database scope

The Worker configuration binds `ANALYTICS_DB` to `nebnotes-analytics` in production and `nebnotes-analytics-preview` in preview. `MEDIA_DB` uses separate production and preview databases. These are configuration values, and the remote migration state was not queried.

Migration 0014 was applied only to an isolated local Wrangler D1 instance using the preview binding name and a new persistence directory under `node_modules/.cache/nebnotes-cms-d1-5ccc3c4cd81e46caaf4d50fc58a0b0ba`. Wrangler reported `Resource location: local`. No remote database was migrated. All migrations 0001 through 0014 succeeded locally.

Local D1 accepted a draft, visibility override, history entry and publication. It rejected restoring the source while the managed copy was published. After unpublishing, restore and its history entry succeeded. The in-memory SQLite verification also covers duplicate rejection, publication before hiding, invalid visibility values and preservation of the original body.

## Acceptance evidence

| Requirement | Evidence and status |
| --- | --- |
| Static and managed library records | Catalog and D1 query paths inspected. Authenticated combined library display remains unverified. |
| Grade 12 Physics title and source | Catalog verification checks a real Physics note and its presence in the chapter note registry. Authenticated search and editing remain unverified. |
| Source and academic filters, sorting, details, duplicate candidates | Server and UI paths reviewed. Interactive workflows remain unverified. |
| Note and question adoption | Source conversion checked using real records. Original JSON is unchanged. Authorized API adoption remains unverified. |
| Duplicate adoption and publication guard | Local SQL constraints exercised. API authorization and concurrency through the UI remain unverified. |
| Visibility and history | Local D1 hide and restore history exercised. Unauthorized hide and restore requests returned 401 in the Admin security check. Authorized owner and reauthentication flows remain unverified. |
| Public visibility | Chapter reader, subject lesson indicators, solutions, direct question details, study tools, math exercise lists, search API and school MCQ API now consult visibility overrides. Local integration checks executed the public visibility, chapter response and search hide and restore routes using SQLite. Browser rendering and restoration remain unverified. |
| CSIT and other content | CSIT and registry records do not have visibility or adoption controls. Existing custom subject hubs use independently authored content. No claim is made that their content is controlled by school overrides. |

## Limitations

School question JSON files are indexed for adoption but the existing generated question arrays are empty, so those files do not currently appear as standalone static questions in the student question registry. Adoption can create a managed draft for a registered chapter. The managed publication is displayed through the chapter feed.

The public search index and static application bundles can contain previously built content. Visibility controls govern the application views and APIs listed above. They do not remove deployed assets or provide access control for their contents. A deployment that requires removal of publicly retrievable source material needs a separate asset strategy.

The visibility endpoint treats a missing migration table as the original visible state. Other database failures return an unavailable response. Client views and search then withhold the indexed school sources whose visibility cannot be checked. Unrelated legacy records remain available.

The desktop browser inventory was unavailable and Playwright had no installed Chromium. No authenticated owner or student browser session was available for acceptance verification. A localhost Worker started, but HTTP requests from the sandbox timed out. No remote preview or production database was accessed.
