export default function ProductDetailSkeleton() {
    return (
        <div className="container mx-auto px-4 py-8 animate-pulse">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
                {/* Gallery Skeleton */}
                <div className="space-y-4">
                    {/* Main Image */}
                    <div className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-2xl relative overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-shimmer" />
                    </div>

                    {/* Thumbnails */}
                    <div className="grid grid-cols-4 gap-4">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="aspect-square bg-gray-200 dark:bg-gray-700 rounded-lg" />
                        ))}
                    </div>
                </div>

                {/* Info Skeleton */}
                <div className="space-y-6">
                    {/* Breadcrumb */}
                    <div className="h-4 w-48 bg-gray-200 dark:bg-gray-700 rounded" />

                    {/* Title */}
                    <div className="space-y-2">
                        <div className="h-8 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="h-8 w-1/2 bg-gray-200 dark:bg-gray-700 rounded" />
                    </div>

                    {/* Rating */}
                    <div className="h-6 w-40 bg-gray-200 dark:bg-gray-700 rounded" />

                    {/* Price */}
                    <div className="space-y-2">
                        <div className="h-10 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="h-6 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
                    </div>

                    {/* Description */}
                    <div className="space-y-2">
                        <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="h-4 w-full bg-gray-200 dark:bg-gray-700 rounded" />
                        <div className="h-4 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
                    </div>

                    {/* Quantity */}
                    <div className="h-12 w-32 bg-gray-200 dark:bg-gray-700 rounded-lg" />

                    {/* Buttons */}
                    <div className="flex gap-4">
                        <div className="h-12 flex-1 bg-gray-200 dark:bg-gray-700 rounded-lg" />
                        <div className="h-12 w-12 bg-gray-200 dark:bg-gray-700 rounded-lg" />
                    </div>
                </div>
            </div>
        </div>
    );
}
