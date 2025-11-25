import Link from "next/link";
import { Home, Search } from "lucide-react";

export default function NotFound() {
    return (
        <div className="min-h-screen flex items-center justify-center px-4 bg-background-light dark:bg-background-dark">
            <div className="max-w-2xl w-full text-center space-y-8">
                {/* 404 Heading */}
                <div className="space-y-4">
                    <h1 className="text-9xl font-heading font-black text-primary">404</h1>
                    <h2 className="text-3xl font-bold text-text-light dark:text-text-dark">
                        Không tìm thấy trang
                    </h2>
                    <p className="text-lg text-text-light/70 dark:text-text-dark/70 max-w-md mx-auto">
                        Rất tiếc, trang bạn đang tìm kiếm không tồn tại hoặc đã bị di chuyển.
                    </p>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <Link
                        href="/"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors shadow-md hover:shadow-lg"
                    >
                        <Home className="size-5" />
                        Về trang chủ
                    </Link>
                    <Link
                        href="/products"
                        className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-white dark:bg-gray-800 text-text-light dark:text-text-dark border border-gray-200 dark:border-gray-700 rounded-lg font-bold hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                    >
                        <Search className="size-5" />
                        Xem sản phẩm
                    </Link>
                </div>

                {/* Decorative */}
                <div className="pt-8">
                    <p className="text-sm text-text-light/50 dark:text-text-dark/50">
                        Hoặc sử dụng thanh tìm kiếm ở trên để tìm sản phẩm bạn cần
                    </p>
                </div>
            </div>
        </div>
    );
}
