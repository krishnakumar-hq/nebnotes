# Python Studio Feature Catalog

**Canonical Location:** `C:\Krishna\EduAPP\tools\python-studio`  
**Primary Entry Point:** `C:\Krishna\EduAPP\tools\python-studio\nebnotes_studio.py`  
**One-Click Launcher:** `C:\Krishna\EduAPP\tools\python-studio\RUN_PYTHON_STUDIO.bat`

## Implemented Features

1. **Curriculum & Syllabus Browser** (`ContentStudio._change_grade`, `_change_subject`, `_change_semester`)
   - Dynamically loads Grade 6–12 subjects/chapters via `scripts/generate_notes_editor_catalog.ts` and TU B.Sc. CSIT Semesters 1–8 courses/units from `shared/data/bachelors/csitCoursesSem*.ts`.
2. **Content Type Adapters** (`CONTENT_TYPES`, `build_school_record`, `build_platform_record`, `build_bachelor_record`)
   - Supports Chapter notes, Short/long answers, Numerical/derivation, Important questions, Assignments with solutions, Model question papers, Bachelor course resources, Notices, Examination results, Academic calendar events, and MCQ (draft-only security gate).
3. **Markdown + LaTeX Authoring & Starter Templates** (`_insert_template_dialog`, `normalize_math_markdown`)
   - Formatting toolbar (H2, Bold, Italic, Equation, Table, Code, Bullets, Numbered) plus **Templates…** dialog loading 29 Markdown templates from `tools/python-studio/templates/`.
   - Preserves code fences while normalizing inline/block LaTeX expressions.
4. **Media & Attachment Validation** (`validate_image`, `validate_pdf`, `validate_powerpoint`, `validate_word_document`, `validate_video`, `_open_media_library`)
   - Supports PNG, JPG, JPEG, WebP, GIF, SVG (sanitized), MP4, WebM, PDF, PPTX, DOCX/DOC/DOCM, and YouTube/Vimeo URLs.
5. **B.S. ↔ A.D. Date Converter** (`convert_repository_date`)
   - Calls `scripts/nebnotes_editor_date.ts` (`nepdate-core`) for accurate Nepali/Gregorian date conversion.
6. **Private Local Drafts & Recovery** (`DraftLibrary`, `resolve_draft_root`, `_open_settings`)
   - Atomic JSON saves, recovery snapshots, search/open/duplicate/delete in Draft Library.
   - Defaults to `tools/python-studio/drafts` and lets the user manually choose any drafts folder in **Settings → Select Drafts Folder…**.
7. **Live Local Website Preview** (`ContentStudio._preview`)
   - Renders content through the local Next.js preview route using `MathRenderer`.
8. **Package Export & Admin Panel Import Bundle** (`_export_package`, `build_admin_panel_payload`, `build_admin_import_instructions`)
   - Exports `nebnotes-academic-package` v2 ZIP (with `manifest.json`, `assets/`, `admin-panel-import.json`, and `ADMIN_IMPORT_INSTRUCTIONS.txt`) or JSON manifest.
9. **Isolated GitHub Branch & PR Publishing** (`publish_draft`)
   - Uses a temporary detached worktree to create a content branch and open a Pull Request against `master`. Never pushes directly to `master`, never force-pushes, and never deploys production automatically.
