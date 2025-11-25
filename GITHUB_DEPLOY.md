# 🚀 HƯỚNG DẪN DEPLOY LÊN GITHUB + VERCEL

## BƯỚC 1: PUSH LÊN GITHUB

### 1.1. Tạo Repository Mới trên GitHub
1. Vào https://github.com/new
2. Đặt tên: `sweet-bakery-shop` (hoặc tên bạn thích)
3. Chọn: **Private** (hoặc Public nếu muốn)
4. **KHÔNG** chọn "Add README" hay ".gitignore"
5. Click **Create repository**

### 1.2. Push Code lên GitHub

Trong terminal PowerShell, chạy TỪNG LỆNH:

```powershell
# 1. Kiểm tra git đã init chưa
git status

# 2. Nếu chưa có git, init:
git init

# 3. Add tất cả files
git add .

# 4. Commit
git commit -m "Complete Sweet Bakery with 48 products and image integration"

# 5. Đổi branch thành main
git branch -M main

# 6. Add remote (THAY <your-username> bằng username GitHub của bạn)
git remote add origin https://github.com/<your-username>/sweet-bakery-shop.git

# 7. Push lên GitHub
git push -u origin main
```

**Nếu Git yêu cầu login**:
```powershell
# Nếu bị lỗi authentication, dùng GitHub CLI:
gh auth login
# Hoặc tạo Personal Access Token từ GitHub Settings
```

---

## BƯỚC 2: DEPLOY LÊN VERCEL

### 2.1. Tạo Account Vercel
1. Vào https://vercel.com/signup
2. Chọn: **Continue with GitHub**
3. Authorize Vercel access GitHub

### 2.2. Import Project
1. Vào https://vercel.com/new
2. Chọn repository: **sweet-bakery-shop**
3. Click **Import**

### 2.3. Configure Project

**Framework Preset**: Next.js (tự động detect)

**Build Settings**: (Để mặc định, nhưng kiểm tra)
- Build Command: `prisma generate && next build`
- Output Directory: `.next`
- Install Command: `npm install`

**Environment Variables** - Click **Add**:

```
DATABASE_URL=file:./dev.db

NEXTAUTH_SECRET=your-super-secret-key-min-32-characters-long-change-me
NEXTAUTH_URL=https://your-app.vercel.app

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

NEXT_PUBLIC_BASE_URL=https://your-app.vercel.app
```

> **LƯU Ý**: Sau khi deploy xong, Vercel sẽ cung cấp URL. Bạn cần update `NEXTAUTH_URL` và `NEXT_PUBLIC_BASE_URL` với URL thật.

### 2.4. Deploy

Click **Deploy** và đợi ~3-5 phút

---

## BƯỚC 3: SETUP DATABASE TRÊN VERCEL

**⚠️ QUAN TRỌNG**: SQLite (`file:./dev.db`) KHÔNG hoạt động trên Vercel!

Bạn cần setup PostgreSQL:

### Option A: Vercel Postgres (Recommended)

1. Trong project Vercel, vào tab **Storage**
2. Click **Create Database** → **Postgres**
3. Chọn plan **Free** (Hobby)
4. Click **Continue**
5. Copy `POSTGRES_PRISMA_URL` 

### Option B: Railway Postgres (Free alternative)

1. Vào https://railway.app
2. Login with GitHub
3. New Project → Provision PostgreSQL
4. Copy connection string
5. Format: `postgresql://user:password@host:port/database`

### 3.1. Update Environment Variables

Trong Vercel project **Settings** → **Environment Variables**:

**XÓA**:
```
DATABASE_URL=file:./dev.db
```

**THÊM MỚI**:
```
DATABASE_URL=<your-postgres-url-from-vercel-or-railway>
```

### 3.2. Update Prisma Schema

**File**: `prisma/schema.prisma`

Đổi:
```prisma
datasource db {
  provider = "sqlite"
  url      = env("DATABASE_URL")
}
```

Thành:
```prisma
datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}
```

### 3.3. Push Changes

```powershell
git add prisma/schema.prisma
git commit -m "Switch to PostgreSQL for production"
git push
```

