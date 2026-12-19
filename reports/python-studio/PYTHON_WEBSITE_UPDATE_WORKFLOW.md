# Python Website Update Workflow — NEB Notes Nepal

There are **two separate workflows** for updating NEB Notes Nepal (`https://nebnotes.pages.dev`). Keep them separate.

---

## Workflow A: Publishing Educational Content (Admin Panel)

Use this workflow to publish notes, questions, important questions, assignments, resources, notices, and results without changing website source code.

1. **Author & Validate in Python Studio:**
   - Open `C:\Krishna\EduAPP\tools\python-studio\RUN_PYTHON_STUDIO.bat`.
   - Select the exact Grade, Subject, and Chapter (or Notice/Result).
   - Write your content, attach supported media, and click **Preview in website renderer** to check formatting.
2. **Export Admin Panel Package:**
   - Click **Export Package…** and save as a `.zip` file (e.g., `my-lesson-package.zip`).
   - Extract the `.zip` file and open `ADMIN_IMPORT_INSTRUCTIONS.txt` and `admin-panel-import.json`.
3. **Publish via the Authenticated Admin Panel:**
   - Open `https://nebnotes.pages.dev/admin` in your browser and sign in with your verified administrator account.
   - Open **School Content Library** (`SchoolContentManager`).
   - Click **New draft**.
   - Match the exact fields from `admin-panel-import.json`:
     - **Category (`contentType`)**: `note`, `question`, `important_question`, `assignment`, `resource`, `notice`, or `result`.
     - **Destination type (`destinationType`)**: `chapter`, `subject`, `notices`, or `results`.
     - **Exact public destination (`destinationId`)**: exact chapter/subject ID or `notice-board` / `results-board`.
     - **Title** (max 200 chars), **Summary** (max 800 chars), **Content** (max 80,000 chars).
   - Click **Preview** in the Admin Panel, then **Save draft** or **Publish to selected route** (requires admin re-authentication).
4. **Verify Live Update:**
   - Click **Open public destination** in the Admin Panel to confirm the published item renders cleanly on `https://nebnotes.pages.dev`.

---

## Workflow B: Website Source-Code & Static Registry Updates (GitHub PR)

Use this workflow only for code changes or repository-backed static/JSON registries.

1. **From Python Studio (for static registries):**
   - Click **Publish · Create GitHub PR**. The Studio creates a dedicated branch and Pull Request against `master` on `krishnakumar-hq/nebnotes`.
   - Review the PR and Cloudflare Pages preview deployment on GitHub before merging.
2. **Manual Git Workflow (for code updates):**
   - Work on a feature branch in `C:\Krishna\EduAPP`, never directly on `master`.
   - Run `npm run test:security` and `npm run build` before pushing.
   - Open a Pull Request on `https://github.com/krishnakumar-hq/nebnotes` and merge only after checks pass.
