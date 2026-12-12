# NEB Notes Nepal — Notes Only Editor

This launcher opens the Notes & Content workflow only. It does not ask you to create separate written-question, MCQ or figure-register records.

## Open the editor

Double-click:

`scripts\Launch_NEbNotes_Notes_Only.bat`

Choose:
- **1 — School Grades 6–12:** select Grade → Subject → Chapter. Paste the complete Markdown notes into the single Notes & Content box.
- **2 — Bachelor's TU B.Sc. CSIT:** opens the existing CSIT content editor. Use its Notes & Concepts tab for one complete set of notes.

## Use the source-based master prompt

Open `scripts\NEB_NOTES_UNIVERSAL_NOTES_PROMPT.md`, copy the complete prompt, attach the primary source in ChatGPT and request one finished Notes & Content document. Paste that one document into the editor. Do not paste separate question banks or figure registers.

## Images inside notes

In the school editor, put the cursor at the required location and select **Insert image at cursor**. The editor stores the picture in the selected chapter's image folder and inserts its Markdown reference at that exact position. The website lesson renderer supports repository-hosted note images.

The existing CSIT editor has its own Add Figure control in the Notes tab.

## Draft and publish

- **Save Draft** stores the school draft on this computer. It is not visible to students and is not pushed to GitHub.
- **PUBLISH TO WEBSITE** commits the selected notes and referenced images and pushes to `origin master`.
- The publisher checks the repository remote, branch and GitHub sync state before pushing.
- A successful push is not proof that Cloudflare Pages deployed. Check the production deployment and open the chapter on the live site.

The school publisher writes one `ChapterNote` using the repository's existing school-notes data structure and places the complete Markdown in `lessonText`. It leaves the existing manually authored notes and Bachelor's CSIT content files in place.
