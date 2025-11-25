# Sweet Bakery - Setup Script
Write-Host "🎂 Starting Sweet Bakery Setup..." -ForegroundColor Cyan

# Step 1: Install dependencies
Write-Host "`n📦 Installing dependencies..." -ForegroundColor Yellow
npm install

# Step 2: Install specific versions
Write-Host "`n🔧 Installing Prisma 5.x..." -ForegroundColor Yellow
npm install -D prisma@5.22.0
npm install @prisma/client@5.22.0

# Step 3: Install auth packages
Write-Host "`n🔐 Installing authentication packages..." -ForegroundColor Yellow
npm install next-auth@beta bcryptjs @types/bcryptjs

# Step 4: Install other dependencies
Write-Host "`n📚 Installing other packages..." -ForegroundColor Yellow
npm install zustand zod

# Step 5: Generate Prisma Client
Write-Host "`n🏗️  Generating Prisma Client..." -ForegroundColor Yellow
npx prisma generate

# Step 6: Push database schema
Write-Host "`n💾 Setting up database..." -ForegroundColor Yellow
npx prisma db push --accept-data-loss

# Step 7: Seed database
Write-Host "`n🌱 Seeding database with 48 products..." -ForegroundColor Yellow
npx prisma db seed

Write-Host "`n✅ Setup complete!" -ForegroundColor Green
Write-Host "🚀 Run 'npm run dev' to start the server" -ForegroundColor Cyan
