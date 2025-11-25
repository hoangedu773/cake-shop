import Link from "next/link";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { getOrderById } from "@/lib/actions/orders";
import { notFound } from "next/navigation";

interface OrderSuccessPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function OrderSuccessPage({ params }: OrderSuccessPageProps) {
    const { id } = await params;
    const order = await getOrderById(id);

    if (!order) {
        notFound();
    }

    return (
        <div className="container mx-auto px-4 py-16 flex flex-col items-center justify-center text-center">
            <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-6 text-green-600 dark:text-green-400">
                <CheckCircle2 className="w-10 h-10" />
            </div>

            <h1 className="text-3xl font-bold text-text-light dark:text-text-dark mb-4">
                Đặt Hàng Thành Công!
            </h1>

            <p className="text-text-light/60 dark:text-text-dark/60 mb-2 max-w-md">
                Cảm ơn bạn đã mua hàng tại Sweet Bakery. Mã đơn hàng của bạn là:
            </p>

            <div className="bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-lg font-mono font-bold text-lg mb-8">
                #{order.id.slice(-8).toUpperCase()}
            </div>

            <p className="text-text-light/60 dark:text-text-dark/60 mb-8 max-w-md">
                Chúng tôi sẽ sớm liên hệ với bạn để xác nhận đơn hàng.
                Thông tin chi tiết về đơn hàng đã được gửi đến email của bạn.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
                <Link
                    href="/orders"
                    className="px-8 py-3 border border-gray-300 dark:border-gray-700 rounded-full font-bold hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                    Xem Đơn Hàng
                </Link>
                <Link
                    href="/products"
                    className="px-8 py-3 bg-primary text-white rounded-full font-bold hover:bg-primary/90 transition-colors flex items-center gap-2"
                >
                    Tiếp Tục Mua Sắm
                    <ArrowRight className="w-4 h-4" />
                </Link>
            </div>
        </div>
    );
}
