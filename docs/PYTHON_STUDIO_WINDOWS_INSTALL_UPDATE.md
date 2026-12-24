# NEB Notes Python Studio 2.3.0 — Windows Installation and Update Guide

This guide installs the existing Python Studio into a **separate checkout**. It does not modify or reuse an existing EduAPP worktree.

**Dedicated installation directory:** `C:\Krishna\NEBNotes-Python-Studio`

**Canonical application:** `tools\python-studio\nebnotes_studio.py`

**Canonical launcher:** `tools\python-studio\RUN_PYTHON_STUDIO.bat`

These instructions apply after Python Studio 2.3.0 has been merged into `master`. The commands below are statically reviewed against the repository paths and launcher. They are not executed on the owner's personal computer.

## 1. Actual prerequisites

| Requirement | Repository evidence |
|---|---|
| Windows | Windows 10 or Windows 11 |
| Python | Python 3.10 or newer, with Tkinter |
| Git | Git for Windows, available on PATH |
| GitHub CLI | Required for GitHub PR publishing; authenticate with an account that can write to this repository |
| Node.js | Node.js 24.12.0, matching `.node-version` |
| npm | Included with Node.js; used for the website renderer and TypeScript tools |
| Python packages | `Pillow>=10.0.0,<13.0.0` and `pypdf>=4.0.0,<6.0.0`, from `tools/python-studio/requirements.txt` |
| Permissions | Write access to the dedicated install directory and the user's LocalAppData folder; administrator privileges are not normally required |

The Python Studio launcher creates its virtual environment at `tools\python-studio\.venv`, installs the requirements file when its dependency stamp is absent, and writes diagnostics to `tools\python-studio\logs\startup.log`.

The repository's `.node-version` specifies Node.js 24.12.0. The website dependencies are installed from the repository root with `npm ci --legacy-peer-deps`; this is needed for website preview and TypeScript-backed publishing features, not for the basic Tkinter editor window.

## 2. First-time installation using PowerShell

Open a normal, non-administrator PowerShell window.

### Step 1 — Check the tools

Copy and run:

```powershell
$ErrorActionPreference = 'Stop'

if (Get-Command py -ErrorAction SilentlyContinue) {
    py -3 --version
    py -3 -c "import sys, tkinter; print(sys.version); print('Tkinter Tcl:', tkinter.TclVersion); assert sys.version_info >= (3, 10)"
} elseif (Get-Command python -ErrorAction SilentlyContinue) {
    python --version
    python -c "import sys, tkinter; print(sys.version); print('Tkinter Tcl:', tkinter.TclVersion); assert sys.version_info >= (3, 10)"
} else {
    throw 'Python 3.10 or newer was not found. Install Python with the Python Launcher and Tcl/Tk support.'
}

git --version
gh --version
node --version
npm --version
```

Confirm Node.js reports `v24.12.0`. Confirm Git, GitHub CLI, Node.js and npm all run. The Python command also checks that Tkinter can be imported.

### Step 2 — Clone into the dedicated installation directory

Do not clone into `C:\Krishna\EduAPP`, `C:\Krishna\EduAPP-cloud-studio-integration`, or another existing worktree.

```powershell
$InstallRoot = 'C:\Krishna\NEBNotes-Python-Studio'

if (Test-Path -LiteralPath $InstallRoot) {
    throw "The destination already exists: $InstallRoot. Do not overwrite it. Choose a new empty installation directory or inspect the existing directory first."
}

New-Item -ItemType Directory -Path (Split-Path -Parent $InstallRoot) -Force | Out-Null
git clone --branch master --single-branch https://github.com/krishnakumar-hq/nebnotes.git $InstallRoot
if ($LASTEXITCODE -ne 0) { throw 'Git clone failed.' }

Set-Location $InstallRoot
git status --short --branch
```

This clones the public repository's `master` branch. It does not copy, modify or overwrite any existing local checkout.

### Step 3 — Create the Python environment and install the actual dependencies

