"use client";

import Link from "next/link";
import CartItem from "@/components/features/cart/cart-item";
import CartSummary from "@/components/features/cart/cart-summary";
import Breadcrumb from "@/components/shared/breadcrumb";
import { useCartStore } from "@/stores/cart-store";
import { useEffect, useState } from "react";

export default function CartPage() {
    const { items, getSubtotal } = useCartStore();
    const [mounted, setMounted] = useState(false);

    // Prevent hydration mismatch
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    const subtotal = getSubtotal();

    return (
        <div className="container mx-auto px-4 py-8">
            <Breadcrumb
                items={[{ label: "Giỏ hàng" }]}
                className="mb-8"
            />

            <h1 className="text-3xl font-heading font-bold text-text-light dark:text-text-dark mb-8">
                Giỏ Hàng Của Bạn ({items.length})
            </h1>

            {items.length > 0 ? (
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Cart Items List */}
                    <div className="flex-1">
                        <div className="bg-card-light dark:bg-card-dark rounded-xl shadow-sm border border-gray-100 dark:border-gray-800 p-6">
                            {items.map((item) => (
                                <CartItem
                                    key={`${item.id}-${item.selectedSize}`}
                                    item={item}
                                />
                            ))}
                        </div>
                    </div>

                    {/* Cart Summary */}
                    <div className="w-full lg:w-96 flex-shrink-0">
                        <CartSummary subtotal={subtotal} shipping={30000} />
                    </div>
                </div>
            ) : (
                <div className="text-center py-20 bg-card-light dark:bg-card-dark rounded-xl border border-gray-100 dark:border-gray-800">
                    <div className="size-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-4">
                        <span className="text-4xl">🛒</span>
                    </div>
                    <h2 className="text-xl font-bold text-text-light dark:text-text-dark mb-2">
                        Giỏ hàng trống
                    </h2>
                    <p className="text-text-light/60 dark:text-text-dark/60 mb-6">
                        Có vẻ như bạn chưa chọn món bánh nào.
                    </p>
                    <Link
                        href="/products"
                        className="inline-flex items-center justify-center h-12 px-8 bg-primary text-white rounded-full text-base font-bold shadow-lg hover:bg-primary/90 transition-all"
                    >
                        Khám Phá Menu Ngay
                    </Link>
                </div>
            )}
        </div>
    );
}
