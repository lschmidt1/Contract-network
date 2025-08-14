# Authentication Database Setup Script
# This script runs the SQL file to set up authentication tables

Write-Host "🔐 Setting up Authentication Database..." -ForegroundColor Green

# Check if PostgreSQL is accessible
try {
    $psqlVersion = & "C:\Program Files\PostgreSQL\17\bin\psql.exe" --version 2>$null
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ PostgreSQL found" -ForegroundColor Green
    } else {
        throw "PostgreSQL not accessible"
    }
} catch {
    Write-Host "❌ PostgreSQL not found or not accessible" -ForegroundColor Red
    Write-Host "Please ensure PostgreSQL is installed and the bin directory is in your PATH" -ForegroundColor Yellow
    exit 1
}

# Set PostgreSQL bin directory in PATH for this session
$env:PATH += ";C:\Program Files\PostgreSQL\17\bin"

# Check if the corrected SQL file exists
$sqlFile = "backend/setup-auth-database-fixed.sql"
if (-not (Test-Path $sqlFile)) {
    Write-Host "❌ SQL file not found: $sqlFile" -ForegroundColor Red
    Write-Host "Please ensure you're running this script from the project root directory" -ForegroundColor Yellow
    exit 1
}

Write-Host "📁 SQL file found: $sqlFile" -ForegroundColor Green

# Execute the SQL file
Write-Host "🚀 Executing SQL file..." -ForegroundColor Yellow
Write-Host "You will be prompted for your PostgreSQL password (postgres123)" -ForegroundColor Cyan
Write-Host "IMPORTANT: Make sure you're connected to the contract_network_db database" -ForegroundColor Yellow

try {
    & psql -U postgres -d contract_network_db -f $sqlFile
    if ($LASTEXITCODE -eq 0) {
        Write-Host "✅ Authentication database setup completed successfully!" -ForegroundColor Green
        Write-Host "🎉 You can now test the authentication endpoints" -ForegroundColor Green
    } else {
        Write-Host "❌ Database setup failed with exit code: $LASTEXITCODE" -ForegroundColor Red
    }
} catch {
    Write-Host "❌ Error executing SQL file: $_" -ForegroundColor Red
}

Write-Host "`n📋 Next steps:" -ForegroundColor Cyan
Write-Host "1. Test the authentication endpoints with Postman" -ForegroundColor White
Write-Host "2. Try registering a new user" -ForegroundColor White
Write-Host "3. Test login and token generation" -ForegroundColor White
Write-Host "4. Test protected routes" -ForegroundColor White
