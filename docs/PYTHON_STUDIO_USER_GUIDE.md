# NEB Notes Python Studio — Lesson Authoring Guide

This is a manual authoring tool. You write or paste academic material, validate it, preview the website rendering and choose an approved save/publish route. It does not generate academic answers for you.

## 1. Install and launch

Use the updated repository worktree:

`C:\Krishna\EduAPP-cloud-studio-integration-updated`

Open PowerShell:

```powershell
Set-Location "C:\Krishna\EduAPP-cloud-studio-integration-updated"
git status --short --branch
git rev-parse HEAD
```

Update only after the relevant PR is merged:

```powershell
git fetch origin
git merge --ff-only origin/master
```

The repository pins Node.js 24.12.0 in `.node-version`. Use that version for the most consistent local environment. Node dependencies have already been installed in this workspace. Run `npm ci --legacy-peer-deps` again only if the lockfile/dependencies change or diagnostics report missing packages.

Launch:

```powershell
& ".\tools\python-studio\RUN_PYTHON_STUDIO.bat"
```

The launcher creates/maintains `tools/python-studio/.venv` and installs the pinned Python requirements when needed.

Logs:
- Startup: `tools/python-studio/logs/startup.log`
- Preview: `tools/python-studio/drafts/preview-server.log`

## 2. One lesson can contain many separate materials

Think of the selected curriculum location as the **lesson**. Its location is defined by Grade, Stream, Subject, Chapter and optional Topic/Subtopic (or by CSIT Semester, Course and Unit).

Under that same lesson, you can save independent items:
- Chapter notes
- Short-answer questions
- Long-answer questions
- Numericals / derivations
- Important questions
- Assignments
- MCQs (private drafts until the answer-key security work is complete)

Switching the Content type saves the current item and looks for the matching saved item at the same lesson location. When you switch back, the saved item should reopen instead of showing a blank editor.

Use **New** to create another item of the same type. For example, save Short-answer Question 1, click New, then create Short-answer Question 2.

Use **Lesson Materials…** to view all separate items saved under the currently selected lesson. Double-click a row to reopen it. The list includes MCQ private drafts, which reopen in the dedicated MCQ editor.

Keep Topic/Subtopic names consistent for materials that belong together. A different topic or chapter is a different lesson location.

## 3. Where to write: Markdown + LaTeX Source

The first editor tab, **Markdown + LaTeX Source**, is the normal writing area. Paste or write your complete lesson there. Markdown and LaTeX can be mixed.

Example:

```markdown
# Chapter 25: Recent Trends in Physics

## 25.1 Earthquake

### 25.1.1 Introduction

An earthquake is the sudden shaking of the Earth.

The local magnitude is written as $M_L$.

$$
\frac{A_2}{A_1}=10^{M_2-M_1}
$$
```

Use Markdown for headings, paragraphs, bold/italic, lists, tables and code fences. Use inline math such as `$M_L$` inside a sentence, and `$$ ... $$` for a standalone equation.

### Short/long questions

- **Short-answer question:** enter one question in the Short-answer question prompt field. Write its concise verified answer in the main Markdown + LaTeX Source area.
- **Long-answer question:** enter one question in the Long-answer question prompt field. Write the full structured answer, explanation or derivation in the main source area.
- Use **New** to create the next question. Each question/answer pair is a separate draft.
- The main Title field is the item title; the prompt field is the actual exam question.

## 4. What Ordered Blocks / Visual Layout means

The second tab, **Visual Layout (optional)**, is an alternate view of the same source. You do not need to use it if you prefer Markdown + LaTeX.

Blocks are arranged from top to bottom in the order students should read them. The 15 block types are:

| Block | Meaning |
|---|---|
| Section Heading | Section or subsection title. |
| Paragraph / Text | Normal Markdown text, including bold and inline math such as $M_L$. |
| Equation (LaTeX) | Standalone display formula. |
| List / Procedure | Bullets, numbered steps or a procedure. |
| Data Table | Rows and columns. |
| Image + Caption | Figure with caption/alt text. |
| Diagram | Diagram or staged visual. |
| PDF Attachment | Downloadable PDF. |
| PowerPoint (PPTX) | Downloadable slide deck. |
| Word Document (DOCX) | Downloadable Word document. |
| Audio Resource | Audio file or learning link. |
| Video / Embed | Video or supported embed. |
| Learning Link | External learning URL. |
| Code Example | Fenced code sample such as C. |
| Notice / Callout | Highlighted key point or warning. |

For example, arrange a lesson as: introductory paragraph → equation → explanation paragraph → worked example → table → figure. Use drag/move controls to change the reading order.

When you write in Markdown + LaTeX Source, the visual view is created from that source automatically. You do not need to add one Paragraph block for each paragraph. If you manually edit/reorder the visual blocks, the Markdown source is updated from them.

## 5. MCQs: add a batch to the selected lesson

Do not use the old general Content type called “MCQ — draft only”. New MCQs are created from **MCQs for this lesson…**.

1. Select the correct Grade, Stream, Subject, Chapter and optional Topic.
2. Click **MCQs for this lesson…**. The manager opens with that exact lesson selected; Grade, Subject, Chapter, Topic and Subtopic carry over.
3. Use the separate **Topic**, **Subtopic** and optional **Curriculum ref** fields for the question. Topic/Subtopic identify where the MCQ belongs; Curriculum ref is an optional source/curriculum identifier, not the subtopic.
4. Click **Import Text…** and paste numbered questions with options A–D, an Answer/Key line, and optional Explanation/Marks.
5. Click **Parse MCQs**. Inspect every row. Missing options, missing answer keys or ambiguous keys are marked for review.
6. Click **Save ALL as private lesson drafts**. Each MCQ becomes a separate private item with the same lesson context.
7. Open **Lesson Materials…** in Study Content to see the imported MCQs beside the chapter notes and other question types. Double-click one to reopen it.
8. Use **Preview as Student** or **Preview in Website Renderer** to inspect the MCQ.

