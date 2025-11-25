export interface Product {
    id: string;
    name: string;
    slug: string;
    price: number;
    originalPrice?: number;
    rating: number;
    reviewCount: number;
    image: string;
    images?: string[];
    category: string;
    description: string;
    isNew?: boolean;
    isBestSeller?: boolean;
    isSale?: boolean;
    sku?: string;
    ingredients?: string[];
}

export interface CartItem extends Product {
    quantity: number;
    selectedSize?: string;
}

// Dummy data for testing
export const dummyProducts: Product[] = [
    {
        id: "1",
        name: "Bánh Entremet Dâu Tây",
        slug: "banh-entremet-dau-tay",
        price: 450000,
        rating: 5,
        reviewCount: 120,
        image: "/assets/images/image038.jpg",
        images: [
            "/assets/images/image038.jpg",
            "/assets/images/image006.jpg",
            "/assets/images/image003.jpg",
        ],
        category: "Bánh Sinh Nhật",
        description: "Bánh Entremet Dâu Tây với lớp mousse mềm mịn và nhân dâu tây tươi ngon.",
        isBestSeller: true,
    },
    {
        id: "2",
        name: "Tiramisu Cổ Điển",
        slug: "tiramisu-co-dien",
        price: 420000,
        originalPrice: 480000,
        rating: 4.8,
        reviewCount: 85,
        image: "/assets/images/image035.jpg",
        category: "Bánh Sinh Nhật",
        description: "Hương vị Tiramisu Ý truyền thống với cà phê và phô mai Mascarpone.",
        isSale: true,
    },
    {
        id: "3",
        name: "Bánh Mousse Chanh Dây",
        slug: "banh-mousse-chanh-day",
        price: 380000,
        rating: 4.5,
        reviewCount: 50,
        image: "/assets/images/image040.jpg",
        category: "Bánh Tart",
        description: "Vị chua nhẹ của chanh dây kết hợp với lớp kem béo ngậy.",
        isNew: true,
    },
    {
        id: "4",
        name: "Red Velvet Sang Trọng",
        slug: "red-velvet-sang-trong",
        price: 480000,
        rating: 4.9,
        reviewCount: 200,
        image: "/assets/images/image027.jpg",
        category: "Bánh Sinh Nhật",
        description: "Màu đỏ nhung quyến rũ cùng hương vị cacao đậm đà.",
        isBestSeller: true,
    },
    {
        id: "5",
        name: "Cupcake Vanilla",
        slug: "cupcake-vanilla",
        price: 65000,
        rating: 4.7,
        reviewCount: 45,
        image: "/assets/images/image023.jpg",
        category: "Cupcakes",
        description: "Cupcake nhỏ xinh với lớp kem bơ vanilla ngọt ngào.",
    },
    {
        id: "6",
        name: "Bánh Cưới Hoàng Gia",
        slug: "banh-cuoi-hoang-gia",
        price: 3500000,
        rating: 5,
        reviewCount: 10,
        image: "/assets/images/image029.jpg",
        category: "Bánh Cưới",
        description: "Bánh cưới 3 tầng sang trọng cho ngày trọng đại.",
    },
    {
        id: "7",
        name: "Cookies Chocolate Chip",
        slug: "cookies-chocolate-chip",
        price: 120000,
        rating: 4.6,
        reviewCount: 150,
        image: "/assets/images/image026.jpg",
        category: "Cookies",
        description: "Bánh quy giòn tan với những hạt chocolate chip đậm vị.",
    },
    {
        id: "8",
        name: "Macaron Mix Vị",
        slug: "macaron-mix-vi",
        price: 320000,
        originalPrice: 400000,
        rating: 4.8,
        reviewCount: 98,
        image: "/assets/images/image034.jpg",
        category: "Macarons",
        description: "Hộp Macaron đủ màu sắc và hương vị.",
        isSale: true,
    },
];
