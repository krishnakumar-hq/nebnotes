# P2 milestone: academic package editorial integration

## Scope

This milestone connects the existing atomic package importer to the established managed school-content workflow. It does not introduce another importer, editor, review state machine, content store, or publishing mechanism.

The implementation adds a read-only package list/detail API to the existing `/api/admin/academic-packages` route and a **Package Imports** view inside the existing Unified Academic Content Library. Package metadata comes from `academic_package_imports.manifest_json`; individual record state comes from the already-existing `managed_site_content` rows referenced by the manifest's `recordIds`.

## Existing workflow reused

| Capability | Existing implementation | Milestone 2 integration |
| --- | --- | --- |
| Imported package listing | `academic_package_imports` stores the import ID, digest, schema version, counts, actor, timestamp and manifest. No read UI consumed it. | Owner-only read endpoint and Package Imports tab; shows the most recent 25 packages. |
| Package detail | Manifest stores record IDs and destination descriptors, but there was no detail endpoint. | Read endpoint resolves each manifest record ID against managed school content and shows its current state and destination. |
| Individual record review | `StitchEditorialWorkspace` and `/api/admin/content-reviews` already review managed school records. | Package view links each record to the existing School Content editor; no new review action or state is added. |
| Content editing | `SchoolContentManager` uses `/api/admin/site-content`. | Imported record opens by ID in the existing editor. |
| Preview | Existing editor renders student preview through `StudentPreviewFrame`. | Unchanged; the imported record uses that preview after it is opened in the editor. |
| Revision history | `managed_site_content_history`, `site-content?historyFor=...`, and editor history UI. | Unchanged; revisions remain attached to the individual managed content ID. |
| Editorial decision | Existing review API records approve, changes requested and reject decisions using the existing schema and server-owned metadata. | Unchanged; a package record must be individually submitted for review and then handled in the established queue. |
| Controlled publishing | Existing review API requires approval before Publish; the selected record is version-checked and published individually with reauthentication. | Unchanged; the package view has no publish or bulk-publish action. |
| Audit history | Package manifest/audit row plus existing security audit and admin activity records; content revisions use the existing history table. | Package read response surfaces the staging actor UID/time and each record's last editor/time where available. No new audit table is created. |
| Public visibility | Public managed-content reads select published records. Draft/review states remain private. | Unchanged. Package staging and approval remain private; only explicit publication changes public visibility. |

## Status interpretation

The API reports a derived package progress summary. It does not update the package's persisted import status or alter an individual record.

- **Private drafts**: record status `draft` without a recorded revision-request marker.
- **Awaiting review**: record status `needs_review` without an approval marker.
- **Approved · awaiting publication**: record remains `needs_review` and has the server-owned `_editorialReviewStatus: approved` marker.
- **Changes requested**: record returns to `draft` with the server-owned `revision_requested` marker.
- **Published**: record status is `published`.
- **Rejected**: record status is `archived` with the server-owned `rejected` marker.
- **Missing records**: a manifest record ID no longer resolves to a managed content row; the package is surfaced as an integrity warning rather than silently omitted.

The import row itself remains in its original `staged` state. A package may therefore be partially reviewed or partially published while its original import audit state remains unchanged.

## Authorization and data safety

- Package list/detail reads use Firebase identity verification through the existing `requirePermission` helper, require `content.read`, and retain `primaryOwnerOnly: true`.
- The UI only shows the Package Imports tab to the primary super admin. Server-side authorization remains authoritative.
- Package reads are rate-limited, use no-store response headers, validate package IDs and manifest record IDs, and fail closed for malformed manifests.
- The read endpoint contains no writes. It does not edit package manifests, update content status, publish content, or modify media.
- The School Content editor continues to require its existing `content.create`/`content.edit` permissions and checks managed-media ownership.
- Editorial decisions continue to use the existing `content.review`/`content.publish` authorization, fresh reauthentication, server-owned approval markers, and optimistic version checks.
- The package view never trusts imported JSON to provide editorial approval or a published status.
- TU B.Sc. CSIT remains in its separate authoring/storage workflow and is not exposed through this school-content package bridge.

## Database and deployment

No migration is added. The implementation reuses `academic_package_imports`, `managed_site_content`, and `managed_site_content_history` as they exist after migration 0019 and the earlier managed-content migrations.

No production D1 operation, Cloudflare deployment, Pages/Worker routing change, Firebase configuration change, or media mutation is part of this milestone. CI and local/preview tests are the validation boundary for the pull request.

## Verification

The focused managed-content integration test covers authenticated package listing/detail, manifest-to-record association, draft-only staging, draft privacy, submission through the established editor API, rejection of publication before approval, individual approval, continued privacy after approval, explicit publication, package progress refresh, and public visibility of only the explicitly published record. The pre-existing package duplicate and atomic-batch-failure assertions remain in place.

The standard Security & Cloudflare Workers CI continues to run the P2 contract test, site-content integration test, TypeScript, lint, Worker build/contract checks, isolated local D1 migrations, and existing browser regressions. A green CI run and a Worker preview do not by themselves prove production hostname routing or production database migration state.
