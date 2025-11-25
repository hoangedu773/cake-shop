export default function CartLoading() {
    return (
        <div className="container mx-auto px-4 py-8 animate-pulse">
            <div className="h-8 w-48 bg-gray-200 dark:bg-gray-700 rounded mb-8" />

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Cart Items Skeleton */}
                <div className="lg:col-span-2 space-y-4">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="flex gap-4 p-4 bg-white dark:bg-gray-800 rounded-lg">
                            <div className="w-24 h-24 bg-gray-200 dark:bg-gray-700 rounded" />
                            <div className="flex-1 space-y-2">
                                <div className="h-6 w-3/4 bg-gray-200 dark:bg-gray-700 rounded" />
                                <div className="h-4 w-1/2 bg-gray-200 dark:bg-gray-700 rounded" />
                                <div className="h-4 w-1/4 bg-gray-200 dark:bg-gray-700 rounded" />
                            </div>
                        </div>
                    ))}
                </div>

                {/* Summary Skeleton */}
                <div className="bg-white dark:bg-gray-800 rounded-lg p-6 space-y-4 h-fit">
                    <div className="h-6 w-32 bg-gray-200 dark:bg-gray-700 rounded" />
                    <div className="space-y-2">
                        {[...Array(3)].map((_, i) => (
                            <div key={i} className="flex justify-between">
                                <div className="h-4 w-24 bg-gray-200 dark:bg-gray-700 rounded" />
                                <div className="h-4 w-20 bg-gray-200 dark:bg-gray-700 rounded" />
                            </div>
                        ))}
                    </div>
                    <div className="h-12 w-full bg-gray-200 dark:bg-gray-700 rounded-lg" />
                </div>
            </div>
        </div>
    );
}
