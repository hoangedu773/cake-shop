"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { X, Menu, ShoppingBag, User, Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface MobileMenuProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
    // Ngăn cuộn trang khi menu mở
    useEffect(() => {
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => {
            document.body.style.overflow = "unset";
        };
    }, [isOpen]);

    return (
        <>
            {/* Backdrop overlay */}
            <div
                className={cn(
                    "fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity duration-300",
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={onClose}
            />

            {/* Slide-in menu */}
            <div
                className={cn(
                    "fixed inset-y-0 left-0 z-50 w-[280px] bg-background-light dark:bg-background-dark shadow-xl transition-transform duration-300 ease-in-out",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="flex flex-col h-full">
                    {/* Header của menu */}
                    <div className="flex items-center justify-between p-4 border-b border-primary/20">
                        <h2 className="text-xl font-bold font-heading text-primary">Sweet Bakery</h2>
                        <button
                            onClick={onClose}
                            className="p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                        >
                            <X className="size-6 text-text-light dark:text-text-dark" />
                        </button>
                    </div>

                    {/* Search bar trong menu */}
                    <div className="p-4">
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="Tìm kiếm bánh..."
                                className="w-full pl-10 pr-4 py-2 rounded-full bg-white/50 dark:bg-white/10 border-none focus:ring-2 focus:ring-primary text-sm"
                            />
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-text-light/50 dark:text-text-dark/50" />
                        </div>
                    </div>

                    {/* Danh sách liên kết */}
                    <nav className="flex-1 overflow-y-auto py-4 px-2">
                        <ul className="space-y-2">
                            <li>
                                <Link
                                    href="/"
                                    className="block px-4 py-3 rounded-lg text-text-light dark:text-text-dark font-medium hover:bg-primary/10 hover:text-primary transition-colors"
                                    onClick={onClose}
                                >
                                    Trang chủ
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/products"
                                    className="block px-4 py-3 rounded-lg text-text-light dark:text-text-dark font-medium hover:bg-primary/10 hover:text-primary transition-colors"
                                    onClick={onClose}
                                >
                                    Sản phẩm
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/about"
                                    className="block px-4 py-3 rounded-lg text-text-light dark:text-text-dark font-medium hover:bg-primary/10 hover:text-primary transition-colors"
                                    onClick={onClose}
                                >
                                    Về chúng tôi
                                </Link>
                            </li>
                            <li>
                                <Link
                                    href="/contact"
                                    className="block px-4 py-3 rounded-lg text-text-light dark:text-text-dark font-medium hover:bg-primary/10 hover:text-primary transition-colors"
                                    onClick={onClose}
                                >
                                    Liên hệ
                                </Link>
                            </li>
                        </ul>
                    </nav>

                    {/* Footer của menu */}
                    <div className="p-4 border-t border-primary/20 space-y-4">
                        <Link
                            href="/cart"
                            className="flex items-center gap-3 px-4 py-3 rounded-lg text-text-light dark:text-text-dark font-medium hover:bg-primary/10 hover:text-primary transition-colors"
                            onClick={onClose}
                        >
                            <ShoppingBag className="size-5" />
                            <span>Giỏ hàng (3)</span>
                        </Link>
                        <Link
                            href="/account"
                            className="flex items-center gap-3 px-4 py-3 rounded-lg text-text-light dark:text-text-dark font-medium hover:bg-primary/10 hover:text-primary transition-colors"
                            onClick={onClose}
                        >
                            <User className="size-5" />
                            <span>Tài khoản</span>
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}
