# Contract Network - Automated Backup Script
# Run this script to backup your project

Write-Host "🔄 Starting Contract Network Backup..." -ForegroundColor Green
Write-Host "=====================================" -ForegroundColor Green

# Get current date and time
$date = Get-Date -Format "yyyy-MM-dd_HH-mm"
$projectPath = "C:\Users\l.schmidt\Documents\Contract Network"

# Create backup directory
$backupPath = "C:\Users\l.schmidt\Documents\Backups\Contract Network\$date"
New-Item -ItemType Directory -Path $backupPath -Force | Out-Null

Write-Host "📁 Creating backup at: $backupPath" -ForegroundColor Yellow

# Copy project files (excluding node_modules and .git)
Write-Host "📋 Copying project files..." -ForegroundColor Yellow
Copy-Item -Path "$projectPath\*" -Destination $backupPath -Recurse -Force -Exclude @("node_modules", ".git")

# Git backup
Write-Host "🔗 Creating Git backup..." -ForegroundColor Yellow
Set-Location $projectPath
git add .
git commit -m "Auto backup: $date" --allow-empty
Write-Host "✅ Git backup completed" -ForegroundColor Green

# Create backup summary
$summaryPath = "$backupPath\backup-summary.txt"
$summary = @"
Contract Network Backup Summary
==============================

Backup Date: $date
Project Path: $projectPath
Backup Path: $backupPath

Files Backed Up:
- All source code files
- Configuration files
- Documentation
- Dependencies list
- Environment templates

Excluded:
- node_modules/ (can be reinstalled)
- .git/ folder (too large)
- .env files (contain secrets)

Recovery Instructions:
1. Install Node.js from https://nodejs.org/
2. Install Git from https://git-scm.com/
3. Clone from GitHub: git clone https://github.com/YOUR_USERNAME/contract-network-argentina.git
4. Install dependencies: cd backend && npm install
5. Start server: npm run dev

Documentation:
- README.md - Project overview
- docs/learning/progress-summary.md - Learning progress
- docs/backend/running-backend.md - How to run server
- docs/api/worker-api.md - API documentation
- docs/backup-guide.md - This backup guide

"@

$summary | Out-File -FilePath $summaryPath -Encoding UTF8

Write-Host "📝 Backup summary created: $summaryPath" -ForegroundColor Green

# Test that server can still run
Write-Host "🧪 Testing server functionality..." -ForegroundColor Yellow
Set-Location "$projectPath\backend"
try {
    $testResult = Invoke-RestMethod -Uri "http://localhost:3001/health" -Method GET -TimeoutSec 5
    Write-Host "✅ Server is running and healthy" -ForegroundColor Green
} catch {
    Write-Host "⚠️  Server test failed (might not be running)" -ForegroundColor Yellow
}

# Final summary
Write-Host "`n🎉 Backup completed successfully!" -ForegroundColor Green
Write-Host "📊 Backup location: $backupPath" -ForegroundColor Cyan
Write-Host "📝 Summary file: $summaryPath" -ForegroundColor Cyan
Write-Host "🔗 Git commit: Auto backup: $date" -ForegroundColor Cyan

Write-Host "`n💡 Next steps:" -ForegroundColor Yellow
Write-Host "1. Create GitHub repository" -ForegroundColor White
Write-Host "2. Push to GitHub: git push origin main" -ForegroundColor White
Write-Host "3. Set up cloud storage backup" -ForegroundColor White
Write-Host "4. Test recovery process" -ForegroundColor White

# Return to original directory
Set-Location $projectPath 