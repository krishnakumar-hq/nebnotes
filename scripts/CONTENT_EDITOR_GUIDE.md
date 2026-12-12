# NEB Notes Nepal — Python Content Editor

## What this adds

This is a local Windows desktop editor for authoring B.Sc. CSIT learning resources. It uses the existing CSIT course catalogue, the existing `BachelorCourseResource` contract, and the existing `CsitCourseDetailView` student renderer. It does not generate educational content and does not call an AI service.

The first selected course is Semester 1 → CSC116 Digital Logic → Unit 1: Binary Systems. All CSIT courses and units listed in the current repository catalogue can be selected.

## One-time setup on Windows

1. Make sure Git for Windows and Python 3.10+ are installed. The Python installation must include **Tkinter** (the normal python.org Windows installer includes it).
2. Make sure Git is already authenticated to your GitHub account using Git Credential Manager or another secure Git credential helper. Do not put a GitHub token in the Python script.
3. Open your existing local NEB Notes Nepal repository folder.
4. Open PowerShell in that folder and run:

   ```powershell
   git pull origin master
   ```

5. Double-click `scripts\Launch_NEbNotes_Content_Editor.bat`. You can also run:

   ```powershell
   py scripts\nebnotes_content_editor.py
   ```

No extra Python packages or AI services are required.

## Authoring workflow

1. Select the semester, course and unit.
2. Select a material type and give the resource a title.
3. Write lesson content in the Notes tab, add written questions in the Written Questions tab, or create a dedicated MCQ Practice resource in the MCQ Bank tab.
4. Use **Preview text and numbering** to inspect the Markdown source and sequential labels. This is a text preview, not a pixel-perfect preview of the final website layout; verify the rendered result after deployment.
5. Save Draft to keep unfinished work on this computer.
6. Use Publish to Website when the content is ready. The script validates the content, updates the generated registries, commits only the managed content and referenced figures, and pushes to `origin master`.

Create separate resources for separate types. For example, make one Notes resource, one Solved Questions resource, one Textbook Questions resource, and one MCQ Practice resource for CSC116 Unit 1. That keeps each learning category distinct in the student's existing lesson view.

## Content types

- **Notes & Concepts:** theory, definitions, laws, formulas and explanations.
- **Solved Questions / Worked Examples:** each question and its complete worked answer is stored separately.
- **Textbook Questions:** separately numbered exercise prompts and answers.
- **MCQ Practice:** each item has a question, exactly four different options (A–D), one correct option, and a written explanation. The website hides the answer until a student checks their selection, then reports correct/incorrect, shows the explanation, and allows retry.
- **Important Questions, Previous Examination Questions, Assignments, Practical & Lab Work, and Additional Learning Resources:** separately typed resources using the same student lesson design.

Written question numbering and MCQ numbering are separate and sequential within each resource.

## Adding figures and diagrams

The editor does not draw a logic circuit for you. Create the educational image yourself in a diagram tool or use a figure you are permitted to publish. For Digital Logic, useful figures include logic-gate symbols, labelled circuit diagrams, truth tables, binary-code tables, K-maps, adders/subtractors, multiplexers, decoders/encoders, flip-flop circuits, timing diagrams, state diagrams, registers and counters.

1. Save the figure as **PNG, JPG/JPEG, WebP or SVG**. SVG keeps line drawings sharp at different screen sizes; PNG is a simple, reliable choice. Each image must be no larger than 5 MB.
2. In the editor, click **Add figure to selected editor**, or use the dedicated **Add figure to question / answer / MCQ question / explanation** buttons.
3. Choose the image file and enter a meaningful description (alternative text), such as “Four-input OR gate with inputs A, B, C and D and output Y”.
4. The editor copies the image into the repository under:

   `web/public/images/csit/<course-code>/`

   For Digital Logic, the folder is `web/public/images/csit/csc116/`.
5. A Markdown image reference is inserted at the cursor. Keep it beside the paragraph or question it illustrates.
6. Publish the material. The publishing process stages the figure only when that material references it.

The existing student-side CSIT content renderer displays these figures in notes, question prompts and answers. Do not paste raw HTML or JavaScript for images. Only publish images you own or have permission to use.

## Text formatting

- Heading: `## Heading` or `### Subheading`
- Bold: `**important text**`
- Bullet: `- point`
- Numbered steps: `1. step`
- Inline maths: `\\(A+B\\)`
- Display maths: `$$` on its own line, LaTeX on the next line(s), then `$$`
- Tables: Markdown pipe tables with a separator row.
- Code / truth tables: fenced code blocks with three backticks.
- Figures: use the editor's Add figure control.

## Drafts, publishing and access control

- **Save Draft** stores JSON under your Windows user profile at `.nebnotes-content-editor\drafts`. Drafts are local and are not visible to students or pushed to GitHub.
- **Publish to Website** writes a structured JSON content file and updates the generated TypeScript import registries. It then stages only the managed lesson file, the generated registries, and the figure files referenced by that resource.
- The editor requires the `master` branch and the repository origin `krishnakumar-hq/nebnotes`. It refuses to publish when there are already staged changes or pre-existing uncommitted changes in its managed content paths.
- Publishing uses existing Git credentials. The editor does not store GitHub tokens, Firebase secrets, or student records.
- **Important existing access boundary:** Unit 1 resources are included in the public registry. Unit 2 and later resources are included only in the server-protected registry. Do not import `editorGeneratedProtected.ts` into a client-side module.
- A Git push is not proof that Cloudflare Pages has deployed successfully. Check the Cloudflare Pages production deployment and then open the actual lesson URL.

## What this first version edits

This editor manages **new resources authored through the structured editor-content JSON system**. Existing legacy TypeScript lesson modules and resources already stored through the older admin/Firestore workflow are preserved and continue to display, but this first editor version does not convert or directly edit those legacy records. Use the new editor for new lessons/materials. Do not delete old lesson modules as part of this workflow.

## Verification status

The Python source was syntax-checked. The Tkinter window and a complete Cloudflare production build must still be tested in the user's Windows/repository environment. If Cloudflare reports a build error, do not assume the live page was updated.
