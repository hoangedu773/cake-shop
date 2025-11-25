# 🔧 SWEET BAKERY - FIX SCRIPT
## Hướng dẫn fix dependencies và chạy project

---

## ⚠️ QUAN TRỌNG: Đọc kỹ trước khi chạy!

File này chứa các lệnh cần chạy **TỪNG BƯỚC MỘT** trong PowerShell.
**KHÔNG** copy paste tất cả cùng lúc!

---

## BƯỚC 1: Dừng tất cả processes

Trong terminal hiện tại đang chạy `npm run dev`, nhấn:
```
Ctrl + C
```

Nếu có nhiều terminal, đóng hết và mở terminal mới.

---

## BƯỚC 2: Đảm bảo đúng thư mục

```powershell
# Kiểm tra thư mục hiện tại
pwd

# Kết quả phải là: C:\work-space\web-cake-shop\cake-shop
# Nếu không đúng, chạy:
cd C:\work-space\web-cake-shop\cake-shop
```

---

## BƯỚC 3: Xóa cache (Quan trọng!)

```powershell
# Xóa .next folder
Remove-Item -Recurse -Force .next -ErrorAction SilentlyContinue

# Xóa node_modules
Remove-Item -Recurse -Force node_modules -ErrorAction SilentlyContinue

# Xóa package-lock.json
Remove-Item package-lock.json -ErrorAction SilentlyContinue
```

**ĐỢI**: Lệnh này mất ~30 giây. Đợi chữ "PS>" xuất hiện lại.

---

## BƯỚC 4: Install dependencies cơ bản

```powershell
npm install
```

**ĐỢI**: Lệnh này mất ~2-3 phút. 
**QUAN TRỌNG**: Đợi đến khi thấy dòng:
```
added XXX packages...
```

---

## BƯỚC 5: Install Prisma phiên bản tương thích

```powershell
npm install -D prisma@5.22.0
```

**ĐỢI**: ~30 giây

```powershell
npm install @prisma/client@5.22.0
```

**ĐỢI**: ~30 giây

---

## BƯỚC 6: Install NextAuth và dependencies

```powershell
npm install next-auth@5.0.0-beta.25
```

**ĐỢI**: ~1 phút

```powershell
npm install bcryptjs @types/bcryptjs
```

**ĐỢI**: ~30 giây

```powershell
npm install zustand zod
```

**ĐỢI**: ~30 giây

---

## BƯỚC 7: Generate Prisma Client

```powershell
npx prisma generate
```

**KIỂM TRA**: Nếu thành công, bạn sẽ thấy:
```
✔ Generated Prisma Client
```

**NẾU LỖI**: "url is no longer supported"
→ Prisma vẫn dùng v7, chạy lại bước 5!

---

## BƯỚC 8: Setup Database

```powershell
npx prisma db push --accept-data-loss
```

**KIỂM TRA**: Thành công khi thấy:
```
✔ Your database is now in sync
```

---

## BƯỚC 9: Seed 48 products vào database

```powershell
npx prisma db seed
```

**KIỂM TRA**: Thành công khi thấy:
```
✅ Created 48 products
   - Cakes: 18
   - Cupcakes: 10
   - Cookies: 6
   - Breads: 6
✅ Created admin user
```

**NẾU LỖI**: "bcryptjs not found"
→ Quay lại Bước 6, install lại bcryptjs

---

## BƯỚC 10: Start Development Server

```powershell
npm run dev
```

**KIỂM TRA**: Server chạy thành công khi thấy:
```
▲ Next.js 16.0.3
- Local:    http://localhost:3000
✓ Starting...
✓ Ready in X.Xs
```

**NẾU VẪN LỖI**: Xem phần "Troubleshooting" bên dưới

---

## ✅ KIỂM TRA THÀNH CÔNG

Mở browser: **http://localhost:3000**

Bạn sẽ thấy:
- ✅ Trang chủ với hero image
- ✅ Featured products có ảnh
- ✅ Navigation hoạt động

Test thêm:
- http://localhost:3000/products → 48 sản phẩm với ảnh
- http://localhost:3000/admin → Login page

