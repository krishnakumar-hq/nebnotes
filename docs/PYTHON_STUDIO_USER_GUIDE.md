# NEB Notes Python Studio — Lesson Authoring Guide

This guide describes the canonical Python Studio in `tools/python-studio/`. It explains the difference between a lesson, a resource type, an ordered content block, a local private draft and a public website record. For first-time installation, updates, backup and rollback, see [the Windows PowerShell guide](PYTHON_STUDIO_WINDOWS_INSTALL_UPDATE.md).

## 1. First launch and requirements

Use the current NEB Notes Git checkout. Do not run a copied Python Studio folder outside the repository.

You need:
- Windows PowerShell and Git.
- Python 3.10 or newer with Tkinter.
- Node.js and npm for the website preview and registry tools.
- GitHub CLI authentication (`gh auth login`) for GitHub pull-request publishing. Cloud drafts require a private repository and are currently disabled because this repository is public.

The repository pins Node.js `24.12.0` in `.node-version`. Use that version when possible so the local environment matches CI. The normal website dependencies are installed from the repository root:

```powershell
npm ci --legacy-peer-deps
npm ls --workspace web --depth=0
```

Do not run `npm ci` each time you open Python Studio. Run it again only after a dependency/lockfile update or if the installation is damaged.

Launch the desktop app:

```powershell
& ".\tools\python-studio\RUN_PYTHON_STUDIO.bat"
```

The Windows launcher prepares the Python virtual environment and installs the required Python packages. New installations store local drafts under `%LOCALAPPDATA%\NEBNotesNepal\ContentStudio\Drafts`. On first launch, legacy draft folders are copied without deleting their originals. Startup diagnostics are written to `tools/python-studio/logs/startup.log`.

## 2. Understand the lesson location first

At the top of the Study Content workspace, select the destination before writing.

### School Grades 6–12

Choose, in order:

1. **Programme:** School Grades 6–12.
2. **Grade:** for example, 12.
3. **Stream:** Science, Management, Humanities, Education, Law, General or All.
4. **Subject:** for example, Physics.
5. **Chapter / lesson:** for example, Chapter 25 — Recent Trends in Physics.
6. **Topic / subtopic:** optional subdivisions inside the chapter.

The selected Grade, Subject ID and Chapter ID determine where the item belongs on the public website. **Chapter Notes is a free-form document:** it may contain the complete theory, definitions, examples, theorem statements, solved questions and answers, derivations and numericals together. It is published as one Chapter Notes item. Select a separate question type only when you intentionally want that question to become its own website question record.

### TU B.Sc. CSIT

For general lesson material, keep the complete unit notes, question-answer collections, derivations, numericals and solutions together in the same **Chapter Notes** / `resourceType: notes` body. Write them in reading order using headings (for example, `## Short Questions`, `## Long Questions`, `## Numericals`). Do not split each CSIT question into a new School question record. Use the separate MCQ manager only for multiple-choice questions.

Choose:

1. **Programme:** TU B.Sc. CSIT.
2. **Semester:** 1–8.
3. **Course:** select the official course in the registry.
4. **Unit:** select the unit in that course.
5. **Topic / subtopic:** optional.

The Course ID is an internal registry identifier. The main lesson composer gets it from the selected official course. Do not guess or type a Course ID. “VCS” is not a separate registered programme in this editor; the registered option is **TU B.Sc. CSIT**.

### What is “Existing CSIT Resources”?

This opens a separate manager for resources that already exist in Cloudflare D1 or the repository. It is not the normal new-lesson composer.

- **Refresh** retrieves existing records.
- **Course ID** is read-only and displays the ID stored on the existing record.
- **Save D1 Resource** updates an existing D1 record, if the record really came from D1 and the admin session is authorized.
- **Prepare Static GitHub PR** prepares a reviewable PR for an existing repository-backed record.