You can also Load Selected into Editor and click **Save Private Lesson Draft** to save or update just one item.

### Why MCQs are private/draft-only

MCQ authoring, parsing, answer-key entry, local saving and preview are available. Public student release is deliberately blocked because some website quiz flows still receive correct-answer fields in client-side question data. Publishing MCQs in that state could expose the answers.

Therefore, the current manager:
- Saves imported MCQs as private local drafts (or private cloud drafts through the authenticated draft store).
- Shows a local student preview for author review.
- Does not offer a public release action.
- Blocks the old static PR action until the quiz answer-checking path is fully server-side.

This is a security restriction, not a missing npm dependency. Do not merge MCQ answer-key data into the public site while this restriction remains.

## 6. Advanced fields: optional JSON metadata

**Optional metadata (Advanced)** opens a JSON editor. It is not where you write the chapter or equations. Use the Markdown + LaTeX Source editor for lesson text.

Advanced fields contain machine-readable values used by the site, for example:
- Notes: definitions, formulas, worked-example metadata, quick revision, common mistakes, glossary and source references.
- Short/long questions: question type (`sa` / `la`), marks, difficulty, given data, steps and final answer.
- Numericals: given data, formula, steps, final answer and unit.
- Assignments: `subQuestions`.
- Model papers: `sections[].questions`.
- CSIT resources: resource type, questions, attachments and blocks.

Most authors should leave the defaults unchanged. Edit JSON only if you know the exact field name and data type. Keep valid JSON syntax.

There is no separate Instructor login/role field in the current editor. The optional `author` value on supported records is content attribution only; it does not create an instructor account or grant permissions.

## 7. Templates: insert an outline, not completed content

**Templates…** opens the ready-made Markdown outlines. Select one to preview, then click **Insert at cursor**. The template is added at the current cursor in Markdown + LaTeX Source; it does not replace existing text.

A template is only a structure. You must write and verify the actual academic content. The generic template picker excludes old MCQ text skeletons because real MCQs must be saved through the lesson-linked MCQ manager.

Template categories include School notes, questions, numericals/derivations, important questions, assignments, model papers, past papers/questions, practicals, revision, formula sheets, resources, as well as TU B.Sc. CSIT notes/questions/programming/lab outlines, notices and calendar events.

## 8. TU B.Sc. CSIT, course ID and CSIT Resources

For a new CSIT resource in Study Content:

1. Set Programme to **TU B.Sc. CSIT**.
2. Select Semester.
3. Select the registered Course.
4. Select the registered Unit.
5. Write the resource in Markdown + LaTeX Source and save it.

The Course and Unit lists come from the repository's registered curriculum. Python Studio derives the internal `courseId` and `unitId` automatically. You do not need to type a Course ID in the main editor.

**CSIT Resources…** is a separate manager for viewing/editing existing repository-backed or D1 CSIT resources. When you select a record, it displays the registered course name and Course ID as read-only values. The ID is a system key, not a field you should invent or edit.

The current registered programme is **TU B.Sc. CSIT**. There is no separate “VCS” curriculum registered in the current Studio catalog. If “VCS” refers to another programme, it needs its own curriculum registration rather than being typed into a CSIT Course ID.

## 9. Save, preview and publish are different

| Action | Purpose | Public? |
|---|---|---|
| Save Draft / Autosave | Save a local JSON draft on this computer. | No |
| Lesson Materials | List and reopen local drafts for this lesson. | No |
| Save Private Lesson Draft (MCQ) | Save one MCQ to the lesson as a private draft. | No |
| Save ALL as private lesson drafts | Save every parsed MCQ as a separate private item. | No |
| Save to Cloud / Save Cloud Draft | Save through the authenticated private draft workflow. | No |
| Preview in Website Renderer | Render the exact saved draft using the website UI. | No |
| Update in D1 (Admin) | Update an eligible existing managed record through the authenticated admin API. | May update the live managed record; inspect the destination first. |
| Publish / Create GitHub PR | Prepare a reviewable change. A PR is not public until merged/deployed. | Not immediately |
| MCQ student release | Currently blocked until answer checking is server-side. | Not available |

The local preview banner explicitly says the content has not been published. A successful preview does not publish anything.

## 10. Safe updates and troubleshooting

The normal website uses `web\\\\.next`; the Python Studio preview uses `web\\\\.next-python-studio-preview`. Do not manually delete either build directory while Next.js is running.

If preview fails, inspect:

```powershell
Get-Content ".\tools\python-studio\drafts\preview-server.log" -Tail 120
```

If the log says a dependency is missing, verify:

```powershell
npm ls --workspace web --depth=0
```

If Python Studio fails to launch, inspect:

```powershell
Get-Content ".\tools\python-studio\logs\startup.log" -Tail 120
```

Before updating repository code, inspect local changes:

```powershell
git status --short --branch
git fetch origin
git merge --ff-only origin/master
```

Do not use `git reset --hard`, `git clean -fd` or force-pull as routine update commands. They can destroy local drafts, media or code changes.

The Studio validates common Markdown/LaTeX errors, but it cannot invent missing academic values, units, source references or answer keys. Review all content manually before any public release.