```powershell
$StudioDir = Join-Path $InstallRoot 'tools\python-studio'
$VenvDir = Join-Path $StudioDir '.venv'
$StudioPython = Join-Path $VenvDir 'Scripts\python.exe'

py -3 -m venv $VenvDir
if ($LASTEXITCODE -ne 0) { throw 'Could not create the Python Studio virtual environment.' }

& $StudioPython -m pip install --upgrade pip
if ($LASTEXITCODE -ne 0) { throw 'Could not update pip in the Studio virtual environment.' }

& $StudioPython -m pip install --disable-pip-version-check -r (Join-Path $StudioDir 'requirements.txt')
if ($LASTEXITCODE -ne 0) { throw 'Python Studio dependency installation failed.' }

& $StudioPython -c "import PIL, pypdf, tkinter; print('Python Studio dependencies and Tkinter are available.')"
if ($LASTEXITCODE -ne 0) { throw 'A required Python package or Tkinter is unavailable.' }
```

The dependencies are read from the checked-in requirements file. Do not install unrelated global packages or upgrade the Python interpreter as part of this Studio update.

### Step 4 — Install the website preview and TypeScript dependencies

```powershell
Set-Location $InstallRoot

$ExpectedNodeVersion = (Get-Content -LiteralPath '.node-version' -Raw).Trim()
$ActualNodeVersion = (node --version).Trim().TrimStart('v')

if ($ActualNodeVersion -ne $ExpectedNodeVersion) {
    throw "This repository expects Node.js $ExpectedNodeVersion, but the active version is $ActualNodeVersion. Select/install the repository's Node version before continuing."
}

npm ci --legacy-peer-deps
if ($LASTEXITCODE -ne 0) { throw 'npm dependency installation failed.' }

npm ls --workspace web --depth=0
if ($LASTEXITCODE -ne 0) { throw 'The web workspace dependency check failed.' }
```

Do not run `npm ci` every time you open Python Studio. Re-run it after a package-lock or Node-version change, or when the installation is damaged.

### Step 5 — Authenticate GitHub CLI for content PR publishing

```powershell
gh auth login
if ($LASTEXITCODE -ne 0) { throw 'GitHub CLI authentication did not complete.' }

gh auth status
gh repo view krishnakumar-hq/nebnotes
```

Use the GitHub account that has repository write access. GitHub CLI authentication is used for authorized content pull-request publishing. Never paste a token into a source file, draft, issue, pull request, screenshot or chat.

**Cloud-draft warning:** the repository is public. The Studio checks repository visibility and blocks its GitHub cloud-draft feature while the repository is public. A branch in a public repository is publicly readable. Keep unpublished work in the local draft folder; do not try to store it on `python-studio-drafts`.

### Step 6 — Verify the release and launch the canonical application

```powershell
Set-Location $InstallRoot

$Version = (Get-Content -LiteralPath '.\tools\python-studio\VERSION' -Raw).Trim()
"Installed Python Studio version: $Version"
if ($Version -ne '2.3.0') {
    throw "Expected Python Studio 2.3.0, but the checkout reports $Version. Confirm that the 2.3.0 release is present on master."
}

& (Join-Path $StudioDir 'RUN_PYTHON_STUDIO.bat')
```

The launcher must be `tools\python-studio\RUN_PYTHON_STUDIO.bat`. Do not use a legacy editor launcher from another folder.

After closing the app, inspect its startup log if necessary:

```powershell
Get-Content -LiteralPath (Join-Path $StudioDir 'logs\startup.log') -Tail 100
```

## 3. Updating an existing dedicated installation

Use these steps only for the separate `C:\Krishna\NEBNotes-Python-Studio` installation. Do not run them against `C:\Krishna\EduAPP` or another preservation worktree.

### Step 1 — Set paths and back up every known draft location

