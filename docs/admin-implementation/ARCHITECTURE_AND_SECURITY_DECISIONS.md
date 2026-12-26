# Architecture & Security Decisions Record (ADR)

## ADR-001: Operation-Bound, Single-Use Current-Password Reauthentication
- **Context:** Previously, `requirePermission(..., { requireReauth: true })` checked only `now - auth_time <= 900` (15 minutes) and `ReauthModal` allowed Google popup reauthentication.
- **Decision:** Introduce a server-issued challenge & proof flow backed by D1 (`admin_reauth_challenges` in migration `0017_admin_reauth_and_governance.sql`):
  1. Client requests a challenge (`POST /api/admin/reauth/challenge`) bound to `(uid, action, resourceType, resourceId, payloadHash)`.
  2. Client verifies the account has a `password` provider (`EmailAuthProvider`). Google-only accounts are blocked from mutations and directed to password provisioning (`linkWithCredential` in `/admin/profile#password-security`).
  3. Client runs `reauthenticateWithCredential(user, EmailAuthProvider.credential(user.email, password))` and `user.getIdToken(true)`.
  4. Client exchanges the fresh ID token + challengeId (`POST /api/admin/reauth/verify`). Server verifies RS256 token, `emailVerified`, fresh `auth_time` (`<= 60s` and `>= challengeIssuedAt - 5s`), and presence of email/password identity on the Firebase token, marks the challenge used, and returns a single-use `proofToken` (TTL 120s).
  5. Protected mutation endpoints validate `X-Admin-Reauth-Proof` against `(uid, action, resourceType, resourceId, payloadHash)` and atomically mark `consumed_at` (`WHERE consumed_at IS NULL`) so concurrent or sequential replay attempts fail closed.
- **Security Property:** Raw passwords never leave the browser to custom API endpoints; stale sessions and Google-only popups cannot satisfy password-required mutations.

## ADR-002: D1-Backed Governance Extensions (Migration 0017)
- **Tables & columns added:**
  - `admin_reauth_challenges`: Short-lived challenge & single-use proof store.
  - `student_support_tickets` & `student_support_messages`: Student Support Centre workflow.
  - `admin_notifications`: Persistent admin notifications with read/unread state.
  - `platform_settings`: Non-secret platform configuration key-value store.
  - `managed_site_content.display_order` & `managed_bachelor_content.display_order`: Additive `INTEGER NOT NULL DEFAULT 0` columns with safe query fallback when migration `0017` is not yet applied.

## ADR-003: Content Visibility vs. Display Ordering
- **Decision:** Keep student visibility (`managed_site_content.status` for managed records and `managed_static_content_visibility.is_visible` for static records) independent from `display_order`. Public endpoints (`/api/public-content`) return only `status = 'published'` records ordered by `display_order ASC, COALESCE(published_at, updated_at) DESC`, ensuring newest-first default ordering without exposing drafts, disabled records, or internal version labels.
