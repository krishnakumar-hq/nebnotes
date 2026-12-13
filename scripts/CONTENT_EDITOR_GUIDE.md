# NEB Notes Nepal — Unified Content Editor

Use the **same application** for school Grades 6–12 and TU B.Sc. CSIT.

## Start the editor

Double-click:

`scripts\Launch_NEbNotes_Content_Editor.bat`

Or run:

`py -3 scripts\nebnotes_unified_content_editor.py`

The app has one programme selector:
- **School — Grades 6–12:** Grade → Subject → Chapter.
- **Bachelor's — TU B.Sc. CSIT:** Semester → Course → Unit.

Both use one complete **Notes & Content** box. There are no separate school and CSIT editor applications in the main workflow, no question-bank merging, and no AI service call.

## Write content

Enter a title and paste/write one complete Markdown document. Put theory, definitions, formulas, worked examples, solved numericals, textbook explanations, important points and any other material in the same document in the order students should read it.

The toolbar inserts headings, bold text, equations, tables, code/truth tables and images. Images are copied to the correct school or CSIT folder, and YouTube/Vimeo links become safe video links in the lesson. Use meaningful image descriptions and only publish media you are allowed to use.

## Save or publish

- **Save Draft — local only:** saves to your Windows user profile. It does not push to GitHub or make the material visible to students.
- **Load latest draft:** reopens the saved local draft for the selected chapter/unit.
- **Load selected:** loads an existing published note or local draft.
- **PUBLISH DIRECTLY TO WEBSITE:** builds the correct school or CSIT JSON record and generated registry, commits only the selected content plus referenced images, and pushes directly to the latest GitHub `master`.

The publisher uses a temporary clean Git worktree based on the latest remote `master`. You do not need to pull/merge the repository's other updates or manually merge content categories to publish. It does not reset, clean or overwrite your working project.

## Production deployment

A successful push/build is not enough by itself. The Cloudflare Pages project must use `master` as its **Production branch**. Open Cloudflare → Workers & Pages → `nebnotes` → Settings → Build → Branch control. Set Production branch to `master`, enable automatic production branch deployments, then save.

Cloudflare must report a **Production deployment**, not only a Preview URL, before the live website at https://nebnotes.pages.dev is updated. See the [Cloudflare branch deployment documentation](https://developers.cloudflare.com/pages/configuration/branch-build-controls/).

## Existing material and access rules

The new app creates or updates the same existing school-note and Bachelor resource registries used by the website. Previously published lesson records are preserved. CSIT Unit 1 remains in the public registry; Units 2–8 remain in the protected registry. Local drafts are not placed in the published content folders.
