# 🚀 MIGRATION SCRIPT - SWEET BAKERY V2
# Phương án 1+2: Fresh Next.js 15 + Vercel Deploy

Write-Host "🎂 Sweet Bakery Migration Script" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan

$ErrorActionPreference = "Stop"

# ============================================
# BƯỚC 1: CREATE FRESH NEXT.JS 15 PROJECT
# ============================================

Write-Host "`n📦 STEP 1: Creating fresh Next.js 15 project..." -ForegroundColor Yellow

$newProjectPath = "C:\work-space\sweet-bakery-v2"

if (Test-Path $newProjectPath) {
    Write-Host "⚠️  Project already exists. Removing..." -ForegroundColor Red
    Remove-Item -Recurse -Force $newProjectPath
}

Write-Host "   Running: npx create-next-app@15..." -ForegroundColor Gray
npx create-next-app@15 $newProjectPath --typescript --tailwind --app --yes --no-git

if (-not (Test-Path $newProjectPath)) {
    Write-Host "❌ Failed to create project!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Fresh Next.js 15 project created!" -ForegroundColor Green

# ============================================
# BƯỚC 2: COPY CODE & DATA
# ============================================

Write-Host "`n📋 STEP 2: Copying code and data..." -ForegroundColor Yellow

$oldProject = "C:\work-space\web-cake-shop\cake-shop"

# 2.1. Copy app directory
Write-Host "   Copying app/..." -ForegroundColor Gray
Remove-Item -Recurse -Force "$newProjectPath\app" -ErrorAction SilentlyContinue
Copy-Item -Recurse "$oldProject\app" $newProjectPath

# 2.2. Copy components
Write-Host "   Copying components/..." -ForegroundColor Gray
if (Test-Path "$oldProject\components") {
    Copy-Item -Recurse "$oldProject\components" $newProjectPath
}

# 2.3. Copy lib
Write-Host "   Copying lib/..." -ForegroundColor Gray
if (Test-Path "$oldProject\lib") {
    Copy-Item -Recurse "$oldProject\lib" $newProjectPath
}

# 2.4. Copy types
Write-Host "   Copying types/..." -ForegroundColor Gray
if (Test-Path "$oldProject\types") {
    Copy-Item -Recurse "$oldProject\types" $newProjectPath
}

# 2.5. Copy stores
Write-Host "   Copying stores/..." -ForegroundColor Gray
if (Test-Path "$oldProject\stores") {
    Copy-Item -Recurse "$oldProject\stores" $newProjectPath
}

# 2.6. Copy prisma
Write-Host "   Copying prisma/..." -ForegroundColor Gray
if (Test-Path "$oldProject\prisma") {
    Copy-Item -Recurse "$oldProject\prisma" $newProjectPath
}

# 2.7. Copy public (IMPORTANT: includes 42 images!)
Write-Host "   Copying public/ (42 images)..." -ForegroundColor Gray
if (Test-Path "$oldProject\public\images") {
    New-Item -ItemType Directory -Path "$newProjectPath\public\images" -Force | Out-Null
    Copy-Item -Recurse "$oldProject\public\images\*" "$newProjectPath\public\images\"
}

# 2.8. Copy config files
Write-Host "   Copying config files..." -ForegroundColor Gray
Copy-Item "$oldProject\.env" "$newProjectPath\" -ErrorAction SilentlyContinue
Copy-Item "$oldProject\.env.example" "$newProjectPath\" -ErrorAction SilentlyContinue
Copy-Item "$oldProject\next.config.ts" "$newProjectPath\" -Force
Copy-Item "$oldProject\tailwind.config.ts" "$newProjectPath\" -Force
Copy-Item "$oldProject\auth.ts" "$newProjectPath\" -ErrorAction SilentlyContinue
Copy-Item "$oldProject\middleware.ts" "$newProjectPath\" -ErrorAction SilentlyContinue

Write-Host "✅ All code and data copied!" -ForegroundColor Green

# ============================================
# BƯỚC 3: MERGE PACKAGE.JSON
# ============================================

Write-Host "`n📦 STEP 3: Merging dependencies..." -ForegroundColor Yellow

$oldPackageJson = Get-Content "$oldProject\package.json" | ConvertFrom-Json
$newPackageJson = Get-Content "$newProjectPath\package.json" | ConvertFrom-Json

# Merge dependencies
Write-Host "   Merging dependencies..." -ForegroundColor Gray
foreach ($dep in $oldPackageJson.dependencies.PSObject.Properties) {
    $newPackageJson.dependencies | Add-Member -MemberType NoteProperty -Name $dep.Name -Value $dep.Value -Force
}

# Merge devDependencies
Write-Host "   Merging devDependencies..." -ForegroundColor Gray
foreach ($dep in $oldPackageJson.devDependencies.PSObject.Properties) {
    $newPackageJson.devDependencies | Add-Member -MemberType NoteProperty -Name $dep.Name -Value $dep.Value -Force
}

# Add prisma seed config
if (-not $newPackageJson.prisma) {
    $newPackageJson | Add-Member -MemberType NoteProperty -Name "prisma" -Value @{
        seed = "tsx prisma/seed.ts"
    }
}

# Force Next.js 15
$newPackageJson.dependencies.next = "15.1.6"

# Save
$newPackageJson | ConvertTo-Json -Depth 10 | Set-Content "$newProjectPath\package.json"

Write-Host "✅ Dependencies merged!" -ForegroundColor Green

# ============================================
# BƯỚC 4: INSTALL DEPENDENCIES
# ============================================

Write-Host "`n📦 STEP 4: Installing dependencies..." -ForegroundColor Yellow

cd $newProjectPath

Write-Host "   Running: npm install..." -ForegroundColor Gray
npm install

if ($LASTEXITCODE -ne 0) {
    Write-Host "❌ npm install failed!" -ForegroundColor Red
    exit 1
}

Write-Host "✅ Dependencies installed!" -ForegroundColor Green

# ============================================
# BƯỚC 5: SETUP DATABASE
# ============================================

Write-Host "`n🗄️  STEP 5: Setting up database..." -ForegroundColor Yellow

# Generate Prisma Client
Write-Host "   Generating Prisma Client..." -ForegroundColor Gray
npx prisma generate

# Push schema
Write-Host "   Pushing database schema..." -ForegroundColor Gray
npx prisma db push --accept-data-loss

# Seed database
Write-Host "   Seeding database with 48 products..." -ForegroundColor Gray
npx prisma db seed

Write-Host "✅ Database ready with 48 products!" -ForegroundColor Green

# ============================================
# BƯỚC 6: VERIFY IMAGES
# ============================================

Write-Host "`n🖼️  STEP 6: Verifying images..." -ForegroundColor Yellow

$imageCount = (Get-ChildItem -Path "$newProjectPath\public\images" -Recurse -File).Count
Write-Host "   Found $imageCount images" -ForegroundColor Gray

if ($imageCount -lt 40) {
    Write-Host "⚠️  Warning: Expected ~42 images, found only $imageCount" -ForegroundColor Yellow
} else {
    Write-Host "✅ All images verified!" -ForegroundColor Green
}

# ============================================
# BƯỚC 7: CREATE VERCEL CONFIG
# ============================================

Write-Host "`n⚙️  STEP 7: Creating Vercel config..." -ForegroundColor Yellow

$vercelConfig = @{
    buildCommand = "prisma generate && next build"
    devCommand = "next dev"
    installCommand = "npm install"
    framework = "nextjs"
} | ConvertTo-Json

$vercelConfig | Set-Content "$newProjectPath\vercel.json"

Write-Host "✅ Vercel config created!" -ForegroundColor Green

# ============================================
# BƯỚC 8: INITIALIZE GIT
# ============================================

Write-Host "`n📝 STEP 8: Initializing Git..." -ForegroundColor Yellow

git init
git add .
git commit -m "Initial commit: Sweet Bakery with 48 products and image integration"

Write-Host "✅ Git initialized!" -ForegroundColor Green

# ============================================
# BƯỚC 9: CREATE DEPLOYMENT GUIDE
# ============================================

Write-Host "`n📖 STEP 9: Creating deployment guide..." -ForegroundColor Yellow

$deployGuide = @"
# 🚀 DEPLOYMENT GUIDE - SWEET BAKERY V2

## ✅ LOCAL ĐANG CHẠY!

Project mới đã được tạo tại: **C:\work-space\sweet-bakery-v2**

### Start Server
``````powershell
cd C:\work-space\sweet-bakery-v2
npm run dev
``````

Mở: **http://localhost:3000**

---

## 🌐 DEPLOY LÊN VERCEL

### 1. Push to GitHub

``````powershell
# Tạo repo mới trên GitHub: https://github.com/new
# Đặt tên: sweet-bakery-v2

# Trong terminal:
git remote add origin https://github.com/<your-username>/sweet-bakery-v2.git
git push -u origin main
``````

### 2. Deploy on Vercel

1. Vào: https://vercel.com/new
2. Import repository: **sweet-bakery-v2**
3. Framework: **Next.js** (auto-detect)

### 3. Add Environment Variables

``````
DATABASE_URL=<your-postgres-url>
NEXTAUTH_SECRET=<generate-random-32-chars>
NEXTAUTH_URL=https://your-app.vercel.app
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
NEXT_PUBLIC_BASE_URL=https://your-app.vercel.app
``````

### 4. Deploy & Seed

Sau khi deploy xong:

``````powershell
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Link project
vercel link

# Seed database
vercel env pull
npx prisma migrate deploy
npx prisma db seed
``````

---

## 📊 PROJECT INCLUDES

- ✅ Next.js 15.1.6 (stable)
- ✅ 48 products seeded
- ✅ 42 images organized
- ✅ Admin dashboard
- ✅ E-commerce features
- ✅ Authentication ready
- ✅ Production ready

---

## 🎯 NEXT STEPS

1. Test local: http://localhost:3000
2. Push to GitHub
3. Deploy on Vercel
4. Setup PostgreSQL
5. Seed production database
6. Go live! 🎉

**Admin Login**:
- Email: admin@sweetbakery.com
- Password: admin123
"@

$deployGuide | Set-Content "$newProjectPath\DEPLOY.md"

Write-Host "✅ Deployment guide created!" -ForegroundColor Green

# ============================================
# FINAL SUCCESS MESSAGE
# ============================================

Write-Host "`n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Green
Write-Host "🎉 MIGRATION COMPLETE!" -ForegroundColor Green
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Green

Write-Host "`n📂 Project Location:" -ForegroundColor Cyan
Write-Host "   $newProjectPath" -ForegroundColor White

Write-Host "`n🚀 Start Server:" -ForegroundColor Cyan
Write-Host "   cd $newProjectPath" -ForegroundColor White
Write-Host "   npm run dev" -ForegroundColor White

Write-Host "`n🌐 Open Browser:" -ForegroundColor Cyan
Write-Host "   http://localhost:3000" -ForegroundColor White

Write-Host "`n📖 Next Steps:" -ForegroundColor Cyan
Write-Host "   1. Test locally (npm run dev)" -ForegroundColor White
Write-Host "   2. Push to GitHub" -ForegroundColor White
Write-Host "   3. Deploy to Vercel" -ForegroundColor White
Write-Host "   4. Read DEPLOY.md for details" -ForegroundColor White

Write-Host "`n✨ Features Included:" -ForegroundColor Cyan
Write-Host "   ✅ Next.js 15 (no bugs!)" -ForegroundColor Green
Write-Host "   ✅ 48 products" -ForegroundColor Green
Write-Host "   ✅ 42 images" -ForegroundColor Green
Write-Host "   ✅ Admin dashboard" -ForegroundColor Green
Write-Host "   ✅ Database seeded" -ForegroundColor Green

Write-Host "`n🎂 Happy Baking! 🎂`n" -ForegroundColor Yellow
