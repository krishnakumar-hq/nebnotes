# NEB Notes Nepal — Unified Content Editor

Open one application for both school and Bachelor's content:

`scripts\Launch_NEbNotes_Content_Editor.bat`

The programme selector switches between:

- **School — Grades 6–12:** Grade → Subject → Chapter.
- **Bachelor's — TU B.Sc. CSIT:** Semester → Course → Unit.

Both programmes use the same Notes & Content box. Write or paste one complete Markdown document. Use the toolbar for headings, bold text, equations, tables, code/truth tables, images and safe YouTube/Vimeo video links. Video links open externally; raw HTML and arbitrary embeds are not accepted. The editor does not call an AI service.

## Save and publish

- **Save Draft — local only** saves privately on this computer. It does not change GitHub or the website.
- **Publish Directly to Website** creates the correct content record and generated registry, commits only that content and its referenced images, then pushes directly to the latest GitHub `master`. It uses a clean temporary Git worktree so unrelated local file changes do not need to be merged or staged.
- The editor loads the current curriculum from GitHub before opening. Publishing preserves content already in the repository and updates an existing note when it is loaded first.

## Production deployment

A successful Git push does not itself prove that the live website changed. The Cloudflare Pages project must have `master` selected as its **Production branch**. In Cloudflare, open Workers & Pages → `nebnotes` → Settings → Build → Branch control → Production branch, select `master`, enable automatic production deployments, and save. Cloudflare then deploys future commits to the production URL rather than only to a preview URL.

The existing CSIT and school data structures remain in use; this editor does not require manual registry merging or separate content entry screens.
