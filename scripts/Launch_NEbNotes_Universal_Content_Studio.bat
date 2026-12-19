@echo off
setlocal

rem Compatibility shortcut: always use the canonical application and preview server.
set "REPO_ROOT=%~dp0.."
call "%REPO_ROOT%\tools\python-studio\RUN_PYTHON_STUDIO.bat"
if errorlevel 1 (
  echo.
  echo NEB Notes Nepal Universal Content Studio could not start.
  echo Check tools\python-studio\logs\startup.log.
  pause
)

endlocal
