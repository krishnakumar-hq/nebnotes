@echo off
setlocal
cd /d "%~dp0.."

where py >nul 2>nul
if %errorlevel%==0 (
    py -3 scripts\nebnotes_content_editor.py
) else (
    python scripts\nebnotes_content_editor.py
)

if errorlevel 1 (
    echo.
    echo The NEB Notes Content Editor could not start or stopped with an error.
    echo Check that Python 3 with Tkinter and Git for Windows are installed.
    echo Read scripts\CONTENT_EDITOR_GUIDE.md for help.
    pause
)
endlocal
