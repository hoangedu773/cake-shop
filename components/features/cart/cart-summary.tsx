import Link from "next/link";
import { formatPrice } from "@/lib/utils";

interface CartSummaryProps {
    subtotal: number;
    shipping?: number;
}

export default function CartSummary({ subtotal, shipping = 0 }: CartSummaryProps) {
    const total = subtotal + shipping;

    return (
        <div className="bg-card-light dark:bg-card-dark rounded-xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 h-fit sticky top-24">
            <h3 className="text-lg font-bold text-text-light dark:text-text-dark mb-4">
                Tổng Đơn Hàng
            </h3>

            <div className="space-y-3 text-sm mb-6">
                <div className="flex justify-between text-text-light/80 dark:text-text-dark/80">
                    <span>Tạm tính</span>
                    <span>{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-text-light/80 dark:text-text-dark/80">
                    <span>Phí giao hàng</span>
                    <span>{shipping === 0 ? "Miễn phí" : formatPrice(shipping)}</span>
                </div>
                <div className="border-t border-gray-100 dark:border-gray-700 pt-3 flex justify-between font-bold text-lg text-text-light dark:text-text-dark">
                    <span>Tổng cộng</span>
                    <span className="text-primary">{formatPrice(total)}</span>
                </div>
            </div>

            <Link
                href="/checkout"
                className="block w-full bg-primary text-white text-center font-bold py-3 rounded-lg hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
                Thanh Toán Ngay
            </Link>

            <div className="mt-4 text-center">
                <Link href="/products" className="text-sm text-text-light/60 dark:text-text-dark/60 hover:text-primary underline">
                    Tiếp tục mua sắm
                </Link>
            </div>
        </div>
    );
}
