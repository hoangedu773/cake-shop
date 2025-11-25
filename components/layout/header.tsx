"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, Search, User } from "lucide-react";
import { useSession, signOut } from "next-auth/react";
import { cn } from "@/lib/utils";
import MobileMenu from "./mobile-menu";
import CartIcon from "@/components/features/cart/cart-icon";
import SearchBar from "@/components/shared/search-bar";

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // Xử lý hiệu ứng scroll
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
                )
}
            >
    <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
            {/* Mobile Menu Button */}
            <button
                className="md:hidden p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                onClick={() => setIsMobileMenuOpen(true)}
                aria-label="Mở menu"
                aria-expanded={isMobileMenuOpen}
            >
                <Menu className="size-6 text-text-light dark:text-text-dark" />
            </button>

            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 group">
                <span className="text-3xl font-heading font-bold text-primary group-hover:scale-105 transition-transform">
                    Sweet Bakery
                </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
                <Link
                    href="/"
                    className="text-sm font-medium text-text-light dark:text-text-dark hover:text-primary transition-colors"
                >
                    Trang chủ
                </Link>
                <Link
                    href="/products"
                    className="text-sm font-medium text-text-light dark:text-text-dark hover:text-primary transition-colors"
                >
                    Sản phẩm
                </Link>
                <Link
                    href="/about"
                    className="text-sm font-medium text-text-light dark:text-text-dark hover:text-primary transition-colors"
                >
                    Về chúng tôi
                </Link>
                <Link
                    href="/contact"
                    className="text-sm font-medium text-text-light dark:text-text-dark hover:text-primary transition-colors"
                >
                    Liên hệ
                </Link>
            </nav>

            {/* Actions (Search, Cart, User) */}
            <div className="flex items-center gap-2 sm:gap-4">
                {/* Search Bar (Desktop) */}
                <div className="hidden lg:block w-full max-w-md">
                    <SearchBar />
                </div>

                {/* Search Icon (Mobile/Tablet) */}
                <Link
                    href="/search"
                    className="lg:hidden p-2 rounded-full hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                    aria-label="Tìm kiếm sản phẩm"
                >
                    <Search className="size-5 text-text-light dark:text-text-dark" />
                </Link>

                {/* User */}
                <UserMenu />

                {/* Cart */}
                <CartIcon />
            </div>
        </div>
    </div>
            </header >

    {/* Mobile Menu Component */ }
    < MobileMenu isOpen = { isMobileMenuOpen } onClose = {() => setIsMobileMenuOpen(false)} />
        </>
    );
}

function UserMenu() {
    const { data: session, status } = useSession();
    const [isOpen, setIsOpen] = useState(false);

    if (status === "loading") {
        return <div className="size-8 rounded-full bg-gray-200 dark:bg-gray-700 animate-pulse" />;
    }

    if (!session) {
        return (
            <Link
                href="/login"
                className="p-2 hover:bg-gray-100 dark:hover:bg-white/10 rounded-full transition-colors"
                title="Đăng nhập"
            >
                <User className="size-6 text-text-light dark:text-text-dark" />
            </Link>
        );
    }

    return (
        <div className="relative">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="flex items-center gap-2 p-1 pr-3 rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
            >
                <div className="size-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                    {session.user?.name?.[0]?.toUpperCase() || "U"}
                </div>
                <span className="hidden md:block text-sm font-medium text-text-light dark:text-text-dark max-w-[100px] truncate">
                    {session.user?.name}
                </span>
            </button>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-40"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 py-1 z-50">
                        <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-700">
                            <p className="text-sm font-medium text-text-light dark:text-text-dark truncate">
                                {session.user?.name}
                            </p>
                            <p className="text-xs text-text-light/60 dark:text-text-dark/60 truncate">
                                {session.user?.email}
                            </p>
                        </div>
                        <Link
                            href="/profile"
                            className="block px-4 py-2 text-sm text-text-light dark:text-text-dark hover:bg-gray-50 dark:hover:bg-white/5"
                            onClick={() => setIsOpen(false)}
                        >
                            Tài khoản
                        </Link>
                        <Link
                            href="/orders"
                            className="block px-4 py-2 text-sm text-text-light dark:text-text-dark hover:bg-gray-50 dark:hover:bg-white/5"
                            onClick={() => setIsOpen(false)}
                        >
                            Đơn hàng
                        </Link>
                        <button
                            onClick={() => signOut()}
                            className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-red-50 dark:hover:bg-red-900/10"
                        >
                            Đăng xuất
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}
