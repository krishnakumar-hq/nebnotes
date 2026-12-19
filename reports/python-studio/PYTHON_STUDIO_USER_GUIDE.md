# NEB Notes Nepal — Python Studio User Guide

## 1. How to Open Python Studio

1. Open File Explorer and go to:
   `C:\Krishna\EduAPP\tools\python-studio`
2. Double-click:
   `RUN_PYTHON_STUDIO.bat`
3. On the first run, the launcher automatically checks Python 3.10+, creates `.venv`, installs `Pillow`, and opens **NEB Notes Nepal — Universal Content Studio**.
4. If an error occurs, the window stays open and saves details to:
   `C:\Krishna\EduAPP\tools\python-studio\logs\startup.log`

## 2. How to Create and Edit Content

1. **Choose Location (Section 1):**
   - Select **Programme**: `School Grades 6–12` or `TU B.Sc. CSIT`.
   - Choose **Grade / Subject / Chapter** (or **Semester / Course / Unit**).
   - Optionally enter a **Topic / Subtopic**.
2. **Choose Content Type:**
   - Select `Chapter notes`, `Numerical / derivation`, `Short / long answer`, `Important question`, `Assignment with solution`, `Model question paper`, `Bachelor course resource`, `Notice / announcement`, `Examination result information`, or `Academic calendar event`.
3. **Fill Content Information (Section 2):**
   - Enter **Title**, **Summary**, and (if applicable) **Question / prompt**.
4. **Write Content (Section 3):**
   - Write in Markdown + LaTeX in the main editor.
   - Click **Templates…** to insert a starter structure (e.g., `school-notes`, `school-numerical`).
   - Use the **Insert at text cursor** buttons to attach Images/GIFs, Videos, PDFs, PowerPoint decks, or Word documents.

## 3. Saving and Managing Drafts

- Click **Save Draft** to save privately to your active drafts folder.
- Click **Draft Library…** (or **Drafts** in the left sidebar) to search, reopen, duplicate, or delete drafts.
- **Using an existing drafts folder:** Click **Settings** in the left sidebar → **Select Drafts Folder…** and browse to your existing drafts folder (such as `%LOCALAPPDATA%\NEBNotesNepal\ContentStudio\Drafts`) when you are ready.

## 4. Validating, Previewing, and Exporting

- **Preview:** Click **Preview in website renderer** to view formatted text, equations, and embedded media.
- **Export:** Click **Export Package…** and save a `.zip` package.
  - Inside the `.zip`, you get `manifest.json`, `assets/`, `admin-panel-import.json` (formatted for the website Admin Panel), and `ADMIN_IMPORT_INSTRUCTIONS.txt`.
- **Import & Publish via Website Admin Panel:** See `PYTHON_WEBSITE_UPDATE_WORKFLOW.md` for exact step-by-step instructions.

## 5. Limitations

- **MCQ Publishing:** Blocked in the Studio while client-side quiz data carries answer keys; MCQs can be saved as private drafts only.
- **No AI Content Generation:** All educational content is authored manually.
- **No Direct Database Writes:** The Studio never writes directly to Cloudflare D1 or Firebase.
