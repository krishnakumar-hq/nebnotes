@echo off
setlocal EnableExtensions EnableDelayedExpansion

rem Safe updater/launcher for NEB Notes Python Studio.
rem It updates only this checkout from origin/master and stops on local changes.

for %%I in ("%~dp0..\..") do set "ROOT=%%~fI"
set "STUDIO_DIR=%ROOT%\tools\python-studio"

if not exist "%ROOT%\.git" (
  echo [ERROR] This folder is not inside the NEB Notes Git repository.
  echo Expected repository root: %ROOT%
  pause
  exit /b 1
)

set "REMOTE="
for /f "delims=" %%R in ('git -C "%ROOT%" remote get-url origin 2^>nul') do set "REMOTE=%%R"
echo(!REMOTE!| findstr /I /C:"github.com/krishnakumar-hq/nebnotes" /C:"github.com:krishnakumar-hq/nebnotes" >nul
if errorlevel 1 (
  echo [ERROR] Git origin is not krishnakumar-hq/nebnotes.
  echo Detected: !REMOTE!
  pause
  exit /b 1
)

for /f "delims=" %%S in ('git -C "%ROOT%" status --porcelain') do (
  echo [STOP] Local changes detected. Nothing was overwritten.
  echo Save or commit your changes first, then run this updater again.
  git -C "%ROOT%" status --short
  pause
  exit /b 1
)

echo Fetching the latest Python Studio from GitHub master...
git -C "%ROOT%" fetch origin master
if errorlevel 1 (
  echo [ERROR] Git fetch failed. Your current Studio files were not changed.
  pause
  exit /b 1
)

for /f "delims=" %%B in ('git -C "%ROOT%" branch --show-current') do set "CURRENT_BRANCH=%%B"
if /I not "!CURRENT_BRANCH!"=="master" (
  git -C "%ROOT%" show-ref --verify --quiet refs/heads/master
  if errorlevel 1 (
    git -C "%ROOT%" switch --track -c master origin/master
  ) else (
    git -C "%ROOT%" switch master
  )
  if errorlevel 1 (
    echo [ERROR] Could not safely switch to master. No reset was performed.
    pause
    exit /b 1
  )
)

git -C "%ROOT%" merge --ff-only origin/master
if errorlevel 1 (
  echo [ERROR] Safe fast-forward update failed. Nothing was force-overwritten.
  pause
  exit /b 1
)

if not exist "%STUDIO_DIR%\VERSION" (
  echo [ERROR] Python Studio VERSION file was not found.
  pause
  exit /b 1
)
set /p STUDIO_VERSION=<"%STUDIO_DIR%\VERSION"
echo Python Studio version: !STUDIO_VERSION!
echo Starting NEB Notes Python Studio...
call "%STUDIO_DIR%\RUN_PYTHON_STUDIO.bat"
exit /b %ERRORLEVEL%
