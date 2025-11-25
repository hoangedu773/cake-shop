import { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductGallery from "@/components/features/products/product-gallery";
import ProductInfo from "@/components/features/products/product-info";
import ProductGrid from "@/components/features/products/product-grid";
import Breadcrumb from "@/components/shared/breadcrumb";
import SectionHeading from "@/components/shared/section-heading";
import { getProductBySlug, getProducts } from "@/lib/actions/products";

interface ProductPageProps {
    params: Promise<{
        slug: string;
    }>;
}

export async function generateMetadata({ params }: ProductPageProps): Promise<Metadata> {
    const { slug } = await params;
    const product = await getProductBySlug(slug);

    if (!product) {
        return {
            title: "Không tìm thấy sản phẩm",
        };
    }

    return {
        title: `${product.name} - Sweet Bakery`,
        description: product.description,
    };
}

export default async function ProductPage({ params }: ProductPageProps) {
    const { slug } = await params;
    const product = await getProductBySlug(slug);

    if (!product) {
        notFound();
    }

    // Related products (excluding current product)
    // Note: We need to fetch products by category. 
    // Since getProducts accepts category slug, we need to ensure product.category has a slug.
    // The product object from getProductBySlug includes category.
    const { products: relatedProductsData } = await getProducts({
        limit: 4,
        category: product.category?.slug
    });

    const relatedProducts = relatedProductsData.filter((p: any) => p.id !== product.id);

    return (
        <div className="container mx-auto px-4 py-8">
            <Breadcrumb
                items={[
                    { label: "Sản phẩm", href: "/products" },
                    { label: product.name },
                ]}
                className="mb-8"
            />

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12 mb-16">
                <ProductGallery images={product.images || [product.image]} />
                <ProductInfo product={product} />
            </div>

            {/* Tabs Section */}
            <div className="mb-16">
                <div className="border-b border-gray-200 dark:border-gray-700 mb-8">
                    <div className="flex gap-8 overflow-x-auto">
                        <button className="pb-4 border-b-2 border-primary font-bold text-primary whitespace-nowrap">
                            Mô Tả Chi Tiết
                        </button>
                        <button className="pb-4 border-b-2 border-transparent font-medium text-text-light/60 dark:text-text-dark/60 hover:text-primary whitespace-nowrap transition-colors">
                            Thành Phần
                        </button>
                        <button className="pb-4 border-b-2 border-transparent font-medium text-text-light/60 dark:text-text-dark/60 hover:text-primary whitespace-nowrap transition-colors">
                            Đánh Giá ({product.reviews?.length || 0})
                        </button>
                        <button className="pb-4 border-b-2 border-transparent font-medium text-text-light/60 dark:text-text-dark/60 hover:text-primary whitespace-nowrap transition-colors">
                            Chính Sách Giao Hàng
                        </button>
                    </div>
                </div>

                <div className="prose dark:prose-invert max-w-none text-text-light/80 dark:text-text-dark/80">
                    <p>{product.description}</p>
                    <p>
                        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
                        Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
                    </p>
                    <ul>
                        <li>Nguyên liệu tươi ngon 100%</li>
                        <li>Không chất bảo quản</li>
                        <li>Được làm thủ công trong ngày</li>
                    </ul>
                </div>
            </div>

            {/* Related Products */}
            {relatedProducts.length > 0 && (
                <section>
                    <SectionHeading title="Sản Phẩm Liên Quan" subtitle="Có Thể Bạn Cũng Thích" />
                    <ProductGrid products={relatedProducts} />
                </section>
            )}
        </div>
    );
}
