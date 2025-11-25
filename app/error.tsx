"use client";

import { useEffect } from "react";
import Link from "next/link";

export default function Error({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Error:", error);
    }, [error]);

    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-background-light dark:bg-background-dark">
            <div className="max-w-md w-full text-center space-y-6">
                <div className="space-y-2">
                    <h1 className="text-6xl font-heading font-bold text-primary">Oops!</h1>
                    <h2 className="text-2xl font-bold text-text-light dark:text-text-dark">
                        Đã có lỗi xảy ra
                    </h2>
                    <p className="text-text-light/70 dark:text-text-dark/70">
                        Rất tiếc, đã có lỗi không mong muốn xảy ra. Vui lòng thử lại hoặc quay về trang chủ.
                    </p>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={reset}
                        className="px-6 py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors"
                    >
                        Thử lại
                    </button>
                    <Link
                        href="/"
                        className="px-6 py-3 bg-white dark:bg-gray-800 text-text-light dark:text-text-dark border border-gray-200 dark:border-gray-700 rounded-lg font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                        Về trang chủ
                    </Link>
                </div>

                {process.env.NODE_ENV === "development" && (
                    <details className="mt-8 text-left">
                        <summary className="cursor-pointer text-sm text-text-light/60 dark:text-text-dark/60 hover:text-primary">
                            Chi tiết lỗi (Development)
                        </summary>
                        <pre className="mt-2 p-4 bg-gray-100 dark:bg-gray-900 rounded text-xs overflow-auto">
                            {error.message}
                        </pre>
                    </details>
                )}
            </div>
        </div>
    );
}
