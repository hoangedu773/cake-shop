"use client";

import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCartStore } from "@/stores/cart-store";
import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export default function CartIcon({ className }: { className?: string }) {
    const totalItems = useCartStore((state) => state.getTotalItems());
    const [mounted, setMounted] = useState(false);

    // Prevent hydration mismatch
    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) {
        return (
            <Link href="/cart" className={cn("relative p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors", className)}>
                <ShoppingCart className="size-6 text-text-light dark:text-text-dark" />
            </Link>
        );
    }

    return (
        <Link href="/cart" className={cn("relative p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors", className)}>
            <ShoppingCart className="size-6 text-text-light dark:text-text-dark" />
            {totalItems > 0 && (
                <span className="absolute top-0 right-0 bg-primary text-white text-[10px] font-bold size-5 flex items-center justify-center rounded-full border-2 border-white dark:border-background-dark">
                    {totalItems}
                </span>
            )}
        </Link>
    );
}
