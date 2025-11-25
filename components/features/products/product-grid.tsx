import { Product } from "@/types/product";
import ProductCard from "./product-card";
import { cn } from "@/lib/utils";

interface ProductGridProps {
    products: Product[];
    isLoading?: boolean;
    className?: string;
}

export default function ProductGrid({ products, isLoading = false, className }: ProductGridProps) {
    // Loading Skeleton
    if (isLoading) {
        return (
            <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", className)}>
                {[...Array(8)].map((_, index) => (
                    <div
                        key={index}
                        className="bg-card-light dark:bg-card-dark rounded-xl overflow-hidden shadow-sm animate-pulse"
                    >
                        <div className="aspect-square bg-gray-200 dark:bg-gray-700" />
                        <div className="p-4 space-y-3">
                            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-full mt-4" />
                        </div>
                    </div>
                ))}
            </div>
        );
    }

    // Empty State
    if (products.length === 0) {
        return (
            <div className="flex flex-col items-center justify-center py-20 text-center border-2 border-dashed border-primary/20 rounded-xl">
                <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                    <span className="text-4xl">🍰</span>
                </div>
                <h3 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">
                    Không tìm thấy sản phẩm nào
                </h3>
                <p className="text-text-light/60 dark:text-text-dark/60 max-w-md">
                    Thử thay đổi bộ lọc hoặc tìm kiếm với từ khóa khác nhé.
                </p>
            </div>
        );
    }

    // Product Grid
    return (
        <div className={cn("grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6", className)}>
            {products.map((product) => (
                <ProductCard key={product.id} product={product} />
            ))}
        </div>
    );
}