```powershell
$ErrorActionPreference = 'Stop'
$InstallRoot = 'C:\Krishna\NEBNotes-Python-Studio'
$StudioDir = Join-Path $InstallRoot 'tools\python-studio'
$VenvDir = Join-Path $StudioDir '.venv'
$StudioPython = Join-Path $VenvDir 'Scripts\python.exe'
$Stamp = Get-Date -Format 'yyyyMMdd-HHmmss'
$BackupRoot = Join-Path $env:USERPROFILE ("NEBNotes-Python-Studio-Backups\$Stamp")
$DraftBackupRoot = Join-Path $BackupRoot 'DraftFolders'

if (-not (Test-Path -LiteralPath (Join-Path $InstallRoot '.git'))) {
    throw "This is not a Git checkout: $InstallRoot"
}

New-Item -ItemType Directory -Path $DraftBackupRoot -Force | Out-Null

$DraftSources = [ordered]@{
    'LocalAppData-Drafts' = Join-Path $env:LOCALAPPDATA 'NEBNotesNepal\ContentStudio\Drafts'
    'Legacy-Editor-Drafts' = Join-Path $env:USERPROFILE '.nebnotes-content-editor\drafts'
    'Repository-Local-Drafts' = Join-Path $StudioDir 'drafts'
}

foreach ($Entry in $DraftSources.GetEnumerator()) {
    if (Test-Path -LiteralPath $Entry.Value) {
        Copy-Item -LiteralPath $Entry.Value -Destination (Join-Path $DraftBackupRoot $Entry.Key) -Recurse
    }
}

$PreviousHead = (git -C $InstallRoot rev-parse HEAD).Trim()
if ($LASTEXITCODE -ne 0 -or -not $PreviousHead) { throw 'Could not record the current Git commit.' }
Set-Content -LiteralPath (Join-Path $BackupRoot 'previous-head.txt') -Value $PreviousHead -NoNewline

"Draft backup: $DraftBackupRoot"
"Previous application commit: $PreviousHead"
```

The backups are outside the repository. Keep this backup folder until the updated application and drafts have been checked.

### Step 2 — Check the checkout before updating

```powershell
$Origin = (git -C $InstallRoot remote get-url origin).Trim()
if ($Origin -notmatch 'github\.com[:/]krishnakumar-hq/nebnotes(\.git)?$') {
    throw "Unexpected Git origin: $Origin. Stop; this is not the expected repository."
}

$Branch = (git -C $InstallRoot branch --show-current).Trim()
if ($Branch -ne 'master') {
    throw "Expected the dedicated installation to be on master, not '$Branch'. Do not switch branches automatically."
}

$Status = git -C $InstallRoot status --porcelain
if ($LASTEXITCODE -ne 0) { throw 'Could not read Git status.' }
if ($Status) {
    git -C $InstallRoot status --short --branch
    throw 'Local tracked or untracked changes exist. Stop here. Preserve or review them before updating; do not reset, clean, or overwrite them.'
}
```

If local changes exist, do not continue with the update block. Make a separate backup of the changed files and have the changes reviewed or committed on a separate branch. Do not discard them to make the update work.

### Step 3 — Fetch and fast-forward only

```powershell
git -C $InstallRoot fetch origin master
if ($LASTEXITCODE -ne 0) { throw 'Git fetch failed. The current application files were not updated.' }

git -C $InstallRoot merge --ff-only origin/master
if ($LASTEXITCODE -ne 0) {
    throw 'Fast-forward update was refused. Keep the current installation and inspect the Git history; do not force the update.'
}

$ChangedFiles = git -C $InstallRoot diff --name-only $PreviousHead HEAD
if ($LASTEXITCODE -ne 0) { throw 'Could not identify the files changed by the update.' }
```

This is a fast-forward update. It does not force a branch move, reset a worktree, delete untracked files or rewrite Git history.

### Step 4 — Refresh dependencies only from the checked-in manifests

```powershell
if (-not (Test-Path -LiteralPath $StudioPython)) {
    py -3 -m venv $VenvDir
    if ($LASTEXITCODE -ne 0) { throw 'Could not recreate the Studio virtual environment.' }
}

& $StudioPython -m pip install --disable-pip-version-check -r (Join-Path $StudioDir 'requirements.txt')
if ($LASTEXITCODE -ne 0) { throw 'Python Studio dependency update failed.' }

if (($ChangedFiles -contains 'package-lock.json') -or ($ChangedFiles -contains '.node-version')) {
    Set-Location $InstallRoot
    npm ci --legacy-peer-deps
    if ($LASTEXITCODE -ne 0) { throw 'Website/preview dependency update failed.' }
}
```

The Python requirements are read from `tools\python-studio\requirements.txt`. Website dependencies are reinstalled only when the repository lockfile or Node-version file changed.

