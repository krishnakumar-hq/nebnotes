@echo off
setlocal
cd /d "%~dp0"
echo NEB Notes Python Studio - Export All Drafts
echo This creates one ZIP copy. It does not modify, delete, upload or publish drafts.
echo.
where py >nul 2>nul
if %errorlevel%==0 (
    py -3 export_python_studio_drafts.py %*
) else (
    where python >nul 2>nul
    if %errorlevel%==0 (
        python export_python_studio_drafts.py %*
    ) else (
        echo Python 3 was not found. Install Python 3.10 or newer and run again.
        pause
        exit /b 1
    )
)
echo.
pause
