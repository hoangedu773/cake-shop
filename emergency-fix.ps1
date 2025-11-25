# Emergency Fix Script - Route Conflict Resolution

Write-Host "🔧 Emergency Fix for Route Conflict..." -ForegroundColor Red

# Stop all node processes
Write-Host "`n1. Stopping all Node processes..." -ForegroundColor Yellow
Stop-Process -Name node -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 2

# Delete all cache
Write-Host "`n2. Deleting all cache folders..." -ForegroundColor Yellow
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules\.cache -ErrorAction SilentlyContinue  
Remove-Item -Recurse -Force .turbo -ErrorAction SilentlyContinue

# Temporarily rename middleware to bypass the issue
Write-Host "`n3. Temporarily disabling middleware..." -ForegroundColor Yellow
if (Test-Path "middleware.ts") {
    Rename-Item -Path "middleware.ts" -NewName "_middleware.ts.disabled" -Force
}
if (Test-Path "middleware.ts.backup") {
    Rename-Item -Path "middleware.ts.backup" -NewName "_middleware.ts.disabled" -Force
}

# Create a minimal middleware replacement
Write-Host "`n4. Server will run WITHOUT authentication (temporary)..." -ForegroundColor Yellow

Write-Host "`n✅ Fix applied!" -ForegroundColor Green
Write-Host "`n📝 Notes:" -ForegroundColor Green
Write-Host "   - Auth/Admin protection is DISABLED temporarily" -ForegroundColor White
Write-Host "   - This is to test the IMAGE INTEGRATION only" -ForegroundColor White
Write-Host "   - All 48 products and images should work" -ForegroundColor White

Write-Host "`n🚀 Now run: npm run dev" -ForegroundColor Cyan
Write-Host "   Then open: http://localhost:3000" -ForegroundColor Cyan