### Step 5 — Verify and launch

```powershell
$Version = (Get-Content -LiteralPath (Join-Path $StudioDir 'VERSION') -Raw).Trim()
"Python Studio version after update: $Version"
if ([version]$Version -lt [version]'2.3.0') {
    throw "The checkout is older than Python Studio 2.3.0: $Version"
}

& (Join-Path $StudioDir 'RUN_PYTHON_STUDIO.bat')
```

After launching, check the Studio's displayed version and verify that the expected lessons and drafts are present before deleting or moving any backup. Keep all backups until the update is confirmed.

## 4. Draft protection, migration and restore

The default local draft folder is:

```text
%LOCALAPPDATA%\NEBNotesNepal\ContentStudio\Drafts
```

The application also recognizes these pre-2.3 locations for copy-only migration:

- `%USERPROFILE%\.nebnotes-content-editor\drafts\`
- `tools\python-studio\drafts\` in the dedicated repository checkout.

On launch, the Studio copies files into the active LocalAppData folder. It never deletes the source directories. Identical destination files are skipped. If a filename already exists with different content, the older file is copied under `Legacy Imports\<source-folder>\` rather than replacing the active file.

You can back up the new draft folder manually:

```powershell
$Drafts = Join-Path $env:LOCALAPPDATA 'NEBNotesNepal\ContentStudio\Drafts'
$Backup = Join-Path $env:USERPROFILE ('NEBNotes-Drafts-Backup-' + (Get-Date -Format 'yyyyMMdd-HHmmss'))

if (Test-Path -LiteralPath $Drafts) {
    Copy-Item -LiteralPath $Drafts -Destination $Backup -Recurse
    "Draft backup created at: $Backup"
} else {
    'No LocalAppData draft folder exists yet.'
}
```

To restore into a missing draft location, close Python Studio first:

```powershell
$BackupDrafts = 'C:\Path\To\Your\Backup\Drafts'
$RestoreTarget = Join-Path $env:LOCALAPPDATA 'NEBNotesNepal\ContentStudio\Drafts'

if (Test-Path -LiteralPath $RestoreTarget) {
    throw "The restore target already exists. Do not overwrite it; restore to a separate folder and compare the files first."
}
Copy-Item -LiteralPath $BackupDrafts -Destination $RestoreTarget -Recurse
```

Replace `C:\Path\To\Your\Backup\Drafts` with the actual backup folder. Never delete the original backup after restoring until the Studio has opened and the restored drafts have been checked.

**Cloud drafts:** the repository is public, so GitHub cloud-draft storage is blocked by the application's private-repository check. Do not store unpublished work on any branch of this public repository. GitHub content publishing uses reviewed pull requests and is a separate action from saving a local draft.

## 5. Troubleshooting

### Python is not found

```powershell
Get-Command py, python -ErrorAction SilentlyContinue
py -0p
python --version
```

Install Python 3.10 or newer with the Windows Python Launcher and Tk support. Reopen PowerShell after changing PATH.

### Git or GitHub CLI is not found

```powershell
Get-Command git, gh -ErrorAction SilentlyContinue
git --version
gh --version
gh auth status
```

Install Git for Windows or GitHub CLI, reopen PowerShell, and authenticate with `gh auth login`. Do not paste a credential into a script or configuration file.

### Python package is missing

```powershell
$StudioDir = 'C:\Krishna\NEBNotes-Python-Studio\tools\python-studio'
$StudioPython = Join-Path $StudioDir '.venv\Scripts\python.exe'

