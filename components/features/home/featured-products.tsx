import Link from "next/link";
import SectionHeading from "@/components/shared/section-heading";
import ProductGrid from "@/components/features/products/product-grid";
import { Product } from "@/types/product";

interface FeaturedProductsProps {
    products: Product[];
}

export default function FeaturedProducts({ products }: FeaturedProductsProps) {
    // Lấy 4 sản phẩm nổi bật (đã được filter từ server)
    const featuredProducts = products;

    return (
        <section className="py-16 sm:py-24 bg-background-light dark:bg-background-dark">
            <div className="container mx-auto px-4">
                <SectionHeading
                    title="Bestsellers Của Chúng Tôi"
                    subtitle="Sản Phẩm Nổi Bật"
                />

                <ProductGrid products={featuredProducts} />

                <div className="flex justify-center mt-12">
                    <Link
                        href="/products"
                        className="flex items-center justify-center h-12 px-8 bg-transparent border-2 border-primary text-primary rounded-full text-base font-bold hover:bg-primary hover:text-white transition-colors"
                    >
                        Xem Tất Cả Sản Phẩm
                    </Link>
                </div>
            </div>
        </section>
    );
}
