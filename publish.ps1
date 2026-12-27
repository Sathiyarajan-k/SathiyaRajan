
param(
    [string]$Message = "Update portfolio"
)

$ErrorActionPreference = "Stop"

Write-Host "`nChecking Git changes..." -ForegroundColor Cyan

git status --short
if ($LASTEXITCODE -ne 0) { throw "Git status failed." }

$changes = git status --porcelain

if (-not $changes) {
    Write-Host "No changes to publish!" -ForegroundColor Yellow
    exit 0
}

git add .
if ($LASTEXITCODE -ne 0) { throw "Git add failed." }

git commit -m $Message
if ($LASTEXITCODE -ne 0) { throw "Commit failed." }

git push origin main
if ($LASTEXITCODE -ne 0) { throw "Push failed." }

Write-Host "`nPortfolio successfully pushed!" -ForegroundColor Green
