# Python Candidate Comparison — NEB Notes Nepal

## Scope & Methodology

Seven authorized project locations under `C:\Krishna\EduAPP` were inspected independently using file enumeration, SHA-256 hashing, source AST inspection, Git history inspection, and unit test execution:

1. `C:\Krishna\EduAPP` (canonical root, `codex/website-audit-repair` @ `cd148fa`)
2. `C:\Krishna\EduAPP\EduAPP-worktrees` (8 worktree checkouts)
3. `C:\Krishna\EduAPP\EduAPP_UNIVERSAL_CONTENT_STUDIO` (`feature/universal-content-studio-20261212-181956` @ `dbe37c8`)
4. `C:\Krishna\EduAPP\EduAPP_SAFETY_BACKUP_20261212_181147` (`master` @ `b21472b`)
5. `C:\Krishna\EduAPP\EduAPP-chem-preview-20261029-095821` (`codex/chemistry-unit6-routing` @ `e0e48ba`, 0 Python Studio files)
6. `C:\Krishna\EduAPP\NEBNotesStudioRun-Fresh` (`fix/studio-ordered-media-audience-2026-12-13` @ `3752069`)
7. `C:\Krishna\EduAPP\NEBNotesStudioV2` (worktree of `NEBNotesStudioRun-Fresh`)

Additional nested folders inside `EduAPP` were also inspected: `scripts/`, `studio-files/`, and `NEBNotes_Content_Editor_Development_Setup/`.

Protected locations (`C:\Krishna\Programming`, `C:\Krishna\Tech`, and `%LOCALAPPDATA%\NEBNotesNepal\ContentStudio\Drafts`) were not accessed.

## Admin 1 & ChatGPT History Status

- No files named `Admin 1`, `Admin1`, or `Admin-1`, and no exported ChatGPT conversation archives, were found inside any of the seven authorized locations.

## Candidates Evaluated

| Candidate | Entry Point | Size / Hash (SHA-256 prefix) | Interface | Tests |
|---|---|---|---|---|
| **NEBNotesStudioV2** (Winner) | `NEBNotesStudioV2/scripts/nebnotes_universal_content_studio.py` | 201,173 B (`1205E4958D23`) | Tkinter Desktop GUI | 87/87 passed (1.05s) |
| **EduAPP-worktrees (pr63-admin-studio / supreme-waddle)** | `scripts/nebnotes_universal_content_studio.py` | 169,320 B (`0D346C9EFF91`) | Tkinter Desktop GUI | Earlier snapshot |
| **NEBNotesStudioRun-Fresh** | `scripts/nebnotes_universal_content_studio.py` | 166,901 B (`4D2AD7E518B6`) | Tkinter Desktop GUI | Earlier snapshot |
| **content_studio CLI Publisher** (`scripts/`, `EduAPP_UNIVERSAL_CONTENT_STUDIO`, `SAFETY_BACKUP`) | `scripts/nebnotes_universal_content_publisher.py` + `scripts/content_studio/` | 35,705 B (`571D5E1D6CB0`) + 9 modules + 29 templates | CLI only | 17/18 passed (1 Windows `tzdata` error) |
| **studio-files** | `studio-files/scripts/nebnotes_universal_content_studio.py` | 98,911 B (`1F779F47C87A`) | Tkinter Desktop GUI | Early prototype |
| **Legacy Editors** (`nebnotes_unified_content_editor.py`, `nebnotes_content_editor.py`, `nebnotes_school_notes_editor.py`) | `scripts/nebnotes_*_editor.py` | 24 KB – 48 KB | Older Tkinter GUIs | Superseded |

## Weighted Scoring Matrix

| Criterion | Weight | NEBNotesStudioV2 | pr63-admin-studio | Run-Fresh | content_studio CLI | studio-files | Legacy Editors |
|---|---:|---:|---:|---:|---:|---:|---:|
| NEB Notes website management usefulness | 20 | 20 | 18 | 17 | 16 | 13 | 10 |
| Feature completeness | 15 | 14 | 12 | 12 | 11 | 9 | 6 |
| Architecture and maintainability | 15 | 12 | 11 | 11 | 14 | 9 | 7 |
| Stability, tests and reliability | 15 | 15 | 13 | 13 | 12 | 9 | 6 |
| Professional interface design | 10 | 9 | 8 | 8 | 3 | 6 | 5 |
| Security and user-data preservation | 10 | 10 | 9 | 9 | 9 | 7 | 6 |
| Performance on Windows | 5 | 5 | 5 | 5 | 4 | 4 | 4 |
| Documentation and ease of use | 10 | 8 | 6 | 6 | 7 | 5 | 5 |
| **Total** | **100** | **93** | **82** | **81** | **76** | **62** | **49** |

## Selection Decision

- **Foundation Selected:** `NEBNotesStudioV2` (`nebnotes_universal_content_studio.py`), consolidated into `C:\Krishna\EduAPP\tools\python-studio\nebnotes_studio.py`.
- **Unique Features Merged:**
  - 29 Markdown starter templates from `scripts/content_studio/templates/` into `tools/python-studio/templates/`.
  - `SchoolContentManager` (`/api/admin/site-content`) export payload (`admin-panel-import.json`) and `ADMIN_IMPORT_INSTRUCTIONS.txt` bundled inside exported packages.
  - User-selectable local drafts folder in Settings (`Select Drafts Folder…`), keeping `%LOCALAPPDATA%\NEBNotesNepal\ContentStudio\Drafts` untouched until explicitly chosen by the user.
  - One-click Windows launcher `RUN_PYTHON_STUDIO.bat` with automatic `.venv` creation, pinned `requirements.txt`, and `logs/startup.log`.
