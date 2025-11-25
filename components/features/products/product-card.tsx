"use client";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart, Eye, Star } from "lucide-react";
import { Product } from "@/types/product";
import { formatPrice, cn } from "@/lib/utils";
import { useCartStore } from "@/stores/cart-store";

interface ProductCardProps {
    product: Product;
    className?: string;
}

export default function ProductCard({ product, className }: ProductCardProps) {
    const addItem = useCartStore((state) => state.addItem);

    // Tính phần trăm giảm giá nếu có
    const discountPercentage =
        product.originalPrice && product.originalPrice > product.price
            ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
            : 0;

    return (
        <div
            className={cn(
                "group flex flex-col bg-card-light dark:bg-card-dark rounded-xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-300",
                className
            )}
        >
            {/* Image Section */}
            <div className="relative overflow-hidden aspect-square">
                {/* Product Image */}
                <div className="w-full h-full relative">
                    {/* Placeholder image if actual image fails (using a colored div for now or fallback) */}
                    <div className="absolute inset-0 bg-gray-200 dark:bg-gray-700 animate-pulse" />
                    <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        loading="lazy"
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
                    />
                </div>

                {/* Badges */}
                <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
                    {product.isNew && (
                        <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                            NEW
                        </span>
                    )}
                    {product.isSale && discountPercentage > 0 && (
                        <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                            -{discountPercentage}%
                        </span>
                    )}
                    {product.isBestSeller && (
                        <span className="bg-green-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                            BEST
                        </span>
                    )}
                </div>

                {/* Quick Actions Overlay */}
                <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
                    <button
                        className="size-10 flex items-center justify-center bg-white/90 dark:bg-card-dark/90 rounded-full text-text-light dark:text-text-dark shadow-md hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-colors"
                        title="Thêm vào giỏ"
                        onClick={(e) => {
                            e.preventDefault();
                            addItem(product);
                        }}
                    >
                        <ShoppingCart className="size-5" />
                    </button>
                    <Link
                        href={`/products/${product.slug}`}
                        className="size-10 flex items-center justify-center bg-white/90 dark:bg-card-dark/90 rounded-full text-text-light dark:text-text-dark shadow-md hover:bg-primary hover:text-white dark:hover:bg-primary dark:hover:text-white transition-colors"
                        title="Xem nhanh"
                    >
                        <Eye className="size-5" />
                    </Link>
                </div>
            </div>

            {/* Content Section */}
            <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                    <Link href={`/products/${product.slug}`}>
                        <h3 className="text-lg font-bold text-text-light dark:text-text-dark hover:text-primary transition-colors line-clamp-1">
                            {product.name}
                        </h3>
                    </Link>

                    <div className="flex items-baseline gap-2 mt-1 mb-2">
                        <span className="text-primary text-base font-bold">
                            {formatPrice(product.price)}
                        </span>
                        {product.originalPrice && product.originalPrice > product.price && (
                            <span className="text-sm text-text-light/50 dark:text-text-dark/50 line-through">
                                {formatPrice(product.originalPrice)}
                            </span>
                        )}
                    </div>
                </div>

                {/* Rating */}
                <div className="flex items-center gap-1 text-primary mt-auto">
                    {[...Array(5)].map((_, i) => (
                        <Star
                            key={i}
                            className={cn(
                                "size-4",
                                i < Math.floor(product.rating) ? "fill-current" : "text-gray-300 dark:text-gray-600"
                            )}
                        />
                    ))}
                    <span className="text-xs text-text-light/60 dark:text-text-dark/60 ml-1">
                        ({product.reviewCount})
                    </span>
                </div>
            </div>
        </div>
    );
}