Vercel sẽ tự động deploy lại!

---

## BƯỚC 4: SEED DATABASE TRÊN VERCEL

Sau khi deploy xong, seed data:

### Via Vercel CLI (Local)

```powershell
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Link project
vercel link

# Pull environment variables
vercel env pull

# Run seed
npx prisma migrate deploy
npx prisma db seed
```

### Via Manual (Nếu CLI không work)

1. Trong Vercel project, vào **Settings** → **Functions**
2. Tạo API endpoint `/api/seed`
3. Sau deploy, gọi: `https://your-app.vercel.app/api/seed`

---

## BƯỚC 5: VERIFY DEPLOYMENT

### 5.1. Check Website

Mở URL Vercel cung cấp: `https://your-app-xxxxx.vercel.app`

**Expected**:
- ✅ Homepage loads
- ✅ Hero image hiển thị
- ✅ Featured products (nếu đã seed)
- ✅ Navigation works

### 5.2. Check Database

```powershell
# Via Vercel CLI
vercel env pull
npx prisma studio
```

Hoặc dùng database client như:
- **TablePlus** (Windows/Mac)
- **DBeaver** (Free)
- **pgAdmin** (PostgreSQL only)

---

## BƯỚC 6: CUSTOM DOMAIN (Optional)

### 6.1. Add Domain

1. Trong Vercel project → **Settings** → **Domains**
2. Add domain: `sweetbakery.com`
3. Configure DNS:
   - Type: `A`
   - Name: `@`
   - Value: `76.76.21.21`
4. Đợi DNS propagate (~24 giờ)

### 6.2. Update Environment Variables

Sau khi add domain, update:
```
NEXTAUTH_URL=https://sweetbakery.com
NEXT_PUBLIC_BASE_URL=https://sweetbakery.com
```

Redeploy!

---

## 🎯 QUICK SUMMARY

```powershell
# 1. Push to GitHub
git add .
git commit -m "Deploy ready"
git push

# 2. Deploy on Vercel
# → Import from GitHub
# → Add env vars
# → Deploy

# 3. Setup PostgreSQL
# → Vercel Postgres or Railway
# → Update DATABASE_URL
# → Update schema.prisma

# 4. Seed database
vercel env pull
npx prisma migrate deploy
npx prisma db seed

# 5. Open & test
https://your-app.vercel.app
```

---

## 📞 TROUBLESHOOTING

### Build Failed: Prisma Error

**Error**: `Prisma Client not generated`

**Fix**:
```json
// package.json
{
  "scripts": {
    "build": "prisma generate && next build"
  }
}
```

### Images Not Loading

**Error**: 404 on `/images/products/...`

**Fix**: Verify `public/images/` pushed to GitHub
```powershell
git status
# Check if public/images/ is gitignored
```

### Database Connection Error

**Error**: `Can't reach database`

**Fix**: 
1. Check `DATABASE_URL` format
2. Verify Postgres accessible from Vercel
3. Check firewall/IP whitelist

### Seed Failed

**Error**: `Unknown argument 'description'`

**Fix**: Schema mismatch! Run:
```powershell
npx prisma migrate dev --name fix_schema
git add prisma/migrations
git commit -m "Fix schema"
git push
```

---

## ✅ DEPLOYMENT CHECKLIST

Trước khi deploy:
- [ ] Code pushed to GitHub
- [ ] `.env.example` exists (không push `.env`)
- [ ] `public/images/` có 42 images
- [ ] `prisma/schema.prisma` ready
- [ ] `package.json` có build script

Sau deploy:
- [ ] Website accessible
- [ ] Images load correctly
- [ ] Database connected
- [ ] Seed data loaded
- [ ] Admin login works

---

**🎉 SAU KHI DEPLOY XONG, BẠN CÓ**:
- ✅ Live website với custom domain
- ✅ 48 products với images
- ✅ PostgreSQL database
- ✅ Auto-deploy khi push Git
- ✅ SSL/HTTPS miễn phí
- ✅ Global CDN

**TOTAL TIME**: ~15-20 phút

Good luck! 🚀🎂
