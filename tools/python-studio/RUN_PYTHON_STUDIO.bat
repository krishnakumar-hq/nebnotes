@echo off
setlocal enabledelayedexpansion

set "STUDIO_DIR=%~dp0"
if "%STUDIO_DIR:~-1%"=="\" set "STUDIO_DIR=%STUDIO_DIR:~0,-1%"
set "LOG_DIR=%STUDIO_DIR%\logs"
set "LOG_FILE=%LOG_DIR%\startup.log"
set "VENV_DIR=%STUDIO_DIR%\.venv"
set "REQ_FILE=%STUDIO_DIR%\requirements.txt"
set "STAMP_FILE=%VENV_DIR%\.deps_installed"

if not exist "%LOG_DIR%" mkdir "%LOG_DIR%"
echo [%DATE% %TIME%] Starting NEB Notes Python Studio > "%LOG_FILE%"

set "PY_CMD="
where py >nul 2>nul
if not errorlevel 1 (
  py -3 -c "import sys; assert sys.version_info >= (3, 10)" >nul 2>nul
  if not errorlevel 1 set "PY_CMD=py -3"
)
if not defined PY_CMD (
  where python >nul 2>nul
  if not errorlevel 1 (
    python -c "import sys; assert sys.version_info >= (3, 10)" >nul 2>nul
    if not errorlevel 1 set "PY_CMD=python"
  )
)

if not defined PY_CMD (
  echo [ERROR] Python 3.10 or newer was not found on PATH.
  echo [ERROR] Python 3.10+ not found >> "%LOG_FILE%"
  echo Install Python 3.10+ from https://www.python.org/downloads/ and try again.
  pause
  exit /b 1
)

if not exist "%VENV_DIR%\Scripts\python.exe" (
  echo Creating local virtual environment in .venv...
  echo Creating .venv using %PY_CMD% >> "%LOG_FILE%"
  %PY_CMD% -m venv "%VENV_DIR%" >> "%LOG_FILE%" 2>&1
  if errorlevel 1 (
    echo [ERROR] Failed to create local virtual environment. See %LOG_FILE%
    pause
    exit /b 1
  )
)

set "VENV_PY=%VENV_DIR%\Scripts\python.exe"

if not exist "%STAMP_FILE%" (
  echo Installing pinned studio dependencies...
  echo Installing requirements from %REQ_FILE% >> "%LOG_FILE%"
  "%VENV_PY%" -m pip install --disable-pip-version-check -r "%REQ_FILE%" >> "%LOG_FILE%" 2>&1
  if errorlevel 1 (
    echo [ERROR] Failed to install dependencies. See %LOG_FILE%
    pause
    exit /b 1
  )
  echo installed > "%STAMP_FILE%"
)

echo Launching NEB Notes Nepal Python Studio...
echo Launching nebnotes_studio.py >> "%LOG_FILE%"
"%VENV_PY%" "%STUDIO_DIR%\nebnotes_studio.py" >> "%LOG_FILE%" 2>&1
if errorlevel 1 (
  echo.
  echo [ERROR] NEB Notes Python Studio exited with an error.
  echo Diagnostic log: %LOG_FILE%
  type "%LOG_FILE%"
  pause
  exit /b 1
)

endlocal
