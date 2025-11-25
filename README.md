# Sweet Bakery - Cake Shop 🍰

Ứng dụng web bán bánh ngọt hiện đại được xây dựng với Next.js 14, TypeScript, và Tailwind CSS.

## ✨ Tính Năng

- 🛍️ **Catalog Sản Phẩm**: Danh sách sản phẩm với filters, sorting, và search
- 🔍 **Tìm Kiếm Nâng Cao**: Global search với autocomplete và filters
- 🛒 **Giỏ Hàng**: Quản lý giỏ hàng với Zustand
- 👤 **Xác Thực**: Đăng nhập/Đăng ký với NextAuth.js
- 📦 **Quản Lý Đơn Hàng**: Theo dõi đơn hàng và lịch sử
- 🎨 **Admin Dashboard**: Quản lý sản phẩm, đơn hàng, người dùng
- 📱 **Responsive**: Hoạt động mượt mà trên mọi thiết bị
- ♿ **Accessibility**: WCAG AA compliant
- 🚀 **Performance**: Optimized với Next.js Image, caching, và ISR

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: Prisma ORM (SQLite dev, PostgreSQL prod)
- **Authentication**: NextAuth.js v5
- **State Management**: Zustand
- **UI Components**: Custom components với Lucide icons
- **Forms**: React Hook Form + Zod validation
- **Notifications**: Sonner

## 📋 Prerequisites

- Node.js 18+ 
- npm hoặc yarn
- PostgreSQL (cho production)

## 🚀 Setup Instructions

### 1. Clone Repository

```bash
git clone <repository-url>
cd cake-shop
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Setup Environment Variables

```bash
cp .env.example .env
```

Cập nhật `.env` với thông tin của bạn:

```env
DATABASE_URL="file:./dev.db"
NEXTAUTH_SECRET="your-secret-here"
NEXTAUTH_URL="http://localhost:3000"
```

Tạo NEXTAUTH_SECRET:
```bash
openssl rand -base64 32
```

### 4. Setup Database

```bash
# Run migrations
npx prisma migrate dev

# Seed database
npx prisma db seed
```

### 5. Start Development Server

```bash
npm run dev
```

Mở [http://localhost:3000](http://localhost:3000) trong browser.

## 📁 Project Structure

```
cake-shop/
├── app/                    # Next.js App Router
│   ├── (public)/          # Public pages
│   ├── (admin)/           # Admin dashboard
│   ├── api/               # API routes
│   └── layout.tsx         # Root layout
├── components/            # React components
│   ├── ui/               # Base UI components
│   ├── layout/           # Layout components
│   ├── features/         # Feature components
│   └── shared/           # Shared components
├── lib/                   # Utilities
│   ├── actions/          # Server actions
│   ├── prisma.ts         # Prisma client
│   └── utils.ts          # Helper functions
├── prisma/               # Database
│   ├── schema.prisma     # Database schema
│   └── seed.ts           # Seed data
├── stores/               # Zustand stores
└── types/                # TypeScript types
```

## 🔑 Default Accounts

Sau khi seed database:

**Admin Account:**
- Email: `admin@sweetbakery.com`
- Password: `admin123`

**User Account:**
- Email: `user@example.com`
- Password: `user123`

## 📝 Available Scripts

```bash
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint
npx prisma studio    # Open Prisma Studio
npx prisma migrate dev  # Run migrations
```

## 🌐 Deployment

Xem [DEPLOYMENT.md](./DEPLOYMENT.md) để biết hướng dẫn chi tiết về deployment.

### Quick Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=<your-repo-url>)

1. Click button trên
2. Thêm environment variables
3. Deploy!

## 🔒 Security

- Passwords được hash với bcryptjs
- API routes được protect với middleware
- Admin routes kiểm tra role
- Input validation với Zod
- CSRF protection với NextAuth

## 🎨 Design System

- **Primary Color**: `#C0A062` (Gold)
- **Fonts**: 
  - Headings: Playfair Display
  - Body: Montserrat
- **Breakpoints**: Tailwind defaults (sm, md, lg, xl)

## 📄 License

MIT License - xem [LICENSE](./LICENSE) để biết thêm chi tiết.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Contact

Để biết thêm thông tin, liên hệ: [your-email@example.com](mailto:your-email@example.com)
