<#
Safe push script: stages .gitignore updates, removes tracked sensitive files
from the index (without deleting local copies), commits, and pushes.

Run from the repository root in PowerShell:
  .\scripts\push_safe.ps1

This script does NOT rewrite history. If you need to purge past commits,
use BFG or git-filter-repo separately (instructions commented below).
#>

Set-StrictMode -Version Latest
$ErrorActionPreference = 'Stop'

# Work from current directory (assumes you're at repo root)

Write-Host "Starting safe push sequence..."

# Backup common env files if present
$envFiles = @('.env','backend/.env','frontend/.env')
foreach ($f in $envFiles) {
  if (Test-Path $f) {
    Copy-Item $f "$f.bak" -Force
    Write-Host "Backed up $f -> $f.bak"
  }
}

Write-Host "Staging .gitignore files..."
git add .gitignore backend/.gitignore frontend/.gitignore

# Detect tracked sensitive files to untrack
Write-Host "Scanning repository for tracked sensitive file patterns..."
$tracked = git ls-files
$patterns = @('*.env*','*.pem','*.key','*.crt','uploads/*','uploads/**')
$toRemove = @()
foreach ($pat in $patterns) {
  $toRemove += ($tracked | Where-Object { $_ -like $pat })
}
$toRemove = $toRemove | Sort-Object -Unique

if ($toRemove.Count -gt 0) {
  Write-Host "Found tracked sensitive files to remove from index:"
  $toRemove | ForEach-Object { Write-Host " - $_" }
  Write-Host "Running: git rm --cached -- <files>"
  git rm --cached -- $toRemove
  Write-Host "Committing changes..."
  git commit -m "Remove tracked sensitive files and update .gitignore"
} else {
  Write-Host "No tracked sensitive files found. Committing .gitignore updates if any."
  git commit -m "Update .gitignore" || Write-Host "Nothing to commit"
}

# Ensure remote exists, then push
try {
  $remote = git remote get-url origin 2>$null
} catch {
  $remote = $null
}
if (-not $remote) {
  Write-Host "No 'origin' remote configured. Set it with:"
  Write-Host "  git remote add origin https://github.com/<username>/<repo>.git"
  Write-Host "Then re-run this script to push."
} else {
  Write-Host "Pushing to origin..."
  git push -u origin HEAD
}

Write-Host "Done. Review repository on GitHub to confirm sensitive files are not present in the latest commit."

<# Optional: purge sensitive files from history (destructive)
# Use only if you previously pushed secrets and understand history rewrite.
# Example using BFG (external jar):
#  git clone --mirror https://github.com/<user>/<repo>.git repo.git
#  java -jar bfg.jar --delete-files '.env' repo.git
#  cd repo.git
#  git reflog expire --expire=now --all && git gc --prune=now --aggressive
#  git push --force
# Or use git-filter-repo (recommended):
#  pip install git-filter-repo
#  git clone --mirror https://github.com/<user>/<repo>.git repo.git
#  cd repo.git
#  git filter-repo --invert-paths --paths .env --refs heads
#  git push --force
#>