& $StudioPython -m pip install --disable-pip-version-check -r (Join-Path $StudioDir 'requirements.txt')
& $StudioPython -m pip check
```

Use the Studio virtual environment's Python, not a different global interpreter.

### Tkinter is unavailable

```powershell
py -3 -c "import tkinter; print('Tkinter Tcl:', tkinter.TclVersion)"
```

Repair/reinstall the selected Python installation with Tcl/Tk support. Do not install a random third-party Tkinter package.

### Application startup error

```powershell
Get-Content -LiteralPath 'C:\Krishna\NEBNotes-Python-Studio\tools\python-studio\logs\startup.log' -Tail 150
```

Check that the launcher path and repository checkout are correct. Preserve the log before making any code or configuration change.

### Permission or draft-save error

```powershell
$Drafts = Join-Path $env:LOCALAPPDATA 'NEBNotesNepal\ContentStudio\Drafts'
Test-Path (Split-Path -Parent $Drafts)
New-Item -ItemType Directory -Path $Drafts -Force
Get-Acl -LiteralPath (Split-Path -Parent $Drafts)
```

Use a user-writable directory. Do not run as administrator as a routine workaround. Back up existing drafts before changing folder permissions or selecting another draft directory.

### Network or GitHub error

```powershell
Test-NetConnection github.com -Port 443
Test-NetConnection api.github.com -Port 443
gh auth status
git -C 'C:\Krishna\NEBNotes-Python-Studio' remote -v
```

A failed network request does not mean that a local draft was published. Keep the draft and retry only after the network/authentication problem is understood.

### Import or validation error

Check the complete error shown by Python Studio. For a JSON file, validate the syntax without changing the source:

```powershell
Get-Content -LiteralPath 'C:\Path\To\Import.json' -Raw | ConvertFrom-Json | Out-Null
```

Review the import preview's create/update/skip/reject summary before applying a batch. Do not overwrite a conflicting content ID.

### Publishing failed

```powershell
gh auth status
git -C 'C:\Krishna\NEBNotes-Python-Studio' status --short --branch
git -C 'C:\Krishna\NEBNotes-Python-Studio' remote get-url origin
```

A local save or successful preview is not publication. Publishing must return a content PR or the existing authorized API's verified result. If the server rejects the action, keep the draft and report the exact error; do not bypass access checks.

### Media is missing or rejected

Verify that the attachment still exists, the file type is supported, and the validation message identifies no size/format issue. Repository-backed static media paths must remain under the expected public content folders. Do not rename or delete original source media as a troubleshooting step.

### LaTeX does not render

Keep the original Markdown/LaTeX source. Check delimiters (`$...$`, `$$...$$`, `\\(...\\)`, `\\[...\\]`) and use the website renderer preview to identify the failing block. Not every third-party LaTeX package or custom macro is guaranteed to be supported.

## 6. Recovery and rollback

The update procedure stores the previous Git commit in:

```text
%USERPROFILE%\NEBNotes-Python-Studio-Backups\<timestamp>\previous-head.txt
```

To run the previous code without resetting or rewriting the current branch, create a separate rollback branch from that recorded commit:

```powershell
$InstallRoot = 'C:\Krishna\NEBNotes-Python-Studio'
$BackupRoot = 'C:\Path\To\NEBNotes-Python-Studio-Backups\<timestamp>'
$PreviousHead = (Get-Content -LiteralPath (Join-Path $BackupRoot 'previous-head.txt') -Raw).Trim()
$RollbackBranch = 'rollback/python-studio-' + (Get-Date -Format 'yyyyMMdd-HHmmss')

if (-not $PreviousHead) { throw 'The previous commit SHA is missing.' }
git -C $InstallRoot switch -c $RollbackBranch $PreviousHead
if ($LASTEXITCODE -ne 0) { throw 'Could not create the rollback branch.' }

Get-Content -LiteralPath (Join-Path $InstallRoot 'tools\python-studio\VERSION')
```

This creates a new local branch; it does not force-reset or delete `master`. To return to the updated checkout later, close the application, confirm the worktree is clean, and run `git switch master`.

Drafts are stored outside Git in LocalAppData and are backed up separately. A code rollback does not delete those drafts. Restore draft files only after closing the Studio, and never overwrite a non-empty draft folder without comparing it first.

## 7. Verification boundaries

- The repository's CI runs the Python Studio unit tests on Ubuntu.
- The dedicated Windows GitHub Actions job validates Python syntax, runs the Python Studio test suite on Windows, checks the canonical launcher/version metadata, and verifies that Tkinter imports.
- PowerShell commands in this document are reviewed against the current repository structure. They are not run on the owner's personal computer.
- A successful CI run does not prove a visual Tkinter interaction, production API write, successful live media upload, content publication, or public-site deployment. Those operations require their own explicit verification.
