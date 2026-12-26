# NEB Notes Nepal — Python Studio Web Edition

**Web edition:** `2.4.0-web.1`  
**Desktop compatibility target:** `tools/python-studio/VERSION` = `2.3.0`  
**Route:** `/admin/python-studio`

This is an additional browser edition. It does not replace, downgrade, modify, or remove the Windows desktop application.

## Access boundary

The route first requires the existing primary-owner Admin Portal session. It then requires a separate current-password reauthentication challenge. The challenge is bound to the Python Studio unlock action, is single-use, and is exchanged server-side for a short-lived host-only HttpOnly, Secure, SameSite=Strict cookie. The cookie is path-scoped to `/admin/python-studio` and is sent only to the Studio page and its nested `/admin/python-studio/api/session` endpoint; the Studio page and session endpoint validate it as a Studio unlock. The additional session is limited to 15 minutes and is checked again by the server on page requests. The Firebase ID token and password are not written to browser storage by the Web Studio.

## Browser modules reused

The Web Edition composes existing website modules instead of maintaining duplicate implementations of the same storage:
- School Markdown/LaTeX content authoring and the website-renderer preview.
- Curriculum-backed Grade, stream, subject and chapter selection.
- Existing CSIT eight-semester manager.
- Source-aware Website Library and version-aware managed records.
- School MCQ authoring, a two-source question/answer-key matcher with NEEDS REVIEW validation, and JSON academic-package ingestion already exposed by Admin.
- Managed media upload, media library, attachment browsing and quota reporting.
- Notices/results through managed School content and the academic calendar manager.
- Admin diagnostics and activity reporting.

## Draft and publication model

Browser-created academic content is saved as protected Cloudflare D1 drafts through the existing Admin APIs. The Web Edition does not store unpublished material in a public GitHub branch. It does not push to `master`, bypass checks, or deploy production.

The repository-backed GitHub branch/PR publisher in the Windows Studio depends on a local Git worktree and GitHub CLI or a local token. A Cloudflare Worker cannot access the administrator's local Git checkout or `gh` session. That workflow therefore remains in the desktop app; the browser edition links to the repository workflow rather than exposing a GitHub PAT in browser JavaScript.

## Deliberate browser/desktop differences

Some desktop operations rely on local operating-system capabilities and are not identical in a browser: local draft-folder selection and ZIP backup, local Next.js preview server management, native Python dependency/Git diagnostics and safe local auto-repair, full PDF/PPTX/DOCX extraction, and local Git worktree publishing. The browser edition uses server-side D1 drafts, the production website renderer, existing media/document attachment endpoints, and server diagnostics instead. These differences are documented rather than simulated as completed features.

Live D1/media and production publication continue to require end-to-end verification; a control existing in the UI is not proof of production readiness.