To create a new CSIT resource, use the main Study Content workspace, choose Semester → Course → Unit, choose **Bachelor course resource**, and write in the main editor.

## 3. What does “What are you adding?” mean?

This is the resource type for the selected lesson. It does not change the selected Grade, Subject or Chapter. **You do not need to switch away from Chapter Notes just because your notes contain questions and answers.** Separate question types are optional records when you want dedicated question pages.

| Choice | What belongs in it | Website question type (where applicable) |
|---|---|---|
| Chapter notes | One complete Markdown + LaTeX document: teaching notes, formulas, explanations, examples, solved Q&A, derivations, numericals and inline media | Notes |
| Very short answer question | Direct factual answer, normally one phrase or a few lines | `vsa` |
| Short answer question | A concise explanation or a few logical points | `sa` |
| Long answer question | A developed answer with explanation, steps or subheadings | `la` |
| Conceptual question | Explain a concept or reason without mainly calculating | `conceptual` |
| Definition question | Define a term precisely | `definition` |
| Vocabulary question | Word/term meaning or usage | `vocabulary` |
| Diagram-based question | A question whose answer needs a labelled diagram or visual interpretation | `diagram` |
| Comprehension question | Answer based on a supplied passage or source | `comprehension` |
| Critical-thinking question | Analyse, infer, evaluate or justify | `critical_thinking` |
| Grammar question | Grammar exercise or analysis | `grammar` |
| Writing question | A writing task with the expected response | `writing` |
| Numerical question | Given data, formula, working and final numerical answer | `numerical` |
| Derivation / proof | A mathematical or scientific derivation/proof | `derivation` |
| Important question | An exam-priority question with importance metadata | Important-question record |
| Assignment with solution | One assignment or multiple parts/subquestions | Assignment record |
| Model question paper | An examination paper with structured sections and questions | Model-paper record |

For question types, use **Question / prompt** for the question statement and the main Markdown + LaTeX editor for the answer, explanation or worked solution. The selected item type is saved separately, so a Short Answer draft and a Long Answer draft are not the same record.

### Complete School chapter — one paste

Use this when one source file/PDF contains the chapter notes and several types of question-answer material.

1. Select **School Grades 6–12 → Grade → Stream → Subject → Chapter**.
2. Click **Import whole School chapter once…**.
3. Paste the complete chapter in reading order. Separate the parts with clear headings. Recommended format:

```markdown
# Chapter Notes
Paste the full notes, explanations, definitions and examples.

# Very Short Answer Questions
Question 1: Define observation.
Answer: A systematic way of noticing facts.

# Short Answer Questions
Question 1: Explain the concept.
Answer:
Write the complete answer here.

# Long Answer Questions
Question 1: Describe the process.
Solution:
Write the detailed answer here.

# Numericals / Derivations
Question 1: Calculate the value.
Solution:
Given data, formula, full working and final answer.

# Important Questions
Question 1: Why is the principle important?
Answer: Write the model answer.
```

4. Click **Preview chapter**. Check the counts shown under Chapter Notes, Very short, Short, Long, Numericals / Derivations and Important Questions.
5. Only after the counts and sample material are correct, click **Create one review PR**.

The importer creates one Chapter Notes record and individual typed question records under the exact same chapter. Questions are not appended to the Chapter Notes record. The whole chapter is published together through one reviewable GitHub PR, not one PR per question. Markdown and LaTeX are preserved.

**This splitter is optional.** Its section headings determine the separate-record destination, and it asks you to label sections clearly. That rule applies only inside **Import whole School chapter once…**; it does not apply when you type or paste directly into the main Chapter Notes Markdown + LaTeX editor. In the main editor, question-answer pairs remain part of the Chapter Notes document. Keep MCQs out of this splitter; use the separate MCQ manager.

### Paste a whole set of short or long questions at once

You do not need to create one item in the composer for every question.

