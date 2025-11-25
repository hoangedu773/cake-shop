import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

async function main() {
    console.log('🌱 Starting database seed...');

    // Clear existing data
    await prisma.product.deleteMany();
    await prisma.category.deleteMany();
    await prisma.user.deleteMany();

    console.log('🗑️  Cleared existing data');

    // Create Categories with real images
    const categories = await Promise.all([
        prisma.category.create({
            data: {
                name: 'Bánh Kem Cao Cấp',
                slug: 'banh-kem-cao-cap',
                image: '/images/categories/cakes-category.jpg'
            }
        }),
        prisma.category.create({
            data: {
                name: 'Cupcakes',
                slug: 'cupcakes',
                image: '/images/categories/cupcakes-category.jpg'
            }
        }),
        prisma.category.create({
            data: {
                name: 'Cookies & Bánh Quy',
                slug: 'cookies-banh-quy',
                image: '/images/categories/cookies-category.jpg'
            }
        }),
        prisma.category.create({
            data: {
                name: 'Bánh Mì & Pastries',
                slug: 'banh-mi-pastries',
                image: '/images/categories/breads-category.jpg'
            }
        }),
    ]);

    console.log('✅ Created 4 categories');

    // Create Products - CAKES
    const cakeProducts = [
        {
            name: 'Bánh Chocolate Deluxe',
            slug: 'banh-chocolate-deluxe',
            description: 'Bánh chocolate cao cấp với lớp ganache mịn màng, cốt bánh chocolate đậm đà. Thích hợp cho những dịp đặc biệt.',
            price: 480000,
            originalPrice: 580000,
            images: JSON.stringify(['/images/products/cakes/chocolate-deluxe-1.jpg']),
            stock: 15,
            categoryId: categories[0].id,
            rating: 4.9,
            reviewCount: 145,
            isBestSeller: true,
            isSale: true,
        },
        {
            name: 'Tiramisu Cổ Điển',
            slug: 'tiramisu-co-dien',
            description: 'Tiramisu truyền thống Ý với phô mai mascarpone, cà phê espresso đậm đà, bột cacao nguyên chất.',
            price: 420000,
            originalPrice: 520000,
            images: JSON.stringify(['/images/products/cakes/tiramisu-classic-1.jpg']),
            stock: 18,
            categoryId: categories[0].id,
            rating: 4.8,
            reviewCount: 132,
            isSale: true,
        },
        {
            name: 'Bánh Entremet Dâu Tây',
            slug: 'banh-entremet-dau-tay',
            description: 'Bánh entremet cao cấp với lớp mousse dâu tây tươi mát, bánh bông lan mềm mịn, trang trí dâu tây Đà Lạt.',
            price: 450000,
            images: JSON.stringify(['/images/products/cakes/strawberry-entremet-1.jpg']),
            stock: 12,
            categoryId: categories[0].id,
            rating: 4.7,
            reviewCount: 98,
            isNew: true,
        },
        {
            name: 'Red Velvet Sang Trọng',
            slug: 'red-velvet-sang-trong',
            description: 'Bánh red velvet với cream cheese frosting mịn màng, màu đỏ quyến rũ, hương vani nhẹ nhàng.',
            price: 480000,
            images: JSON.stringify(['/images/products/cakes/red-velvet-luxury-1.jpg']),
            stock: 10,
            categoryId: categories[0].id,
            rating: 4.9,
            reviewCount: 156,
            isBestSeller: true,
        },
        {
            name: 'Bánh Mousse Chanh Dây',
            slug: 'banh-mousse-chanh-day',
            description: 'Mousse chanh dây nhiệt đới với vị chua ngọt hài hòa, lớp bánh bông lan xốp mềm.',
            price: 380000,
            images: JSON.stringify(['/images/products/cakes/passion-mousse-1.jpg']),
            stock: 20,
            categoryId: categories[0].id,
            rating: 4.6,
            reviewCount: 87,
        },
        {
            name: 'Bánh Kem Vanilla Tươi',
            slug: 'banh-kem-vanilla-tuoi',
            description: 'Bánh kem vanilla cổ điển với kem tươi béo ngậy, cốt bánh bông lan mềm mịn.',
            price: 350000,
            images: JSON.stringify(['/images/products/cakes/vanilla-cream-1.jpg']),
            stock: 25,
            categoryId: categories[0].id,
            rating: 4.5,
            reviewCount: 112,
        },
        {
            name: 'Bánh Matcha Layer',
            slug: 'banh-matcha-layer',
            description: 'Bánh matcha Nhật Bản với nhiều lớp bánh và kem matcha thơm ngon, vị đắng nhẹ đặc trưng.',
            price: 420000,
            images: JSON.stringify(['/images/products/cakes/matcha-layer-1.jpg']),
            stock: 14,
            categoryId: categories[0].id,
            rating: 4.7,
            reviewCount: 94,
            isNew: true,
        },
        {
            name: 'Bánh Opera Cà Phê',
            slug: 'banh-opera-ca-phe',
            description: 'Opera cake Pháp với lớp cà phê đậm đà, chocolate ganache và almond sponge.',
            price: 460000,
            images: JSON.stringify(['/images/products/cakes/coffee-opera-1.jpg']),
            stock: 12,
            categoryId: categories[0].id,
            rating: 4.8,
            reviewCount: 78,
        },
        {
            name: 'Tart Chanh Vàng',
            slug: 'tart-chanh-vang',
            description: 'Tart chanh với lớp custard chanh mịn màng, vỏ bánh giòn tan, vị chua ngọt cân bằng.',
            price: 320000,
            images: JSON.stringify(['/images/products/cakes/lemon-tart-1.jpg']),
            stock: 18,
            categoryId: categories[0].id,
            rating: 4.6,
            reviewCount: 102,
        },
        {
            name: 'Black Forest Truyền Thống',
            slug: 'black-forest-truyen-thong',
            description: 'Bánh Black Forest cổ điển với cherry tươi, kem tươi, chocolate và rượu Kirsch.',
            price: 440000,
            images: JSON.stringify(['/images/products/cakes/black-forest-1.jpg']),
            stock: 15,
            categoryId: categories[0].id,
            rating: 4.7,
            reviewCount: 125,
        },
        {
            name: 'Bánh Mirror Xoài',
            slug: 'banh-mirror-xoai',
            description: 'Bánh mousse xoài với lớp mirror glaze bóng loáng, vị xoài tươi ngọt tự nhiên.',
            price: 480000,
            images: JSON.stringify(['/images/products/cakes/mango-mirror-1.jpg']),
            stock: 10,
            categoryId: categories[0].id,
            rating: 4.9,
            reviewCount: 88,
            isBestSeller: true,
        },
        {
            name: 'Mousse Dâu Tằm',
            slug: 'mousse-dau-tam',
            description: 'Mousse dâu tằm mát lạnh với vị chua ngọt độc đáo, trang trí dâu tằm tươi.',
            price: 380000,
            images: JSON.stringify(['/images/products/cakes/raspberry-mousse-1.jpg']),
            stock: 16,
            categoryId: categories[0].id,
            rating: 4.6,
            reviewCount: 76,
        },
        {
            name: 'Bánh Caramel Macchiato',
            slug: 'banh-caramel-macchiato',
            description: 'Bánh inspired by cà phê caramel macchiato với lớp caramel thơm béo, espresso đậm đà.',
            price: 420000,
            images: JSON.stringify(['/images/products/cakes/caramel-macchiato-1.jpg']),
            stock: 14,
            categoryId: categories[0].id,
            rating: 4.8,
            reviewCount: 91,
        },
        {
            name: 'Blueberry Cheesecake',
            slug: 'blueberry-cheesecake',
            description: 'Cheesecake New York với blueberry compote tươi ngon, lớp cream cheese mịn màng.',
            price: 450000,
            images: JSON.stringify(['/images/products/cakes/blueberry-cheesecake-1.jpg']),
            stock: 12,
            categoryId: categories[0].id,
            rating: 4.9,
            reviewCount: 134,
            isBestSeller: true,
        },
        {
            name: 'Bánh Hazelnut Praline',
            slug: 'banh-hazelnut-praline',
            description: 'Bánh hazelnut praline với lớp nut paste thơm bùi, chocolate giòn tan.',
            price: 480000,
            images: JSON.stringify(['/images/products/cakes/hazelnut-praline-1.jpg']),
            stock: 10,
            categoryId: categories[0].id,
            rating: 4.7,
            reviewCount: 82,
        },
        {
            name: 'Bánh Rose Lychee',
            slug: 'banh-rose-lychee',
            description: 'Bánh kết hợp hương hoa hồng tinh tế với vị vải tươi mát, trang trí cánh hoa hồng.',
            price: 460000,
            images: JSON.stringify(['/images/products/cakes/rose-lychee-1.jpg']),
            stock: 12,
            categoryId: categories[0].id,
            rating: 4.8,
            reviewCount: 95,
            isNew: true,
        },
        {
            name: 'Bánh Coconut Pandan',
            slug: 'banh-coconut-pandan',
            description: 'Bánh lá dứa dừa với hương thơm đặc trưng, mousse dừa béo ngậy.',
            price: 390000,
            images: JSON.stringify(['/images/products/cakes/coconut-pandan-1.jpg']),
            stock: 16,
            categoryId: categories[0].id,
            rating: 4.6,
            reviewCount: 73,
        },
        {
            name: 'Earl Grey Lavender',
            slug: 'earl-grey-lavender',
            description: 'Bánh earl grey kết hợp lavender nhẹ nhàng, thơm dịu, thanh tao.',
            price: 420000,
            images: JSON.stringify(['/images/products/cakes/earl-grey-lavender-1.jpg']),
            stock: 14,
            categoryId: categories[0].id,
            rating: 4.7,
            reviewCount: 68,
        },
    ];

    // Create Products - CUPCAKES
    const cupcakeProducts = [
        {
            name: 'Cupcake Vanilla Cổ Điển',
            slug: 'cupcake-vanilla-co-dien',
            description: 'Cupcake vanilla với kem bơ vanilla mềm mịn, trang trí sprinkles màu sắc.',
            price: 35000,
            images: JSON.stringify(['/images/products/cupcakes/vanilla-cupcake-1.jpg']),
            stock: 50,
            categoryId: categories[1].id,
            rating: 4.5,
            reviewCount: 210,
        },
        {
            name: 'Cupcake Chocolate Đậm Đà',
            slug: 'cupcake-chocolate-dam-da',
            description: 'Cupcake chocolate với kem bơ chocolate béo ngậy, trang trí chocolate shavings.',
            price: 38000,
            images: JSON.stringify(['/images/products/cupcakes/chocolate-cupcake-1.jpg']),
            stock: 45,
            categoryId: categories[1].id,
            rating: 4.7,
            reviewCount: 256,
            isBestSeller: true,
        },
        {
            name: 'Cupcake Dâu Tây Tươi',
            slug: 'cupcake-dau-tay-tuoi',
            description: 'Cupcake với dâu tây tươi Đà Lạt, kem bơ hương dâu thơm ngon.',
            price: 40000,
            images: JSON.stringify(['/images/products/cupcakes/strawberry-cupcake-1.jpg']),
            stock: 40,
            categoryId: categories[1].id,
            rating: 4.6,
            reviewCount: 189,
        },
        {
            name: 'Cupcake Chanh Tươi Mát',
            slug: 'cupcake-chanh-tuoi-mat',
            description: 'Cupcake chanh với vị chua ngọt cân bằng, kem bơ chanh nhẹ nhàng.',
            price: 38000,
            images: JSON.stringify(['/images/products/cupcakes/lemon-cupcake-1.jpg']),
            stock: 42,
            categoryId: categories[1].id,
            rating: 4.5,
            reviewCount: 167,
        },
        {
            name: 'Cupcake Red Velvet Mini',
            slug: 'cupcake-red-velvet-mini',
            description: 'Cupcake red velvet với cream cheese frosting, màu đỏ đẹp mắt.',
            price: 42000,
            images: JSON.stringify(['/images/products/cupcakes/red-velvet-cupcake-1.jpg']),
            stock: 38,
            categoryId: categories[1].id,
            rating: 4.8,
            reviewCount: 198,
            isNew: true,
        },
        {
            name: 'Cupcake Matcha Nhật',
            slug: 'cupcake-matcha-nhat',
            description: 'Cupcake matcha Nhật Bản với vị đắng nhẹ đặc trưng, kem bơ matcha mịn màng.',
            price: 42000,
            images: JSON.stringify(['/images/products/cupcakes/matcha-cupcake-1.jpg']),
            stock: 35,
            categoryId: categories[1].id,
            rating: 4.6,
            reviewCount: 145,
        },
        {
            name: 'Cupcake Cookies & Cream',
            slug: 'cupcake-cookies-cream',
            description: 'Cupcake oreo với bánh chocolate, kem bơ vanilla và oreo crumbs.',
            price: 40000,
            images: JSON.stringify(['/images/products/cupcakes/cookies-cream-cupcake-1.jpg']),
            stock: 44,
            categoryId: categories[1].id,
            rating: 4.7,
            reviewCount: 234,
            isBestSeller: true,
        },
        {
            name: 'Cupcake Salted Caramel',
            slug: 'cupcake-salted-caramel',
            description: 'Cupcake caramel muối với vị ngọt béo và chút mặn tinh tế.',
            price: 42000,
            images: JSON.stringify(['/images/products/cupcakes/salted-caramel-cupcake-1.jpg']),
            stock: 36,
            categoryId: categories[1].id,
            rating: 4.8,
            reviewCount: 176,
        },
        {
            name: 'Cupcake Mocha Cà Phê',
            slug: 'cupcake-mocha-ca-phe',
            description: 'Cupcake mocha kết hợp chocolate và cà phê espresso đậm đà.',
            price: 40000,
            images: JSON.stringify(['/images/products/cupcakes/mocha-cupcake-1.jpg']),
            stock: 38,
            categoryId: categories[1].id,
            rating: 4.6,
            reviewCount: 154,
        },
        {
            name: 'Cupcake Blueberry',
            slug: 'cupcake-blueberry',
            description: 'Cupcake blueberry với quả việt quất tươi, kem bơ hương berry.',
            price: 42000,
            images: JSON.stringify(['/images/products/cupcakes/blueberry-cupcake-1.jpg']),
            stock: 40,
            categoryId: categories[1].id,
            rating: 4.7,
            reviewCount: 182,
        },
    ];

    // Create Products - COOKIES
    const cookieProducts = [
        {
            name: 'Cookie Chocolate Chip',
            slug: 'cookie-chocolate-chip',
            description: 'Cookie cổ điển với chocolate chips, giòn tan, thơm bơ.',
            price: 120000,
            images: JSON.stringify(['/images/products/cookies/chocolate-chip-cookie-1.jpg']),
            stock: 30,
            categoryId: categories[2].id,
            rating: 4.6,
            reviewCount: 187,
            isBestSeller: true,
        },
        {
            name: 'Macaron Pháp Nhiều Vị',
            slug: 'macaron-phap-nhieu-vi',
            description: 'Set macaron Pháp với 6 vị: vanilla, chocolate, strawberry, lemon, matcha, raspberry.',
            price: 180000,
            images: JSON.stringify(['/images/products/cookies/macaron-assorted-1.jpg']),
            stock: 25,
            categoryId: categories[2].id,
            rating: 4.9,
            reviewCount: 245,
            isBestSeller: true,
        },
        {
            name: 'Cookie Yến Mạch Nho Khô',
            slug: 'cookie-yen-mach-nho-kho',
            description: 'Cookie yến mạch healthy với nho khô, ít đường, nhiều chất xơ.',
            price: 110000,
            images: JSON.stringify(['/images/products/cookies/oatmeal-raisin-cookie-1.jpg']),
            stock: 35,
            categoryId: categories[2].id,
            rating: 4.4,
            reviewCount: 132,
        },
        {
            name: 'Double Chocolate Cookie',
            slug: 'double-chocolate-cookie',
            description: 'Cookie chocolate đen với white chocolate chips, đậm đà cực kỳ.',
            price: 130000,
            images: JSON.stringify(['/images/products/cookies/double-chocolate-cookie-1.jpg']),
            stock: 28,
            categoryId: categories[2].id,
            rating: 4.7,
            reviewCount: 198,
        },
        {
            name: 'Cookie Matcha Nhật Bản',
            slug: 'cookie-matcha-nhat-ban',
            description: 'Cookie matcha với vị đắng nhẹ, thơm trà xanh Nhật Bản.',
            price: 140000,
            images: JSON.stringify(['/images/products/cookies/matcha-cookie-1.jpg']),
            stock: 25,
            categoryId: categories[2].id,
            rating: 4.5,
            reviewCount: 156,
        },
        {
            name: 'Biscotti Hạnh Nhân',
            slug: 'biscotti-hanh-nhan',
            description: 'Biscotti Ý giòn tan với hạnh nhân, thích hợp nhúng cà phê.',
            price: 150000,
            images: JSON.stringify(['/images/products/cookies/almond-biscotti-1.jpg']),
            stock: 22,
            categoryId: categories[2].id,
            rating: 4.6,
            reviewCount: 143,
        },
    ];

    // Create Products - BREADS
    const breadProducts = [
        {
            name: 'Croissant Bơ Pháp',
            slug: 'croissant-bo-phap',
            description: 'Croissant Pháp truyền thống với nhiều lớp bơ thơm, giòn tan, mềm mại.',
            price: 45000,
            images: JSON.stringify(['/images/products/breads/croissant-butter-1.jpg']),
            stock: 40,
            categoryId: categories[3].id,
            rating: 4.8,
            reviewCount: 312,
            isBestSeller: true,
        },
        {
            name: 'Bánh Mì Sourdough',
            slug: 'banh-mi-sourdough',
            description: 'Bánh mì sourdough lên men tự nhiên, vỏ giòn, ruột xốp, hương vị đặc trưng.',
            price: 85000,
            images: JSON.stringify(['/images/products/breads/sourdough-artisan-1.jpg']),
            stock: 20,
            categoryId: categories[3].id,
            rating: 4.7,
            reviewCount: 167,
            isNew: true,
        },
        {
            name: 'Baguette Pháp Truyền Thống',
            slug: 'baguette-phap-truyen-thong',
            description: 'Baguette Pháp với vỏ vàng giòn, ruột mềm, hương thơm đặc trưng.',
            price: 35000,
            images: JSON.stringify(['/images/products/breads/baguette-french-1.jpg']),
            stock: 35,
            categoryId: categories[3].id,
            rating: 4.6,
            reviewCount: 198,
        },
        {
            name: 'Cinnamon Roll Quế',
            slug: 'cinnamon-roll-que',
            description: 'Bánh cuộn quế với lớp cream cheese frosting, thơm quế nồng nàn.',
            price: 55000,
            images: JSON.stringify(['/images/products/breads/cinnamon-roll-1.jpg']),
            stock: 30,
            categoryId: categories[3].id,
            rating: 4.9,
            reviewCount: 234,
            isBestSeller: true,
        },
        {
            name: 'Danish Pastry Hoa Quả',
            slug: 'danish-pastry-hoa-qua',
            description: 'Danish pastry với custard và hoa quả tươi, vỏ giòn tan nhiều lớp.',
            price: 48000,
            images: JSON.stringify(['/images/products/breads/danish-pastry-1.jpg']),
            stock: 28,
            categoryId: categories[3].id,
            rating: 4.7,
            reviewCount: 176,
        },
        {
            name: 'Pain au Chocolat',
            slug: 'pain-au-chocolat',
            description: 'Bánh sừng bò chocolate với thanh chocolate đen đậm đà bên trong.',
            price: 48000,
            images: JSON.stringify(['/images/products/breads/pain-chocolat-1.jpg']),
            stock: 32,
            categoryId: categories[3].id,
            rating: 4.8,
            reviewCount: 203,
        },
    ];

    // Insert all products
    const allProducts = [...cakeProducts, ...cupcakeProducts, ...cookieProducts, ...breadProducts];

    for (const productData of allProducts) {
        await prisma.product.create({ data: productData });
    }

    console.log(`✅ Created ${allProducts.length} products`);
    console.log(`   - Cakes: ${cakeProducts.length}`);
    console.log(`   - Cupcakes: ${cupcakeProducts.length}`);
    console.log(`   - Cookies: ${cookieProducts.length}`);
    console.log(`   - Breads: ${breadProducts.length}`);

    // Create Admin User
    const bcrypt = await import('bcryptjs');
    const hashedPassword = await bcrypt.hash('admin123', 10);

    await prisma.user.create({
        data: {
            name: 'Admin',
            email: 'admin@sweetbakery.com',
            password: hashedPassword,
            role: 'admin',
        },
    });

    console.log('✅ Created admin user');
    console.log('📧 Email: admin@sweetbakery.com');
    console.log('🔑 Password: admin123');

    console.log('\n🎉 Database seeded successfully with intelligent image mapping!');
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
