import { getProducts } from "@/lib/actions/products";
import ProductGrid from "@/components/features/products/product-grid";
import SectionHeading from "@/components/shared/section-heading";
import { Suspense } from "react";

export const metadata = {
    title: "Tìm kiếm | Sweet Bakery",
    description: "Kết quả tìm kiếm sản phẩm",
};

export default async function SearchPage({
    searchParams,
}: {
    searchParams: { q?: string };
}) {
    const query = searchParams.q || "";
    const { products } = await getProducts({ search: query, limit: 20 });

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeading
                title={`Kết quả tìm kiếm: "${query}"`}
                subtitle={
                    products.length > 0
                        ? `Tìm thấy ${products.length} sản phẩm phù hợp`
                        : "Không tìm thấy sản phẩm nào"
                }
                center
            />

            <div className="mt-8">
                {products.length > 0 ? (
                    <Suspense fallback={<div>Loading...</div>}>
                        <ProductGrid products={products} />
                    </Suspense>
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-500 mb-4">
                            Rất tiếc, chúng tôi không tìm thấy sản phẩm nào phù hợp với từ khóa của bạn.
                        </p>
                        <p className="text-gray-500">
                            Vui lòng thử lại với từ khóa khác hoặc xem danh sách sản phẩm của chúng tôi.
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
}