1. Select the Grade, Stream, Subject and Chapter. Select the question type: **Very short answer**, **Short answer**, **Long answer**, **Numerical**, or **Important question**.
2. Click **Paste multiple Q&A…**.
3. Paste the entire set into the large text area. Use a clear Question label and an Answer / Ans / Solution label for every pair. For example:

```text
Question 1: Define simple harmonic motion.
Answer:
It is periodic motion in which acceleration is proportional to displacement
and directed towards the mean position.

$a=-\omega^2x$

Question 2: Define amplitude.
Answer:
Amplitude is the maximum displacement from the mean position.
```

4. Click **Preview questions**. The Studio reports how many complete pairs it found. Select any row to inspect its full question and answer.
5. Choose what to do with the parsed batch:
   - **Copy formatted Q&A** copies a clean Markdown version to the clipboard.
   - When opened from Chapter Notes, **Add to Chapter Notes** appends the complete batch to existing notes without replacing the original text. Close the dialog, review the combined document and use **Publish · Create GitHub PR** from the main composer.
   - **Create separate question records** creates individual website question items in one review PR. Choose this only when you want separate question pages.

The question text and answer are not merged together: each pair becomes its own record under the same selected lesson. Markdown, inline math and LaTeX in your paste are preserved. The workflow supports up to 250 pairs in one batch. For answers containing numbered working steps, use explicit labels such as `Question 2:` rather than relying on a bare `2.` line as a new question marker.

**MCQs are intentionally excluded.** Use the dedicated School or CSIT MCQ manager for options, correct answer and explanation; the bulk Q&A importer cannot publish MCQs or expose their answer keys.

The generated PR is for review. It does not make the questions live until the PR passes checks, is reviewed, merged and the website deployment succeeds.

### Switching resource types without losing work

The editor saves the current item against its original lesson and resource type, then looks for a matching draft for the newly selected type. The main identity is Grade + Subject + Chapter (or CSIT Semester + Course + Unit); Topic/Subtopic remain metadata within that chapter or unit.
 
If the primary local save fails, the editor must cancel the switch, restore the previous content-type/lesson selection and keep the current text visible. It must not clear the editor and silently continue. The same protection applies when opening another local draft or website record and when closing the Studio.

Example for Grade 12 → Science → Physics → Chapter 25:

- Write and save **Chapter notes**.
- Change “What are you adding?” to **Short answer question** and create the answer.
- Change it to **Long answer question** and add another answer.
- Return to **Chapter notes**. The saved Chapter Notes draft should reopen.
- Choose **Short answer question** again. Its saved draft should reopen.

Each item remains separate. The editor should not replace the notes with the short answer or combine different answer types into one record.

Use **New item in this lesson** when you need a second or third question of the same type in the same chapter. It saves the current item as a separate local draft and starts another item without changing the selected Grade, Subject, Chapter, Course or Unit.

Use **This lesson’s drafts…** to see local draft files associated with the selected lesson. Use **Draft Library…** to browse all local drafts. These are local drafts, not proof that something is public on the website. The MCQ bank stores its private question drafts in the configured local draft folder; reopen that manager and click **Load private drafts** to retrieve those questions. They are not uploaded to GitHub or visible to students.

## 4. Where to write Markdown and LaTeX

The **Markdown + LaTeX Source** tab is the recommended/default authoring area. Write the whole lesson in normal reading order. For example:

```markdown
# Chapter 25: Recent Trends in Physics

## 25.1 Earthquake

### 25.1.1 Introduction

An earthquake is the sudden shaking of the Earth.

**Important Magnitude Scales**

#### 1. Richter Magnitude ($M_L$)

The amplitude ratio is:

$$
\frac{A_2}{A_1}=10^{M_2-M_1}
$$

**Answer:** A concise answer belongs here.
```

