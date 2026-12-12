@echo off
setlocal
cd /d "%~dp0.."

echo.
echo NEB Notes Nepal - Notes Only Editor
echo.
echo 1. School Grades 6-12 (one Notes & Content box)
echo 2. Bachelor's TU B.Sc. CSIT (existing CSIT content editor)
echo.
choice /C 12 /N /M "Choose 1 or 2: "
if errorlevel 2 goto BACHELOR
if errorlevel 1 goto SCHOOL
goto END

:SCHOOL
where py >nul 2>nul
if not errorlevel 1 (
  py -3 scripts\nebnotes_school_notes_editor.py
) else (
  python scripts\nebnotes_school_notes_editor.py
)
goto CHECK

:BACHELOR
where py >nul 2>nul
if not errorlevel 1 (
  py -3 scripts\nebnotes_content_editor.py
) else (
  python scripts\nebnotes_content_editor.py
)
goto CHECK

:CHECK
if errorlevel 1 (
  echo.
  echo The editor stopped with an error.
  echo Check that Python 3, Tkinter, Git and repository dependencies are installed.
  pause
)

:END
endlocal
