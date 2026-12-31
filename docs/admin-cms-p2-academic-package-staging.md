# P2 milestone: atomic academic package staging

## Scope

This milestone improves the existing Admin Portal's **Content Imports & MCQs** workflow. It does not replace Python Studio, the school content editor, the CSIT authoring workflow, or the established publishing/review screens.

The web importer accepts:
- A single managed-content JSON record.
- An array of managed-content records.
- A Python Studio `admin-panel-import.json` schema-v2 wrapper whose `payload` is one managed-content record.

It does not accept ZIP files or the `nebnotes-academic-package` manifest. Those formats are not silently interpreted as records.

## User journey

1. The primary owner, whose server-side role includes `content.create`, opens Admin → Content Imports & MCQs.
2. They paste an eligible JSON package.
3. The client requests a fresh, one-time password reauthentication proof bound to the exact submitted package string.
4. The server validates the complete package before any write.
5. The server verifies managed-media ownership and existence, checks MCQ/static-source duplicates, and rejects unsupported destinations.
6. A single D1 `batch()` writes the package audit manifest, each content record as `draft`, and each version-1 history snapshot.
7. The UI displays the import ID and staged record count. Publishing remains a separate editorial action.

## Data and safety boundaries

- Reuses migration `0019_p2_academic_workflows.sql` and its existing `academic_package_imports` table. No new migration or production schema change is introduced.
- Reuses `managed_site_content`, `managed_site_content_history`, `MEDIA_DB`, Firebase ID-token verification, server-side RBAC, the existing reauthentication challenge/proof flow, security audit logging, and admin activity history. The endpoint follows the current Admin API boundary: `content.create` plus `primaryOwnerOnly: true` and fresh, single-use password proof.
- Every imported record is created with status `draft`, even when the input contains another status. Existing IDs, versions, `makePrimary`, or attempts to edit/publish an existing record are rejected.
- Package hashes prevent duplicate re-import. The D1 batch is transactional; any failed insert/history statement aborts the entire package rather than leaving a partial set.
- The one-time proof binds to the exact JSON text submitted in the request. A modified payload cannot reuse the proof.
- Managed media must belong to the authenticated administrator and already exist in `MEDIA_DB`; this flow does not upload or copy binary objects.
- The current managed school-content schema only maps NEB school destinations. TU B.Sc. CSIT exports are explicitly rejected with instructions to use the existing CSIT authoring store. CSIT data is not migrated or rewritten by this slice.
- ZIP extraction, large package restores, new curriculum hierarchy nodes, and cross-store CSIT import are outside this milestone.

## Limits

- 16 MiB maximum decoded package JSON.
- 200 records per package.
- 20 attachments per record and 1,000 attachments total.
- 80 ordered content blocks per record.
- Existing managed-content title, summary, body and media validation limits apply.

## Verification

The managed-content integration test now covers:
- Unauthenticated and non-reauthenticated rejection.
- Python Studio schema-v2 parsing.
- Invalid destination rejection before writes.
- Imported content is draft-only and absent from public student reads.
- Package audit and revision-history rows are recorded.
- Duplicate package hash rejection without duplicate content.
- A simulated D1 batch failure leaves no package audit row or partial content.
- Unsafe object-key rejection.

The focused integration test is run in Security & Cloudflare Workers CI with `npm run test:site-content`. A green source-level test is not a substitute for checking the preview deployment with a real administrator test account and isolated preview D1 bindings.
