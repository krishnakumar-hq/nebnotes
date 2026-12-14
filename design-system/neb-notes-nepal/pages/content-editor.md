# School and CSIT content editors

- Keep School D1 content on migration 0005 and CSIT managed content on the separate migration 0006. Never cross-write stores or silently fall back to Firestore for new CSIT records.
- Show actual curriculum, course and unit destinations, source labels, publication status, version, actor and server-confirmed timestamps. Keep legacy Firestore and static CSIT rows read-only and clearly identified.
- Preserve real owner authorization and permission checks, input validation, safe attachment URLs, rate limits, history and audit logs. Use optimistic versions for edits and show conflicts clearly.
- Draft/review/verified/published/unpublished states must be visible in text. Drafts and review records stay hidden from students; unpublishing a matching D1 record suppresses the legacy copy.
- Keep the form readable on narrow screens, use labeled controls, preserve content on errors, show a real preview when available, and do not report a save until the server confirms D1 persistence.
