import ProductGridSkeleton from "@/components/ui/skeletons/product-grid-skeleton";

export default function ProductsLoading() {
    return (
        <div className="container mx-auto px-4 py-8">
            {/* Breadcrumb Skeleton */}
            <div className="mb-6 h-4 w-48 bg-gray-200 dark:bg-gray-700 rounded animate-pulse" />

            {/* Header Skeleton */}
            <div className="mb-8 space-y-2 animate-pulse">
                <div className="h-8 w-64 bg-gray-200 dark:bg-gray-700 rounded" />
                <div className="h-4 w-48 bg-gray-200 dark:bg-gray-700 rounded" />
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Filters Skeleton */}
                <aside className="lg:w-64 space-y-4 animate-pulse">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="space-y-2">
                            <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
                            <div className="h-20 bg-gray-200 dark:bg-gray-700 rounded" />
                        </div>
                    ))}
                </aside>

                {/* Products Grid */}
                <div className="flex-1">
                    <ProductGridSkeleton count={12} />
                </div>
            </div>
        </div>
    );
}
