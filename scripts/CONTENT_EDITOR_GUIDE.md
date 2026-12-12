# NEB Notes Nepal — Python Content Editor

## What this adds

The Python desktop editor creates structured learning resources for every B.Sc. CSIT course and unit already listed in the repository. It uses the existing CSIT course catalogue, the existing `BachelorCourseResource` data contract, and the existing `CsitCourseDetailView` student page. It does not generate educational content and does not call any AI service.

## Install and launch

1. Sync the latest `master` branch to your computer.
2. Save the supplied `nebnotes_content_editor.py` file inside this repository's `scripts` directory.
3. Use Python 3.10 or newer with Tkinter, plus Git for Windows / Git Credential Manager.
4. From the repository root, run:

   ```powershell
   py scripts\nebnotes_content_editor.py
   ```

5. The editor opens with Semester 1 → CSC116 Digital Logic → Unit 1 (Binary Systems) selected. Select any other CSIT semester, course and unit from the existing catalogue.

No Python packages need to be installed. The app does not store GitHub tokens or Firebase credentials. Publishing uses the Git credentials already configured on the computer.

## Content types

- **Notes & Concepts:** lesson theory, definitions, laws, formulas and explanations.
- **Solved Questions / Worked Examples:** each prompt and complete solution is stored separately.
- **Textbook Questions:** each exercise prompt and answer is stored separately.
- **MCQ Practice:** each MCQ has a prompt, four distinct options (A–D), one correct option and an explanation. The student page keeps the answer hidden until the student checks the attempt, then shows correctness and the explanation, with retry.
- **Important Questions, Previous Examination Questions, Assignments, Practical & Lab Work, Additional Resources:** separate resource categories using the same page design.

Create separate resources for separate material types. For example, publish a Notes resource, a Solved Questions resource and an MCQ Practice resource for Unit 1 rather than mixing all three into one resource.

## Adding figures

Use the **Add Figure to selected text box** button, or the figure buttons inside a question / MCQ editor. Select a local PNG, JPG/JPEG, WebP or SVG file no larger than 5 MB. Enter alternative text describing what the figure shows.

The editor copies it under:

`web/public/images/csit/<course-code>/`

It then inserts a Markdown image reference at the cursor. Keep the image near the explanation or question it belongs to. Figures added to a question prompt or answer are rendered within that question. The publisher stages only image files actually referenced by the resource being published.

SVG files are checked for script elements, event-handler attributes and external or executable references. Use only diagrams you have permission to publish.

## Formatting

The existing CSIT lesson renderer supports:

- Headings: `## Heading` and `### Subheading`
- Bold text: `**important text**`
- Bullets: `- point`
- Numbered steps: `1. step`
- Inline maths: `\\( A + B \\)`
- Display maths: `$$` on its own line, the LaTeX, then `$$`
- Markdown tables
- Code / truth-table blocks using triple backticks
- Figures using the Markdown reference inserted by the Add Figure button

## Save and publish

- **Save Draft on This Computer** stores a draft in your Windows user profile under `.nebnotes-content-editor\drafts`. Drafts are not added to the public website or pushed to GitHub. They appear in the editor's existing-material list with a LOCAL DRAFT label when you reopen it.
- **Publish to Website** validates the resource and its figures, updates the generated TypeScript import registries, stages only the editor's JSON resource, generated registry files and referenced figure assets, creates a commit, and pushes to `origin master`.

Before publishing, the app verifies the remote repository and requires the local branch to be `master`. It refuses to publish when there are already staged changes or pre-existing local changes in its managed content paths. It does not run a full Next.js build on your laptop. Cloudflare Pages must complete its production build successfully before the live site is considered updated.

## Access-control boundary

The existing B.Sc. CSIT access rule is preserved:

- Unit 1 resources are added to `BACHELOR_RESOURCES` through `editorGeneratedPublic.ts`.
- Unit 2 and later resources are added only to `SERVER_PROTECTED_BACHELOR_RESOURCES` through `editorGeneratedProtected.ts`. That module is server-only and is returned by the existing API only after the existing verified-student check.

Do not import `editorGeneratedProtected.ts` into a client component or the public Bachelor resource registry. Do not move protected material into the public registry.

## Important limitations

A Git push is not proof that Cloudflare deployment succeeded. Check the Cloudflare Pages deployment result, then open the published course and unit on the production site. The editor preserves current course routes and student progress logic; it does not change authentication, student records or analytics.
