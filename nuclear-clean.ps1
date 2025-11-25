# NUCLEAR OPTION - Complete Clean and Rebuild

Write-Host "🔥 Nuclear Clean - This will take 5-10 minutes" -ForegroundColor Red

cd C:\work-space\web-cake-shop\cake-shop

# 1. Stop all Node processes
Write-Host "`n1. Stopping all Node processes..." -ForegroundColor Yellow
Stop-Process -Name node -Force -ErrorAction SilentlyContinue
Start-Sleep -Seconds 3

# 2. Delete EVERYTHING
Write-Host "`n2. Deleting all build artifacts..." -ForegroundColor Yellow
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item package-lock.json -ErrorAction SilentlyContinue

# 3. Reinstall
Write-Host "`n3. Reinstalling dependencies (this takes ~3 minutes)..." -ForegroundColor Yellow
npm install --legacy-peer-deps

# 4. Generate Prisma
Write-Host "`n4. Generating Prisma Client..." -ForegroundColor Yellow
npx prisma generate

# 5. Start
Write-Host "`n5. Starting server..." -ForegroundColor Yellow
Write-Host "Run: npm run dev" -ForegroundColor Green

Write-Host "`n✅ Clean complete! Now run: npm run dev" -ForegroundColor Green