**Admin credentials**:
- Email: admin@sweetbakery.com
- Password: admin123

---

## 🔍 TROUBLESHOOTING

### Lỗi: "Cannot find module '@prisma/client'"

**Giải pháp**:
```powershell
npm install @prisma/client@5.22.0
npx prisma generate
```

### Lỗi: "Cannot find module 'bcryptjs'"

**Giải pháp**:
```powershell
npm install bcryptjs @types/bcryptjs
```

### Lỗi: "url is no longer supported in schema"

**Giải pháp**:
```powershell
# Kiểm tra version Prisma
npx prisma --version

# Nếu là 7.x.x, cài lại v5:
npm install -D prisma@5.22.0 --force
npm install @prisma/client@5.22.0 --force
npx prisma generate
```

### Lỗi: "different slug names" (route conflict)

**Giải pháp**:
```powershell
# Xóa cache Next.js
Remove-Item -Recurse -Force .next
npm run dev
```

### Server chạy nhưng trang trắng

**Giải pháp**:
```powershell
# Check console trong browser (F12)
# Nếu thấy lỗi 404 images:

# Verify images exist
Get-ChildItem public\images -Recurse | Measure-Object

# Phải thấy ~42 files
```

### Port 3000 đã được dùng

**Giải pháp**:
```powershell
# Tìm process đang dùng port
Get-Process -Name node

# Kill process
Stop-Process -Name node -Force

# Hoặc dùng port khác
npm run dev -- -p 3001
```

---

## 📊 VERIFICATION CHECKLIST

Sau khi server chạy, check list này:

### Database:
```powershell
npx prisma studio
```
- [ ] Mở http://localhost:5555
- [ ] Thấy 48 products trong bảng Product
- [ ] Thấy 4 categories trong bảng Category
- [ ] Thấy 1 user (admin) trong bảng User

### Images:
```powershell
Get-ChildItem public\images\products -Recurse -File | Measure-Object
```
- [ ] Count = 36 files (product images)
- [ ] Có folders: cakes, cupcakes, cookies, breads

### Pages (trong browser):
- [ ] Homepage loads (hero, products, categories)
- [ ] /products → Grid với 48 products
- [ ] /products/banh-chocolate-deluxe → Detail page
- [ ] /cart → Empty cart page
- [ ] /admin → Login page

---

## 🎯 TÓM TẮT NHANH

Nếu đã đọc hết và hiểu rõ, chạy theo thứ tự:

```powershell
# 1. Stop và clean
# Ctrl+C để stop server
Remove-Item -Recurse -Force .next, node_modules -ErrorAction SilentlyContinue
Remove-Item package-lock.json -ErrorAction SilentlyContinue

# 2. Install
npm install
npm install -D prisma@5.22.0
npm install @prisma/client@5.22.0 next-auth@5.0.0-beta.25 bcryptjs @types/bcryptjs zustand

# 3. Setup
npx prisma generate
npx prisma db push --accept-data-loss
npx prisma db seed

# 4. Run
npm run dev
```

**RỒI ĐỢI SAU MỖI LỆNH!** Không chạy liền một lúc!

---

## ⏱️ THỜI GIAN DỰ KIẾN

- Bước 1-3 (Clean): 1 phút
- Bước 4-6 (Install): 4-5 phút
- Bước 7-9 (Setup): 2 phút
- Bước 10 (Start): 30 giây

**TỔNG**: ~8 phút

---

## 📞 HỖ TRỢ

Nếu bị stuck ở bước nào, check:
1. ERROR_ANALYSIS.md - Giải thích chi tiết các lỗi
2. Terminal output - Copy full error message
3. Browser console (F12) - Check lỗi frontend

**LƯU Ý**: Phần lớn lỗi là do:
- Chạy nhiều lệnh cùng lúc
- Không đợi lệnh trước hoàn tất
- Dùng Prisma v7 thay vì v5

Chậm mà chắc! 🐢💨

---

**STATUS FILE CREATED**: 2025-11-20
**PROJECT**: Sweet Bakery - Cake Shop
**42 IMAGES** | **48 PRODUCTS** | **READY TO GO** 🎂
