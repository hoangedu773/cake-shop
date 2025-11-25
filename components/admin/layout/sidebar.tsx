"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    ShoppingBag,
    ShoppingCart,
    Users,
    List,
    Settings,
    LogOut,
} from "lucide-react";

const navItems = [
    {
        title: "Dashboard",
        href: "/admin/dashboard",
        icon: LayoutDashboard,
    },
    {
        title: "Sản Phẩm",
        href: "/admin/products",
        icon: ShoppingBag,
    },
    {
        title: "Đơn Hàng",
        href: "/admin/orders",
        icon: ShoppingCart,
    },
    {
        title: "Danh Mục",
        href: "/admin/categories",
        icon: List,
    },
    {
        title: "Người Dùng",
        href: "/admin/users",
        icon: Users,
    },
];

export default function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden md:flex flex-col w-64 bg-white dark:bg-card-dark border-r border-gray-200 dark:border-gray-800">
            <div className="flex items-center justify-center h-16 border-b border-gray-200 dark:border-gray-800">
                <Link href="/" className="text-2xl font-bold font-heading text-primary">
                    Sweet Bakery
                </Link>
            </div>
            <div className="flex-1 flex flex-col overflow-y-auto py-4">
                <nav className="flex-1 px-2 space-y-1">
                    {navItems.map((item) => {
                        const isActive = pathname.startsWith(item.href);
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors",
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 hover:text-primary"
                                )}
                            >
                                <item.icon
                                    className={cn(
                                        "mr-3 flex-shrink-0 h-5 w-5 transition-colors",
                                        isActive
                                            ? "text-primary"
                                            : "text-gray-400 group-hover:text-primary"
                                    )}
                                />
                                {item.title}
                            </Link>
                        );
                    })}
                </nav>
            </div>
            <div className="p-4 border-t border-gray-200 dark:border-gray-800">
                <Link
                    href="/api/auth/signout"
                    className="flex items-center px-2 py-2 text-sm font-medium text-red-600 rounded-md hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                >
                    <LogOut className="mr-3 h-5 w-5" />
                    Đăng Xuất
                </Link>
            </div>
        </aside>
    );
}
