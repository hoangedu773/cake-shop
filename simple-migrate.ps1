# SIMPLE MIGRATION - Step by Step
# Chạy TỪNG LỆNH một, đợi xong mới chạy tiếp

Write-Host "🎂 Sweet Bakery - Simple Migration" -ForegroundColor Cyan

# STEP 1: Create new Next.js 15 project
Write-Host "`nSTEP 1: Creating Next.js 15 project..." -ForegroundColor Yellow
Write-Host "Run this command:" -ForegroundColor White
Write-Host "npx create-next-app@15 C:\work-space\sweet-bakery-v2 --typescript --tailwind --app --yes" -ForegroundColor Green
Write-Host "`nPress Enter after command completes..." -ForegroundColor Gray
Read-Host

# STEP 2: Copy essential folders
Write-Host "`nSTEP 2: Copy code folders..." -ForegroundColor Yellow
Write-Host "Run these commands:" -ForegroundColor White
Write-Host "xcopy C:\work-space\web-cake-shop\cake-shop\app C:\work-space\sweet-bakery-v2\app /E /I /Y" -ForegroundColor Green
Write-Host "xcopy C:\work-space\web-cake-shop\cake-shop\components C:\work-space\sweet-bakery-v2\components /E /I /Y" -ForegroundColor Green
Write-Host "xcopy C:\work-space\web-cake-shop\cake-shop\lib C:\work-space\sweet-bakery-v2\lib /E /I /Y" -ForegroundColor Green
Write-Host "xcopy C:\work-space\web-cake-shop\cake-shop\prisma C:\work-space\sweet-bakery-v2\prisma /E /I /Y" -ForegroundColor Green
Write-Host "xcopy C:\work-space\web-cake-shop\cake-shop\public\images C:\work-space\sweet-bakery-v2\public\images /E /I /Y" -ForegroundColor Green
Write-Host "`nPress Enter after commands complete..." -ForegroundColor Gray
Read-Host

# STEP 3: Copy config files
Write-Host "`nSTEP 3: Copy config files..." -ForegroundColor Yellow
Write-Host "Run these commands:" -ForegroundColor White
Write-Host "copy C:\work-space\web-cake-shop\cake-shop\.env C:\work-space\sweet-bakery-v2\" -ForegroundColor Green
Write-Host "copy C:\work-space\web-cake-shop\cake-shop\auth.ts C:\work-space\sweet-bakery-v2\" -ForegroundColor Green
Write-Host "copy C:\work-space\web-cake-shop\cake-shop\middleware.ts C:\work-space\sweet-bakery-v2\" -ForegroundColor Green
Write-Host "`nPress Enter after commands complete..." -ForegroundColor Gray
Read-Host

Write-Host "`n✅ Manual steps complete!" -ForegroundColor Green
Write-Host "`nNext: Go to C:\work-space\sweet-bakery-v2 and run:" -ForegroundColor Cyan
Write-Host "npm install" -ForegroundColor White
Write-Host "npx prisma generate" -ForegroundColor White
Write-Host "npx prisma db push" -ForegroundColor White
Write-Host "npx prisma db seed" -ForegroundColor White
Write-Host "npm run dev" -ForegroundColor White