- Markdown headings use `#`, `##`, `###`, and so on.
- Bold is for emphasis inside text and labels, such as `**Answer:**`.
- Inline mathematics uses a single dollar pair, such as `$M_L$` or `$v=f\lambda$`.
- A standalone/display formula uses `$` on its own lines.
- For numbered chapter sections, type the number as part of a heading: `## 25. Recent Trends in Physics` or `### 25.1 Earthquake`. A bare line such as `25. Recent Trends in Physics` is parsed as a numbered-list item, not a chapter heading.
- Fractions need two braced arguments: `\frac{numerator}{denominator}`.
- Text and units inside math need braces: `\text{m}`.
- Do not invent a missing number, unit or equation argument. Correct the source or flag it for author review.

The Studio checks common LaTeX/Markdown errors before publishing. It reports broken syntax; it cannot reconstruct a missing scientific value from context.

### Writing area, scrolling, images and reset

The Study Content page scrolls vertically. Use the page scrollbar or mouse wheel when the full form is taller than your screen. The Markdown + LaTeX source box has its own vertical scrollbar, so long notes remain editable without scrolling the entire page.

The source editor opens with a larger bordered writing area. **Expand writing area…** opens a separate resizable writing window; **Ctrl+S** saves a private draft and **Ctrl+Shift+E** opens the expanded editor when the source box has focus.

To add several images to one Chapter Notes document, place the text cursor where each image belongs and use **Image / GIF…** repeatedly. Each accepted image is inserted as its own Markdown image reference at the cursor. The desktop thumbnail appears below the editor so it does not take away the writing area. The existing image limit is 5 MB per file; total repository and hosting capacity still applies, so this is multiple-image support, not unlimited storage.

**New item in this lesson** saves the current item as a private draft before clearing the form for another item in the same lesson. **Reset current item…** asks for confirmation and also preserves authored work as a private draft before clearing the open form. Neither action deletes uploaded media, previous drafts or published content.

## 5. What are “Visual content order” and the block types?

**Visual content order** is an optional visual alternative to writing one Markdown document. It is a list of separate items in the order students should read them.

| Block type | Meaning | Example use |
|---|---|---|
| Section Heading | A heading with a level | “25.1 Earthquake” |
| Paragraph / Text | Markdown prose, bold/italic, lists and inline math | Explanations with `$M_L$` inside a sentence |
| Equation (LaTeX) | A standalone LaTeX formula | A separate displayed fraction or derivation |
| List / Procedure | Ordered or unordered steps | Experimental steps or a solution method |
| Data Table | Rows and columns | Comparison or numerical data |
| Image + Caption | An image with alternative text/caption | Labelled diagram or figure |
| Diagram | A diagram asset | Concept map or schematic |
| PDF Attachment | A downloadable/viewable PDF | Worksheet or reference handout |
| PowerPoint (PPTX) | A slide deck attachment | Lecture slides |
| Word Document (DOCX) | A Word document attachment | Assignment sheet |
| Audio Resource | An audio file/link | Listening material |
| Video / Embed | A video or embed | Demonstration |
| Learning Link | A relevant external resource | Official source or lesson link |
| Code Example | A code block | C programming example |
| Notice / Callout | A highlighted note or warning | Important exam note |

How to use it:

1. Select a block type in **Add block**.
2. Click **+ Add Block**. The new block is inserted after the currently selected row (or at the end if nothing is selected).
3. Select a row to edit its detail on the right.
4. Drag rows or use **Up / Down** to change the reading order.
5. Use **Duplicate** to copy a block or **Delete** to remove the selected block.
6. Switch back to **Markdown + LaTeX Source** if you prefer typing directly.

The distinction between **Paragraph / Text** and **Equation (LaTeX)** is important:
- Paragraph / Text accepts Markdown and inline math inside a sentence.
- Equation accepts a standalone LaTeX formula; the renderer places it as display math.
- You do not need to create a separate Equation block for every inline symbol or variable.

Both tabs edit the same lesson body. Use one as your primary authoring method at a time, then preview the result in the website renderer.

## 6. Templates, Advanced fields and instructor/author

### Templates

