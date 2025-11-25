export default function ProductCardSkeleton() {
    return (
        <div className="group relative bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 animate-pulse">
            {/* Image Skeleton */}
            <div className="relative aspect-square bg-gray-200 dark:bg-gray-700">
                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-gray-700 dark:via-gray-600 dark:to-gray-700 animate-shimmer" />
            </div>

            {/* Content Skeleton */}
            <div className="p-4 space-y-3">
                {/* Category */}
                <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded" />

                {/* Title */}
                <div className="h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />

                {/* Rating */}
                <div className="flex items-center gap-2">
                    <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
                </div>

                {/* Price */}
                <div className="flex items-center gap-2">
                    <div className="h-6 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
                    <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
                </div>

                {/* Button */}
                <div className="h-10 w-full bg-gray-200 dark:bg-gray-700 rounded-lg" />
            </div>
        </div>
    );
}
