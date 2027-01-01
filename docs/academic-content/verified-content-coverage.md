# Verified Content Coverage — P3

## Purpose and scope

The Admin CMS coverage view is a read-only, status-aware inventory for school education (Grades 6–12) and TU B.Sc. CSIT (semesters 1–8). It supplements the existing curriculum managers, content editors, editorial review workflow and student APIs. It does not create another authoring or publishing workflow.

A subject, chapter, course or unit is a curriculum structure record. Its existence does not imply that study material exists. Curriculum coverage and resource availability are separate measures.

## Completeness rule

A chapter or CSIT unit is marked **content complete** only when its student-available resources contain all three:

1. At least one Notes resource.
2. At least one practice resource (short-answer, long-answer, MCQ, numerical, assignment, important question, model paper or practice material).
3. At least one solved resource with an explicitly recorded non-empty final answer or solution.

A curriculum-only node has no student-available learning resource. A node with some material but without all three requirements is limited. These are categorical states, not a weighted score or a claim of academic mastery.

Question records without a complete answer may count as practice, but they do not satisfy the solved-resource requirement. Supporting source documents and reference-only model papers do not satisfy learning-material completeness.

## Existing data sources and identity rules

| Track | Source | Role in coverage |
|---|---|---|
| School | SUBJECTS, CHAPTERS | Curriculum denominator only. |
| School | CHAPTER_NOTES, SOLVED_QUESTIONS, ASSIGNMENTS, IMPORTANT_QUESTIONS, MODEL_PAPERS, FLASHCARDS, published MCQ registry and static MCQ banks | Static learning-resource candidates with their own status, provenance and timestamps. |
| School | STATIC_EDITOR_CONTENT_RECORDS (note, question) | Python Studio/editor-generated JSON resources and drafts; their stored publication state and source identifiers are used. |\n| School | managed_site_content | Managed school resource records; only published rows are publicly available. Existing editorial state is read from review metadata. |
| School | managed_static_content_visibility | Suppresses an adopted static copy when the existing visibility workflow says it is hidden. |
| CSIT | ALL_BACHELOR_COURSES, BACHELOR_SEMESTERS, CURRICULUM_PROFILES | Semester/course/unit structure and source references only. |
| CSIT | STATIC_EDITOR_CONTENT_RECORDS (csit-resource) | Python Studio/editor-generated CSIT JSON resources and drafts; normalized by existing course/unit and source IDs. |\n| CSIT | BACHELOR_RESOURCES, SERVER_PROTECTED_BACHELOR_RESOURCES | Existing public and server-only static resource catalogues. Unit 2+ retains verified-student access. |
| CSIT | managed_bachelor_content and managed_bachelor_content_history | Existing managed resources, publication state and verification history. |
| CSIT | managed_csit_source_links | Connects managed copies to their static source IDs and carries static visibility state. |
| CSIT | Firestore bachelor_content | Legacy resource source already read by the existing Admin and student CSIT resource pipeline. |
| Both | managed_curriculum_registry | Published curriculum overrides; never counted as learning resources. |
| Both | academic_package_imports | Import audit metadata only; package/manifest record counts never become resource counts. |

The engine retains the generated editor catalogue's original sourceIdentifier on the resource row and uses a canonical source identity when existing adoption metadata or a CSIT source-link row provides one. It prefers managed D1 for the current administrative record, while retaining real source states and student availability so an existing static copy is not lost while a managed draft is edited. Unmatched source IDs remain separate rather than being guessed to be duplicates.

The API reports each source's read status. A missing optional table, unavailable Firestore query or safety-cap hit creates a warning and marks the snapshot **partial**; unavailable data is not silently represented as zero.

## Publication, review and verification semantics

- **Draft:** exists for editors; never contributes to student-available coverage.
- **Awaiting review:** submitted to the existing editorial queue; not student available.
- **Approved, not published:** approval is recorded in existing review metadata, but publication remains a separate action.
- **Published:** the existing public resource API can return it, subject to established school/CSIT access rules.
- **Verified:** retained as its own state. For CSIT, the current student API also exposes verified resources, with protected-unit access only to verified students.
- **Needs correction / rejected / archived / unpublished:** tracked as editorial or lifecycle states and not treated as available content.

The engine does not create new status fields. It reads school editorial markers, CSIT publication/verification status, history, version and existing visibility rows. In the current school D1 schema, approval and a review timestamp are recorded, but there is no separate server-controlled verified-answer transition; therefore a reviewed/published school D1 record is not counted as verified. CSIT verification is counted only from the existing server-controlled `verified` state or its corresponding history event. A later CSIT save/restore invalidates an older verification event for the current revision.

## Dates and provenance

- Updated time comes from each resource's own lastUpdated, updatedAt or D1 updated_at value.
- Publication time comes from publishedAt / published_at.
- Editorial review and verification dates come only from recorded review/verification metadata or the CSIT history action.
- A source retrieval date is shown as a retrieval date, never repurposed as a verification date.
- Missing or invalid timestamps remain missing. The dashboard snapshot generatedAt value is not presented as a resource update date.
- Verification older than 365 days is flagged as stale. A verified record without a verification/review date is flagged separately.
- Source document, edition/version, URL and retrieval date are shown only when those fields exist in source metadata or the existing curriculum profile.

## School and CSIT boundaries

School resources and CSIT resources are summarized separately. The server-only CSIT static catalogue is imported only by the server API. The API itself requires the existing primary-owner content.read permission and returns no resource body or private review note.

No public student API was added. Existing school chapter empty states distinguish notes, numericals, practice questions and solutions not yet available. The CSIT course page already distinguishes a mapped syllabus from published resources and shows an explicit no-published-material state. Existing student APIs continue to decide access: school managed content remains published-only; CSIT remains published/verified with Unit 2+ verified-student enforcement.

## Admin use

Open Admin → Coverage & Completeness. Use the School / CSIT selector, Grade and Stream filters or Semester selector, then drill into a subject/chapter or course/unit. The resource inventory shows its real source, state, availability, update/review/verification dates, version, solution signal, media count and available source citation. Managed school and CSIT D1 records link to the existing corresponding editor; no new editor or publish action is created.

## Storage and deployment boundary

P3 adds no database migration, production D1 mutation, production binding change, DNS/hostname update or hosting deployment. The endpoint performs read-only D1 queries. Worker compilation and disposable preview tests are performed by the existing CI workflow. The Cloudflare production Worker problem remains a separate release item; a preview build is not a production deployment.

## Verification

Run:

- npm run test:p3-content-coverage
- npx tsc -p web/tsconfig.json --noEmit
- npm run lint
- npm run cloudflare:build
- Existing P0, P1, P2, CSIT access, browser and Worker contract checks in CI.

Focused P3 tests cover curriculum-only and draft exclusion, review/approval/publication/verification distinction, deduplication, programme separation, missing timestamps, stale verification, solution completeness and publication transitions. The unauthenticated browser check verifies that the coverage API remains owner-only.
