"use client";

import Image from "next/image";
import { Minus, Plus, Trash2 } from "lucide-react";
import { CartItem as CartItemType } from "@/types/product";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";

interface CartItemProps {
    item: CartItemType;
}

export default function CartItem({ item }: CartItemProps) {
    const { updateQuantity, removeItem } = useCartStore();

    return (
        <div className="flex gap-4 py-6 border-b border-gray-100 dark:border-gray-800 last:border-0">
            {/* Image */}
            <div className="relative w-24 h-24 flex-shrink-0 bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover"
                />
            </div>

            {/* Info */}
            <div className="flex-1 flex flex-col justify-between">
                <div className="flex justify-between gap-4">
                    <div>
                        <h3 className="font-bold text-text-light dark:text-text-dark line-clamp-1">
                            {item.name}
                        </h3>
                        <p className="text-sm text-text-light/60 dark:text-text-dark/60 mt-1">
                            Kích thước: {item.selectedSize || "Tiêu chuẩn"}
                        </p>
                    </div>
                    <p className="font-bold text-primary">
                        {formatPrice(item.price * item.quantity)}
                    </p>
                </div>

                <div className="flex items-center justify-between mt-4">
                    {/* Quantity Control */}
                    <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-full">
                        <button
                            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                        >
                            <Minus className="size-4" />
                        </button>
                        <span className="w-8 text-center text-sm font-bold">{item.quantity}</span>
                        <button
                            className="p-1 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full transition-colors"
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        >
                            <Plus className="size-4" />
                        </button>
                    </div>

                    {/* Remove Button */}
                    <button
                        className="text-red-500 hover:text-red-600 transition-colors p-2"
                        onClick={() => removeItem(item.id)}
                        title="Xóa sản phẩm"
                    >
                        <Trash2 className="size-4" />
                    </button>
                </div>
            </div>
        </div>
    );
}
