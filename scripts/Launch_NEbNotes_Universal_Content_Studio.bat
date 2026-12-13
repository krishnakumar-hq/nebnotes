@echo off
setlocal
cd /d "%~dp0.."
where py >nul 2>nul
if not errorlevel 1 (
  py -3 scripts\nebnotes_universal_content_studio.py
) else (
  python scripts\nebnotes_universal_content_studio.py
)
if errorlevel 1 (
  echo.
  echo NEB Notes Nepal Content Studio could not start. Read the error above.
  pause
)
endlocal