Templates are starter text, not content records.

- Select the lesson location and resource type first.
- Click **Templates…** in the Markdown + LaTeX Source toolbar.
- Choose a template. It is inserted at the current text cursor.
- Replace placeholder text such as `{title}` with the actual title/content.

A template does not change the selected resource type, create a second item, save to Cloud, publish or replace an existing lesson automatically.

**Templates included in this repository**

- **School Grades 6–12:** Notes, Question, Numerical, Derivation, Formula Sheet, Flashcard, Revision, Practical, Important Question, Assignment, Model Paper, Past Paper, Past Question and Resource.
- **TU B.Sc. CSIT:** Notes, Question, Solved Question, Programming, Lab, Past Question, Past Solution, Assignment, Important Question, MCQ and Resource.
- **Platform:** Notice, Result and Academic Calendar Event.

The school/CSIT MCQ template files are text starters only. They do not add a question to the MCQ bank. Use **MCQ bank for this lesson…** to create and save an actual chapter-linked MCQ record.

### Optional metadata (Advanced)

The panel labelled **Optional metadata (advanced — usually leave unchanged)** contains JSON that matches the website's structured record fields. It is not where normal lesson text is written.

Examples include:
- Question marks and difficulty.
- Given data, intermediate working and final answer.
- Assignment subquestions.
- Model paper sections and mark allocations.
- CSIT resource type, attachments and question metadata.

Most authors should leave this panel closed. Use it only when the specific resource requires structured fields that do not have their own visible controls. Invalid JSON is preserved for recovery and must be corrected before publishing.

### Is there an instructor field?

The normal CSIT resource metadata currently has an **author** field which defaults to **NEB Notes Nepal**. There is no required instructor field in the main lesson composer. Do not add an invented `instructorId` or change author metadata unless the website schema is extended to support it.

## 7. MCQs are attached to the selected lesson

For school lessons, first select **Grade → Stream → Subject → Chapter** in Study Content. Optional Topic and Subtopic are carried into the MCQ manager.

There are two ways to open the same lesson-linked manager:
- Click **MCQ bank for this lesson…**.
- Choose **Multiple-choice question (MCQ)** in **What are you adding?**. The current notes/question item is saved first, the MCQ manager opens with the same lesson selected, and the selector returns to the previous content type. That return is intentional: MCQs are managed as a separate question bank, not written into the notes text box.

### One MCQ

1. Open the manager. The first question number is assigned automatically.
2. Enter the question, all four A–D options, the correct option and a clear explanation.
3. Click **Next MCQ** to start the next item. The number increments automatically. If the current item has unsaved changes, choose **Save** to keep it as a private draft, **Discard** to continue without saving it, or **Cancel** to remain on the same item.
4. Use **Preview as Student** and **Preview in Website Renderer**.
5. Click **Save Private Draft** to keep it private, or **Publish this MCQ** to create one reviewable content PR.

### A batch, such as 22 MCQs

1. Keep the correct Grade, Stream, Subject and Chapter selected.
2. Click **Import batch…**. In the first text area, paste all numbered MCQ questions and A–D options from the question source. In the second text area, paste the separate `Answer Key:` and `Explanations:` material when available. Example:

```text
Answer Key:
1. B
2. D

Explanations:
1. Explanation for question 1.
2. Explanation for question 2.
```

3. Click **Parse questions + options + answer sheet**. The answer key is matched by question number, not by list position. Inspect the queue; missing answers/options and mismatches remain **NEEDS REVIEW**. Do not publish them until corrected.
4. Click **Create one public MCQ PR**. The importer publishes the complete validated queue directly to one reviewable PR; this batch action does not create a separate intermediate cloud-draft batch. Individual MCQ drafts can still be saved through the manager's private-draft action because GitHub currently reports the `nebnotes` repository as private.
5. Review the PR link. Correct answers are written to the server-only answer-key map; they are not sent to the student browser. Students see the questions only after the software/content PR has passed checks, been reviewed, merged and deployed.

