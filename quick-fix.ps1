# 🔧 FIX NHANH - Không cần tạo project mới

Write-Host "🎂 Sweet Bakery - Quick Fix" -ForegroundColor Cyan

cd C:\work-space\web-cake-shop\cake-shop

# 1. Xóa node_modules và cache
Write-Host "`n1. Cleaning cache..." -ForegroundColor Yellow
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue
Remove-Item package-lock.json -ErrorAction SilentlyContinue

# 2. Force install Next.js 15
Write-Host "`n2. Installing Next.js 15..." -ForegroundColor Yellow
npm install next@15.1.6 react@18.3.1 react-dom@18.3.1 --save --legacy-peer-deps

# 3. Install all dependencies
Write-Host "`n3. Installing dependencies..." -ForegroundColor Yellow
npm install --legacy-peer-deps

# 4. Generate Prisma
Write-Host "`n4. Generating Prisma Client..." -ForegroundColor Yellow
npx prisma generate

# 5. Start server
Write-Host "`n5. Starting server..." -ForegroundColor Yellow
Write-Host "Run: npm run dev" -ForegroundColor Green

Write-Host "`n✅ Done! Now run: npm run dev" -ForegroundColor Green
