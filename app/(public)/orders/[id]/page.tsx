import { auth } from "@/auth";
import { getOrderById } from "@/lib/actions/orders";
import { notFound, redirect } from "next/navigation";
import Link from "next/link";
import { formatDate, formatPrice } from "@/lib/utils";
import { ChevronLeft, MapPin, CreditCard, Package } from "lucide-react";
import { CartItem } from "@/types/product";
import { ShippingInfo } from "@/stores/cart-store";

interface OrderDetailPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function OrderDetailPage({ params }: OrderDetailPageProps) {
    const session = await auth();
    const { id } = await params;

    if (!session?.user) {
        redirect(`/login?callbackUrl=/orders/${id}`);
    }

    const order = await getOrderById(id);

    if (!order || order.userId !== session.user.id) {
        notFound();
    }

    const items: CartItem[] = JSON.parse(order.items);
    const shippingInfo: ShippingInfo = order.shippingInfo ? JSON.parse(order.shippingInfo) : null;

    return (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
            <div className="mb-6">
                <Link
                    href="/orders"
                    className="inline-flex items-center text-gray-500 hover:text-primary transition-colors"
                >
                    <ChevronLeft className="w-4 h-4 mr-1" />
                    Quay lại danh sách đơn hàng
                </Link>
            </div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h1 className="text-2xl font-bold font-heading text-primary flex items-center gap-3">
                        Đơn Hàng #{order.id.slice(-8).toUpperCase()}
                    </h1>
                    <p className="text-gray-500 mt-1">
                        Ngày đặt: {formatDate(order.createdAt)}
                    </p>
                </div>
                <div className={`px-4 py-2 rounded-full font-bold text-center ${order.status === 'pending' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400' :
                        order.status === 'processing' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400' :
                            order.status === 'completed' ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                                'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    }`}>
                    {order.status === 'pending' ? 'Chờ xử lý' :
                        order.status === 'processing' ? 'Đang xử lý' :
                            order.status === 'completed' ? 'Hoàn thành' : 'Đã hủy'}
                </div>
            </div>

            <div className="grid gap-8 md:grid-cols-3 mb-8">
                {/* Shipping Info */}
                <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-2 mb-4 text-primary">
                        <MapPin className="w-5 h-5" />
                        <h2 className="font-bold">Địa Chỉ Giao Hàng</h2>
                    </div>
                    {shippingInfo ? (
                        <div className="space-y-1 text-sm">
                            <p className="font-bold">{shippingInfo.fullName}</p>
                            <p>{shippingInfo.phone}</p>
                            <p>{shippingInfo.address}</p>
                            <p>{shippingInfo.ward}, {shippingInfo.district}</p>
                            <p>{shippingInfo.city}</p>
                            {shippingInfo.note && (
                                <p className="mt-2 text-gray-500 italic">"{shippingInfo.note}"</p>
                            )}
                        </div>
                    ) : (
                        <p className="text-gray-500 italic">Không có thông tin</p>
                    )}
                </div>

                {/* Payment Info */}
                <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-2 mb-4 text-primary">
                        <CreditCard className="w-5 h-5" />
                        <h2 className="font-bold">Thanh Toán</h2>
                    </div>
                    <div className="space-y-1 text-sm">
                        <p className="font-medium">
                            {order.paymentMethod === 'cod' ? 'Thanh toán khi nhận hàng (COD)' :
                                order.paymentMethod === 'bank_transfer' ? 'Chuyển khoản ngân hàng' :
                                    order.paymentMethod === 'vnpay' ? 'VNPAY QR' : order.paymentMethod}
                        </p>
                        <p className={`text-xs font-bold ${order.status === 'completed' ? 'text-green-600' : 'text-yellow-600'
                            }`}>
                            {order.status === 'completed' ? 'Đã thanh toán' : 'Chưa thanh toán'}
                        </p>
                    </div>
                </div>

                {/* Order Summary */}
                <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <div className="flex items-center gap-2 mb-4 text-primary">
                        <Package className="w-5 h-5" />
                        <h2 className="font-bold">Tóm Tắt</h2>
                    </div>
                    <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-500">Tạm tính</span>
                            <span>{formatPrice(items.reduce((acc, item) => acc + item.price * item.quantity, 0))}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-500">Phí vận chuyển</span>
                            <span>{order.total > 500000 ? 'Miễn phí' : formatPrice(30000)}</span>
                        </div>
                        <div className="flex justify-between pt-2 border-t dark:border-gray-700 font-bold text-lg">
                            <span>Tổng cộng</span>
                            <span className="text-primary">{formatPrice(order.total)}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Order Items */}
            <div className="bg-white dark:bg-card-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 overflow-hidden">
                <div className="p-6 border-b dark:border-gray-700">
                    <h2 className="font-bold text-lg">Chi Tiết Sản Phẩm</h2>
                </div>
                <div className="divide-y dark:divide-gray-700">
                    {items.map((item, index) => (
                        <div key={index} className="p-6 flex gap-4">
                            <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-start mb-1">
                                    <Link href={`/products/${item.slug}`} className="font-bold hover:text-primary transition-colors truncate pr-4">
                                        {item.name}
                                    </Link>
                                    <span className="font-bold text-primary whitespace-nowrap">
                                        {formatPrice(item.price * item.quantity)}
                                    </span>
                                </div>
                                <p className="text-sm text-gray-500 mb-1">Phân loại: {item.selectedSize}</p>
                                <p className="text-sm text-gray-500">Số lượng: x{item.quantity}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
