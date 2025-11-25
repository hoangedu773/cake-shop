import { getOrderById, updateOrderStatus } from "@/lib/actions/orders";
import { notFound } from "next/navigation";
import Link from "next/link";
import { formatDate, formatPrice } from "@/lib/utils";
import { ChevronLeft, MapPin, CreditCard, Package, Printer } from "lucide-react";
import { CartItem } from "@/types/product";
import { ShippingInfo } from "@/stores/cart-store";
import OrderStatusSelect from "./status-select"; // We'll create this client component

interface AdminOrderDetailPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function AdminOrderDetailPage({ params }: AdminOrderDetailPageProps) {
    const { id } = await params;
    const order = await getOrderById(id);

    if (!order) {
        notFound();
    }

    const items: CartItem[] = JSON.parse(order.items);
    const shippingInfo: ShippingInfo = order.shippingInfo ? JSON.parse(order.shippingInfo) : null;

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <Link
                        href="/admin/orders"
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <ChevronLeft className="w-5 h-5" />
                    </Link>
                    <h1 className="text-2xl font-bold font-heading text-gray-900 dark:text-white">
                        Chi Tiết Đơn Hàng #{order.id.slice(-6).toUpperCase()}
                    </h1>
                </div>
                <div className="flex items-center gap-4">
                    <OrderStatusSelect orderId={order.id} currentStatus={order.status} />
                    <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg border border-gray-200 transition-colors flex items-center gap-2">
                        <Printer className="w-4 h-4" />
                        <span className="hidden sm:inline">In Hóa Đơn</span>
                    </button>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
                {/* Customer & Shipping */}
                <div className="md:col-span-2 space-y-6">
                    <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <MapPin className="w-5 h-5 text-primary" />
                            Thông Tin Giao Hàng
                        </h2>
                        {shippingInfo ? (
                            <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                    <p className="text-sm text-gray-500">Người nhận</p>
                                    <p className="font-medium">{shippingInfo.fullName}</p>
                                    <p>{shippingInfo.phone}</p>
                                </div>
                                <div>
                                    <p className="text-sm text-gray-500">Địa chỉ</p>
                                    <p>{shippingInfo.address}</p>
                                    <p>{shippingInfo.ward}, {shippingInfo.district}, {shippingInfo.city}</p>
                                </div>
                                {shippingInfo.note && (
                                    <div className="md:col-span-2">
                                        <p className="text-sm text-gray-500">Ghi chú</p>
                                        <p className="italic">{shippingInfo.note}</p>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <p className="text-gray-500 italic">Không có thông tin</p>
                        )}
                    </div>

                    <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <Package className="w-5 h-5 text-primary" />
                            Sản Phẩm
                        </h2>
                        <div className="divide-y dark:divide-gray-700">
                            {items.map((item, index) => (
                                <div key={index} className="py-4 flex gap-4 first:pt-0 last:pb-0">
                                    <div className="w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden flex-shrink-0">
                                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <p className="font-medium truncate pr-4">{item.name}</p>
                                            <p className="font-bold">{formatPrice(item.price * item.quantity)}</p>
                                        </div>
                                        <p className="text-sm text-gray-500">{item.selectedSize}</p>
                                        <p className="text-sm text-gray-500">x{item.quantity}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Order Summary & Payment */}
                <div className="space-y-6">
                    <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <h2 className="font-bold text-lg mb-4 flex items-center gap-2">
                            <CreditCard className="w-5 h-5 text-primary" />
                            Thanh Toán
                        </h2>
                        <div className="space-y-3">
                            <div>
                                <p className="text-sm text-gray-500">Phương thức</p>
                                <p className="font-medium">
                                    {order.paymentMethod === 'cod' ? 'COD' :
                                        order.paymentMethod === 'bank_transfer' ? 'Chuyển khoản' :
                                            order.paymentMethod === 'vnpay' ? 'VNPAY' : order.paymentMethod}
                                </p>
                            </div>
                            <div>
                                <p className="text-sm text-gray-500">Trạng thái thanh toán</p>
                                <span className={`px-2 py-1 rounded-full text-xs font-bold ${order.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                    }`}>
                                    {order.status === 'completed' ? 'Đã thanh toán' : 'Chưa thanh toán'}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <h2 className="font-bold text-lg mb-4">Tổng Cộng</h2>
                        <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                                <span className="text-gray-500">Tạm tính</span>
                                <span>{formatPrice(items.reduce((acc, item) => acc + item.price * item.quantity, 0))}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className="text-gray-500">Phí vận chuyển</span>
                                <span>{order.total > 500000 ? 'Miễn phí' : formatPrice(30000)}</span>
                            </div>
                            <div className="flex justify-between pt-4 border-t dark:border-gray-700 font-bold text-lg">
                                <span>Tổng tiền</span>
                                <span className="text-primary">{formatPrice(order.total)}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
