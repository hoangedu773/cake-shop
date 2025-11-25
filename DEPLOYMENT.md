# Deployment Guide - Sweet Bakery

Hướng dẫn chi tiết để deploy ứng dụng Sweet Bakery lên production.

## 📋 Pre-Deployment Checklist

### 1. Environment Variables
- [ ] Tạo `.env.production` với production values
- [ ] Generate NEXTAUTH_SECRET mới cho production
- [ ] Cập nhật NEXTAUTH_URL với production domain
- [ ] Setup PostgreSQL database
- [ ] (Optional) Setup Cloudinary cho image uploads

### 2. Database
- [ ] Backup database hiện tại (nếu có)
- [ ] Update `schema.prisma` provider sang `postgresql`
- [ ] Test migrations locally với PostgreSQL
- [ ] Chuẩn bị seed data cho production

### 3. Code
- [ ] Run `npm run build` locally và fix errors
- [ ] Run `npm run lint` và fix warnings
- [ ] Test production build: `npm run start`
- [ ] Verify tất cả features hoạt động
- [ ] Check console không có errors

### 4. Security
- [ ] Verify passwords được hash
- [ ] Check API routes có auth middleware
- [ ] Verify admin routes check role
- [ ] Review .gitignore (không commit .env)
- [ ] Update CORS settings nếu cần

### 5. Performance
- [ ] Run Lighthouse audit
- [ ] Optimize images
- [ ] Check bundle size
- [ ] Verify caching headers

## 🚀 Deployment Options

### Option 1: Vercel (Recommended)

#### Step 1: Prepare Repository
```bash
git add .
git commit -m "feat: ready for deployment"
git push origin main
```

#### Step 2: Create Vercel Project
1. Đăng nhập [Vercel](https://vercel.com)
2. Click "New Project"
3. Import Git repository
4. Configure project:
   - Framework Preset: Next.js
   - Root Directory: `./`
   - Build Command: `npm run build`
   - Output Directory: `.next`

#### Step 3: Setup Environment Variables
Thêm các biến sau trong Vercel Dashboard:

```
DATABASE_URL=postgresql://user:password@host:5432/database
NEXTAUTH_SECRET=<generate-new-secret>
NEXTAUTH_URL=https://yourdomain.vercel.app
NEXT_PUBLIC_BASE_URL=https://yourdomain.vercel.app
```

#### Step 4: Setup Database
1. Tạo PostgreSQL database (Vercel Postgres, Supabase, hoặc Neon)
2. Copy connection string
3. Add vào `DATABASE_URL` trong Vercel

#### Step 5: Run Migrations
Trong Vercel Dashboard > Settings > Functions:
```bash
npx prisma migrate deploy
npx prisma generate
npx prisma db seed
```

Hoặc chạy locally với production DATABASE_URL:
```bash
DATABASE_URL="<production-url>" npx prisma migrate deploy
DATABASE_URL="<production-url>" npx prisma db seed
```

#### Step 6: Deploy
1. Click "Deploy"
2. Wait for build to complete
3. Visit deployment URL
4. Test tất cả features

### Option 2: Railway

#### Step 1: Create Railway Project
1. Đăng nhập [Railway](https://railway.app)
2. New Project > Deploy from GitHub
3. Select repository

#### Step 2: Add PostgreSQL
1. Click "New" > Database > PostgreSQL
2. Copy `DATABASE_URL` từ Variables tab

#### Step 3: Configure Service
```
Build Command: npm run build
Start Command: npm run start
```

#### Step 4: Add Environment Variables
```
DATABASE_URL=<from-railway-postgres>
NEXTAUTH_SECRET=<generate-new>
NEXTAUTH_URL=https://your-app.railway.app
NEXT_PUBLIC_BASE_URL=https://your-app.railway.app
```

#### Step 5: Deploy
Railway sẽ tự động deploy khi push code.

### Option 3: VPS (Ubuntu)

#### Prerequisites
- Ubuntu 20.04+ server
- Domain name
- SSH access

#### Step 1: Server Setup
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js 18+
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install -y nodejs

# Install PostgreSQL
sudo apt install postgresql postgresql-contrib

# Install Nginx
sudo apt install nginx

# Install PM2
sudo npm install -g pm2
```

#### Step 2: Setup PostgreSQL
```bash
sudo -u postgres psql

CREATE DATABASE cakeshop;
CREATE USER cakeshop_user WITH PASSWORD 'your-password';
GRANT ALL PRIVILEGES ON DATABASE cakeshop TO cakeshop_user;
\q
```

#### Step 3: Clone & Setup Application
```bash
cd /var/www
git clone <your-repo> cake-shop
cd cake-shop
npm install
```

#### Step 4: Configure Environment
```bash
cp .env.example .env
nano .env
```

Update với production values.

#### Step 5: Run Migrations
```bash
npx prisma migrate deploy
npx prisma generate
npx prisma db seed
```

#### Step 6: Build Application
```bash
npm run build
```

#### Step 7: Start with PM2
```bash
pm2 start npm --name "cake-shop" -- start
pm2 save
pm2 startup
```

#### Step 8: Configure Nginx
```bash
sudo nano /etc/nginx/sites-available/cake-shop
```

```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/cake-shop /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

#### Step 9: Setup SSL (Let's Encrypt)
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d yourdomain.com
```

## 🔄 Post-Deployment

### 1. Verify Deployment
- [ ] Homepage loads correctly
- [ ] Products page works
- [ ] Search functionality
- [ ] Login/Register
- [ ] Cart operations
- [ ] Admin dashboard (với admin account)
- [ ] Database connections
- [ ] Images load correctly

### 2. Setup Monitoring
- [ ] Setup error tracking (Sentry)
- [ ] Setup analytics (Google Analytics)
- [ ] Setup uptime monitoring
- [ ] Configure logging

### 3. Performance
- [ ] Run Lighthouse audit
- [ ] Check Core Web Vitals
- [ ] Monitor response times
- [ ] Check database query performance

## 🔧 Troubleshooting

### Build Errors
```bash
# Clear cache
rm -rf .next node_modules
npm install
npm run build
```

### Database Connection Issues
- Verify DATABASE_URL format
- Check firewall rules
- Verify database credentials
- Check SSL requirements

### Environment Variables Not Working
- Restart application after changes
- Verify variable names (no typos)
- Check for quotes in values
- Rebuild application

## 📊 Monitoring & Maintenance

### Regular Tasks
- Backup database daily
- Monitor error logs
- Check performance metrics
- Update dependencies monthly
- Review security advisories

### Database Backups
```bash
# Backup
pg_dump -U username -d cakeshop > backup_$(date +%Y%m%d).sql

# Restore
psql -U username -d cakeshop < backup_20240120.sql
```

## 🆘 Support

Nếu gặp vấn đề:
1. Check logs: `pm2 logs cake-shop` (VPS) hoặc Vercel logs
2. Review error messages
3. Check environment variables
4. Verify database connection
5. Contact support

## 📝 Notes

- Always test in staging before production
- Keep backups before major updates
- Monitor application after deployment
- Document any custom configurations
