# Python Studio Website Publishing Contract

**Status:** Website-side contract ready (Python Studio client implementation deferred).  
**Authentication:** Firebase ID Token (`Authorization: Bearer <token>`) validated server-side via `requirePermission(...)` + `primaryOwnerOnly` / RBAC role checks (`web/lib/rbacServer.ts`).

---

## 1. Canonical Lesson Identity

Every school or CSIT lesson resolves to **one canonical lesson** so multiple file uploads or revisions never create duplicate course cards or duplicate lesson routes:

- **School (Grades 6–12):** `destinationType = "chapter"`, `destinationId = <canonical Chapter.id>` (from `shared/data/curriculum.ts`, e.g., `g11-mat-text-c10` or `g11-sci-math-c09`).
- **B.Sc. CSIT (Semesters 1–8):** `programme = "csit"`, `courseId = <course.id>`, `unitId = <unit.id>`.
- **MCQs (Separate Category):** Stored independently in `shared/data/publishedMcqs.json` + `shared/data/mcqAnswerKeyMap.ts` and served via `/api/published-mcqs` (answer keys never sent to client before submission).

---

## 2. Website-Side Endpoints

### A. Managed School Content & Versions
- **Endpoint:** `POST /api/admin/site-content` (`web/app/api/admin/site-content/route.ts`)
- **Fields:**
  - `contentType`: `'note' | 'question' | 'important_question' | 'assignment' | 'resource' | 'notice' | 'result'`
  - `destinationType`: `'chapter' | 'subject' | 'notices' | 'results'`
  - `destinationId`: Canonical chapter/subject ID
  - `title`, `summary`, `body`, `subtype`, `metadata`, `attachments`, `blocks`
  - `status`: `'draft' | 'needs_review' | 'published' | 'unpublished' | 'archived'`
  - `version`: Optimistic concurrency integer
- **Visibility Control:** Admins select which version is student-visible via `status = 'published'` vs `'unpublished'` / `'archived'` in `SchoolContentManager`. Only `status = 'published'` records are returned by `GET /api/public-content`.

### B. Media & Inline PDF Attachments
- **Endpoint:** `POST /api/admin/media` (`web/app/api/admin/media/route.ts`)
- **Storage:** Cloudflare D1 BLOB adapter (`MEDIA_DB`, `nebnotes-media-prod` / `nebnotes-media-preview`).
- **Delivery:** Inline-only via `/api/media/[...key]` (school) and `/api/bachelors/media/[...key]` (CSIT Unit 1 public, Unit 2+ verified student gated). Never exposes raw public bucket URLs or `attachment` download headers to learners.

### C. B.Sc. CSIT Resources
- **Endpoint:** `POST /api/admin/bachelor-resources` (`web/app/api/admin/bachelor-resources/route.ts`)
- **Unit Access Boundary:** Unit 1 is public; Unit 2+ requires verified Firebase student authentication.

### D. Mapping Examples
- **Grade 11 Mathematics (`Pair of Straight Lines`):** `destinationType: "chapter"`, `destinationId: "g11-mat-text-c10"` (or `g11-sci-math-c09`). Notes, worked examples, derivations, short/long Q&A, PDFs, and Past Questions attach to this single canonical lesson.
- **B.Sc. CSIT (`CSC114` Unit 1):** `courseId: "csc114-introduction-to-information-technology"`, `unitId: "csc114-u1"`.

---

## 3. Deferred Python Studio Tasks
- Update `tools/python-studio/` to target `POST /api/admin/site-content` with canonical `destinationId` and `idempotencyKey` metadata.
- Route MCQ payloads strictly to the separate MCQ publisher (`/api/published-mcqs` / `publishedMcqs.json`) rather than lesson Q&A sections.
