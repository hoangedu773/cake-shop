"use client";

import { User } from "next-auth";
import { Bell, Search } from "lucide-react";

interface AdminHeaderProps {
    user: User;
}

export default function AdminHeader({ user }: AdminHeaderProps) {
    return (
        <header className="flex items-center justify-between h-16 px-6 bg-white dark:bg-card-dark border-b border-gray-200 dark:border-gray-800">
            <div className="flex items-center">
                <div className="relative">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3">
                        <Search className="w-5 h-5 text-gray-400" />
                    </span>
                    <input
                        type="text"
                        className="w-full py-2 pl-10 pr-4 text-sm text-gray-700 bg-gray-100 dark:bg-gray-800 border-transparent rounded-full focus:outline-none focus:bg-white dark:focus:bg-gray-700 focus:ring-0"
                        placeholder="Tìm kiếm..."
                    />
                </div>
            </div>
            <div className="flex items-center gap-4">
                <button className="relative p-2 text-gray-400 hover:text-gray-500 transition-colors">
                    <Bell className="w-6 h-6" />
                    <span className="absolute top-0 right-0 w-2 h-2 bg-red-500 rounded-full"></span>
                </button>
                <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block">
                        <p className="text-sm font-medium text-gray-900 dark:text-white">{user.name}</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Admin</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center font-bold">
                        {user.name?.[0]?.toUpperCase() || "A"}
                    </div>
                </div>
            </div>
        </header>
    );
}
