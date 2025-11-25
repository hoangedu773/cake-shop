"use client";

import { useEffect } from "react";
import { AlertCircle } from "lucide-react";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center text-center">
            <div className="size-16 bg-red-100 dark:bg-red-900/20 rounded-full flex items-center justify-center mb-6 text-red-600 dark:text-red-400">
                <AlertCircle className="size-8" />
            </div>
            <h2 className="text-2xl font-bold text-text-light dark:text-text-dark mb-2">
                Đã xảy ra lỗi!
            </h2>
            <p className="text-text-light/60 dark:text-text-dark/60 mb-8 max-w-md">
                Chúng tôi gặp sự cố khi tải danh sách sản phẩm. Vui lòng thử lại sau.
            </p>
            <button
                onClick={() => reset()}
                className="px-6 py-3 bg-primary text-white font-bold rounded-full hover:bg-primary/90 transition-colors"
            >
                Thử lại
            </button>
        </div>
    );
}
