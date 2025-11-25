"use client";

import { useEffect } from "react";

export default function GlobalError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error("Global Error:", error);
    }, [error]);

    return (
        <html lang="vi">
            <body>
                <div className="min-h-screen flex items-center justify-center px-4 bg-gray-50">
                    <div className="max-w-md w-full text-center space-y-6">
                        <h1 className="text-6xl font-bold text-red-500">500</h1>
                        <h2 className="text-2xl font-bold text-gray-900">
                            Lỗi hệ thống
                        </h2>
                        <p className="text-gray-600">
                            Đã xảy ra lỗi nghiêm trọng. Vui lòng thử lại sau.
                        </p>
                        <button
                            onClick={reset}
                            className="px-6 py-3 bg-red-500 text-white rounded-lg font-bold hover:bg-red-600 transition-colors"
                        >
                            Thử lại
                        </button>
                    </div>
                </div>
            </body>
        </html>
    );
}