You do not need to reopen and publish 22 questions one by one. The import queue validates one exact Grade, Stream, Subject and Chapter, creates a unique ID for each question, preserves the source question number, and publishes the whole batch in one PR. Items missing any A–D option, answer key or explanation remain **NEEDS REVIEW** and block the public batch. Already-published unchanged questions are skipped by the publisher. Paste the question/options source first, then the separate answer/explanation source in the second box, and keep both in the same import window until you parse and create the PR.

### What “draft only” means

A private MCQ draft is a saved question that students cannot see. It is stored separately from public lesson content. The old label **MCQ — draft only** is a legacy label, not the workflow to choose. Use **Multiple-choice question (MCQ)** or **MCQ bank for this lesson…**.

A public MCQ action creates a GitHub pull request; it does not immediately make the question live. The software PR #84 must first be merged and deployed so the secure student player and server grading API exist. After that, each MCQ content PR must also pass checks, be reviewed, merged and deployed. Correct answers and explanations stay server-side until a verified student submits an answer.

### TU B.Sc. CSIT MCQs

1. Select **Programme: TU B.Sc. CSIT → Semester → Course → Unit** in Study Content.
2. Choose **Multiple-choice question (MCQ)** or use the lesson MCQ action. The dedicated CSIT MCQ window inherits that exact registered Course and Unit.
3. Add each question to the unit queue. Provide four options, a correct option and an explanation.
4. Save a private draft or use **Publish for Students (Create PR)** to create one reviewable PR for the queue.

Do not put CSIT MCQs in a random course. The stored record retains the registered Course ID and Unit ID. The converter moves MCQs into the server-only registry and keeps non-MCQ/long-answer questions in the normal CSIT resource.

## 8. Save, preview, Cloud and publishing — what each action does


- **Save Draft** writes the current item to the local private draft folder.
- **Save to Cloud** is disabled while `krishnakumar-hq/nebnotes` is public. Every branch of a public repository is publicly readable; do not store unpublished content on `python-studio-drafts`.
- **Preview in website renderer** starts the isolated local Next.js preview, serves the exact saved draft and opens the browser. It does not publish.
- **Update in D1 (Admin)** uses the authenticated Admin API for supported existing managed content. It requires a short-lived Firebase Authentication ID token from a signed-in primary-owner/admin session; it is not a Cloudflare API token or GitHub token.
- **Refresh from API (Admin)** reads the latest D1 records through protected server routes. It does not edit or publish anything.
- **Close the Studio:** the current item is flushed to local drafts before exit. If a final save cannot be verified, Python Studio asks whether to keep editing or close anyway; choosing close anyway can lose changes that were not already saved.
- **Publish · Create GitHub PR** prepares a reviewable content PR for supported static content. It does not push directly to `master`; the PR must pass checks and be reviewed/merged.
- **Existing CSIT Resources** is for managing existing D1/repository-backed CSIT resources, not creating a new course or guessing a course ID.

A successful local preview is not proof of public publication. Verify the final destination and live page after the appropriate PR or admin update has completed.

### Notices, Results and Academic Calendar D1 editors

Open **Notices and Calendar** from the left navigation. Both tabs manage D1 records and require a connected Admin Firebase ID token.

**Academic Calendar (D1):** click **Refresh Calendar**, then select an event on the left to edit it. Click **New event** to create a separate record. Enter the English title, start A.D. date in `YYYY-MM-DD` format, category, applicable grade and scope in the labelled form on the right. B.S. date, end date, source URL and verification date are optional. Official source defaults to **NEB Notes Nepal** because the server requires a non-empty source. Use **Convert start A.D. date to B.S.** for conversion. Keep status **draft** while preparing, then click **Save event to D1**. After save, the event is refreshed and reselected at its latest version.

