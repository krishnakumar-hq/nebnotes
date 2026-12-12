@echo off
setlocal
cd /d "%~dp0.."

echo.
echo NEB Notes Nepal - Unified Content Editor
echo Grades 6-12 and TU B.Sc. CSIT in one application
echo.

where py >nul 2>nul
if not errorlevel 1 (
  py -3 scripts\nebnotes_unified_content_editor.py
) else (
  python scripts\nebnotes_unified_content_editor.py
)

if errorlevel 1 (
  echo.
  echo The editor stopped. Check Python 3, Tkinter, Git and Node dependencies.
  pause
)

endlocal
