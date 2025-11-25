import { auth } from "@/auth";
import { getOrders } from "@/lib/actions/orders";
import { redirect } from "next/navigation";
import Link from "next/link";
import { formatDate, formatPrice } from "@/lib/utils";
import { Package, ChevronRight } from "lucide-react";

export default async function OrdersPage() {
    const session = await auth();

    if (!session?.user) {
        redirect("/login?callbackUrl=/orders");
    }

    const orders = await getOrders(session.user.id!);

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <h1 className="text-3xl font-bold mb-8 font-heading text-primary">Lịch Sử Đơn Hàng</h1>

            {orders.length === 0 ? (
                <div className="text-center py-16 bg-gray-50 dark:bg-card-dark rounded-xl border border-gray-100 dark:border-gray-800">
                    <div className="w-16 h-16 bg-gray-200 dark:bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-4 text-gray-400">
                        <Package className="w-8 h-8" />
                    </div>
                    <h2 className="text-xl font-bold mb-2">Bạn chưa có đơn hàng nào</h2>
                    <p className="text-gray-500 mb-6">Hãy khám phá các sản phẩm tuyệt vời của chúng tôi nhé!</p>
                    <Link
                        href="/products"
                        className="px-6 py-2 bg-primary text-white rounded-full font-bold hover:bg-primary/90 transition-colors"
                    >
                        Mua Sắm Ngay
                    </Link>
                </div>
            ) : (
                <div className="space-y-4">
                    {orders.map((order) => (
                        <Link
                            key={order.id}
                            href={`/orders/${order.id}`}
                            className="block bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 hover:border-primary/50 transition-colors group"
                        >
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                <div>
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="font-mono font-bold text-lg">#{order.id.slice(-8).toUpperCase()}</span>
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                                                order.status === 'processing' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                                                    order.status === 'completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                                        'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                                            }`}>
                                            {order.status === 'pending' ? 'Chờ xử lý' :
                                                order.status === 'processing' ? 'Đang xử lý' :
                                                    order.status === 'completed' ? 'Hoàn thành' : 'Đã hủy'}
                                        </span>
                                    </div>
                                    <p className="text-sm text-gray-500">
                                        Ngày đặt: {formatDate(order.createdAt)}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between md:justify-end gap-6">
                                    <div className="text-right">
                                        <p className="text-sm text-gray-500">Tổng tiền</p>
                                        <p className="font-bold text-primary text-lg">{formatPrice(order.total)}</p>
                                    </div>
                                    <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-primary transition-colors" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