**Notices & Results (D1):** click **Refresh Notices & Results**. Choose **New Notice** or **New Result**, or select an existing item on the left to edit it. Enter the **Title** and write the full student-facing content in the large **Full body / instructions** box. Summary, priority, audience and publish/expiry schedule are optional. Schedule values use ISO date/time with a timezone, for example `2026-12-22T09:00:00+05:45`. Keep status **draft** while preparing and click **Save Notice / Result to D1**. Publishing, unpublishing or archiving requires the primary owner and fresh reauthentication.

The right-hand form is scrollable. Use its scrollbar to reach lower fields and the large body editor. Title, Type and Status are metadata controls; the large body text box is where the actual notice/result text goes.

**Static and D1 are different sources:** the D1 window only lists records stored in Cloudflare D1. Existing `NOTICES` and `OFFICIAL_RESULTS` TypeScript registry entries appear in Site Library as source `static`. Open those there and use **Publish · Create GitHub PR**; they will not appear in the D1 list.

## 9. Troubleshooting

### What is the Admin Firebase ID token?

It is a short-lived Firebase Authentication ID token from a signed-in NEB Notes primary-owner/admin session. Protected server routes use it to verify identity and permissions before reading or writing D1. It is **not** a Cloudflare API token, Cloudflare global API key, Firebase web API key or GitHub token. Python Studio currently does not provide its own Firebase administrator sign-in or generate/copy this token. Use only an approved secure admin process to obtain it. Do not extract it from browser storage or put it in chat, screenshots, drafts, source code or GitHub issues. It is held in memory only and expires; reconnect with a fresh token when required.

**Refresh from API (Admin)** reads records through secure NEB Notes API endpoints. It does not edit or publish. **Save to D1** sends the edited item to the matching endpoint; the server checks permission and record version before writing.


### Preview does not become ready

Python Studio has a separate Next.js output directory: `web/.next-python-studio-preview`. The ordinary website server/build uses `web/.next`. Do not start another manual dev server while testing the Studio preview.

Check:

```powershell
Get-Content ".\tools\python-studio\drafts\preview-server.log" -Tail 120
```

If the log reports missing Node packages and the repository lockfile/dependencies changed, run `npm ci --legacy-peer-deps` from the repository root. Do not rerun it repeatedly when `npm ls --workspace web --depth=0` already succeeds.

### Draft not found after switching

Check the lesson location (Grade, Stream, Subject, Chapter or Semester, Course, Unit) and the selected resource type. Use **This lesson’s drafts…** to inspect local records for that location, or **Draft Library…** to inspect all local drafts.

### Cloud save is unavailable

Sign in to GitHub CLI:

```powershell
gh auth status
gh auth login
```

GitHub currently reports this repository as public. The Studio intentionally rejects cloud-draft connections in that state. Keep drafts in the LocalAppData folder; GitHub content-publication PRs remain a separate workflow.

### Startup log

`tools/python-studio/logs/startup.log`

### Back up before major changes

Use **Backup Studio & Drafts Now** in Settings and Updates. Do not delete the local drafts folder or reset the repository to troubleshoot a preview or draft issue.

---

**Primary rule:** select the exact lesson first, choose the resource type, write in Markdown + LaTeX, save, preview, then use the appropriate publishing route. Changing resource type should never be treated as starting over or erasing the other resource types for the lesson.

## Publishing and deployment

**Publish · Create GitHub PR** creates a normal, review-ready content pull request, not a draft PR. It never pushes directly to `master` or deploys automatically. Review the content and media in the PR, let its required checks finish, then merge it. The live website updates only after the production deployment succeeds.

**Save Draft** and **Save to Cloud** are authoring/recovery actions; they do not make content visible to students. The lower-left **Cloud: Not checked** indicator refers to the separate GitHub Cloud Drafts session, not the main publishing connection. Main publishing requires GitHub CLI authentication (`gh auth login`) or a configured `GITHUB_TOKEN` / `GH_TOKEN` environment variable.

