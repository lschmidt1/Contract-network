# Test API Endpoints Script
Write-Host "🧪 Testing Contract Network API Endpoints" -ForegroundColor Green
Write-Host "==========================================" -ForegroundColor Green

# Test Health Endpoint
Write-Host "`n1️⃣ Testing Health Endpoint..." -ForegroundColor Yellow
try {
    $health = Invoke-RestMethod -Uri "http://localhost:3001/health" -Method GET
    Write-Host "✅ Health Check: $($health.status)" -ForegroundColor Green
} catch {
    Write-Host "❌ Health Check Failed: $($_.Exception.Message)" -ForegroundColor Red
}

# Test API Info Endpoint
Write-Host "`n2️⃣ Testing API Info Endpoint..." -ForegroundColor Yellow
try {
    $apiInfo = Invoke-RestMethod -Uri "http://localhost:3001/api" -Method GET
    Write-Host "✅ API Info: $($apiInfo.message)" -ForegroundColor Green
    Write-Host "   Available endpoints: $($apiInfo.endpoints.Count)" -ForegroundColor Cyan
} catch {
    Write-Host "❌ API Info Failed: $($_.Exception.Message)" -ForegroundColor Red
}

# Test Worker Services Endpoint
Write-Host "`n3️⃣ Testing Worker Services Endpoint..." -ForegroundColor Yellow
try {
    $services = Invoke-RestMethod -Uri "http://localhost:3001/api/workers/services" -Method GET
    Write-Host "✅ Worker Services: $($services.data.Count) categories available" -ForegroundColor Green
    foreach ($service in $services.data) {
        Write-Host "   - $($service.label) ($($service.value))" -ForegroundColor Cyan
    }
} catch {
    Write-Host "❌ Worker Services Failed: $($_.Exception.Message)" -ForegroundColor Red
}

# Test Worker List Endpoint
Write-Host "`n4️⃣ Testing Worker List Endpoint..." -ForegroundColor Yellow
try {
    $workers = Invoke-RestMethod -Uri "http://localhost:3001/api/workers" -Method GET
    Write-Host "✅ Worker List: $($workers.data.Count) workers found" -ForegroundColor Green
    Write-Host "   Total: $($workers.pagination.total)" -ForegroundColor Cyan
} catch {
    Write-Host "❌ Worker List Failed: $($_.Exception.Message)" -ForegroundColor Red
}

Write-Host "`n🎉 API Testing Complete!" -ForegroundColor Green
Write-Host "Server is running on: http://localhost:3001" -ForegroundColor Cyan 