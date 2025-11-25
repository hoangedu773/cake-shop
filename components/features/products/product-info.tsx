"use client";

import { useState } from "react";
import { Star, Heart, Minus, Plus, CheckCircle, Truck, ShieldCheck, RefreshCw } from "lucide-react";
import { Product } from "@/types/product";
import { formatPrice, cn } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";

interface ProductInfoProps {
    product: Product;
    className?: string;
}

export default function ProductInfo({ product, className }: ProductInfoProps) {
    const addItem = useCartStore((state) => state.addItem);
    const [quantity, setQuantity] = useState(1);
    const [selectedSize, setSelectedSize] = useState("Vừa 8\"");

    const handleQuantityChange = (delta: number) => {
        setQuantity((prev) => Math.max(1, prev + delta));
    };

    return (
        <div className={cn("flex flex-col gap-6", className)}>
            {/* Header */}
            <div>
                <h1 className="text-3xl md:text-4xl font-heading font-bold text-text-light dark:text-text-dark mb-2">
                    {product.name}
                </h1>

                <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1 text-primary">
                        <Star className="size-5 fill-current" />
                        <span className="font-bold text-text-light dark:text-text-dark">{product.rating}</span>
                        <span className="text-text-light/60 dark:text-text-dark/60">({product.reviewCount} đánh giá)</span>
                    </div>
                    <span className="text-text-light/30 dark:text-text-dark/30">|</span>
                    <span className="text-green-600 font-medium flex items-center gap-1">
                        <CheckCircle className="size-4" /> Còn hàng
                    </span>
                    <span className="text-text-light/30 dark:text-text-dark/30">|</span>
                    <span className="text-text-light/60 dark:text-text-dark/60">SKU: {product.sku || "N/A"}</span>
                </div>
            </div>

            {/* Price */}
            <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                <div className="flex items-baseline gap-3">
                    <span className="text-3xl font-bold text-primary">
                        {formatPrice(product.price)}
                    </span>
                    {product.originalPrice && (
                        <span className="text-xl text-text-light/40 dark:text-text-dark/40 line-through">
                            {formatPrice(product.originalPrice)}
                        </span>
                    )}
                </div>
                {product.originalPrice && (
                    <p className="text-sm font-bold text-green-600 mt-1">
                        Tiết kiệm {formatPrice(product.originalPrice - product.price)}
                    </p>
                )}
            </div>

            {/* Description */}
            <p className="text-text-light/80 dark:text-text-dark/80 leading-relaxed">
                {product.description}
            </p>

            {/* Selectors */}
            <div className="space-y-4">
                {/* Size Selector */}
                <div>
                    <label className="block font-bold text-text-light dark:text-text-dark mb-2">
                        Kích thước:
                    </label>
                    <div className="flex flex-wrap gap-3">
                        {["Nhỏ 6\"", "Vừa 8\"", "Lớn 10\""].map((size) => (
                            <button
                                key={size}
                                className={cn(
                                    "px-4 py-2 rounded-full border text-sm font-medium transition-all",
                                    selectedSize === size
                                        ? "border-primary bg-primary/10 text-primary"
                                        : "border-gray-200 dark:border-gray-700 hover:border-primary text-text-light dark:text-text-dark"
                                )}
                                onClick={() => setSelectedSize(size)}
                            >
                                {size}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Quantity Selector */}
                <div>
                    <label className="block font-bold text-text-light dark:text-text-dark mb-2">
                        Số lượng:
                    </label>
                    <div className="flex items-center gap-4">
                        <div className="flex items-center border border-gray-200 dark:border-gray-700 rounded-full p-1">
                            <button
                                className="size-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                onClick={() => handleQuantityChange(-1)}
                                disabled={quantity <= 1}
                            >
                                <Minus className="size-4" />
                            </button>
                            <span className="w-12 text-center font-bold">{quantity}</span>
                            <button
                                className="size-8 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                                onClick={() => handleQuantityChange(1)}
                            >
                                <Plus className="size-4" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100 dark:border-gray-800">
                <button
                    className="flex-1 bg-primary text-white font-bold py-3 px-6 rounded-xl hover:bg-primary/90 transition-all shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
                    onClick={() => addItem(product, quantity, selectedSize)}
                >
                    Thêm Vào Giỏ Hàng
                </button>
                <button className="size-12 flex items-center justify-center border border-gray-200 dark:border-gray-700 rounded-xl hover:border-primary hover:text-primary transition-colors text-text-light dark:text-text-dark">
                    <Heart className="size-6" />
                </button>
            </div>

            {/* Trust Signals */}
            <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="flex flex-col items-center text-center gap-2 p-3 rounded-lg bg-gray-50 dark:bg-white/5">
                    <Truck className="size-6 text-primary" />
                    <span className="text-xs font-medium">Giao Hàng Nhanh</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2 p-3 rounded-lg bg-gray-50 dark:bg-white/5">
                    <ShieldCheck className="size-6 text-primary" />
                    <span className="text-xs font-medium">Thanh Toán An Toàn</span>
                </div>
                <div className="flex flex-col items-center text-center gap-2 p-3 rounded-lg bg-gray-50 dark:bg-white/5">
                    <RefreshCw className="size-6 text-primary" />
                    <span className="text-xs font-medium">Đổi Trả 24h</span>
                </div>
            </div>
        </div>
    );
}
