"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { useRouter, useSearchParams } from "next/navigation";

interface PaginationProps {
    currentPage: number;
    totalPages: number;
    className?: string;
}

export default function Pagination({
    currentPage,
    totalPages,
    className,
}: PaginationProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    const handlePageChange = (page: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set("page", page.toString());
        router.push(`?${params.toString()}`);
    };

    if (totalPages <= 1) return null;

    return (
        <nav
            className={cn("flex items-center justify-center gap-2", className)}
            aria-label="Pagination"
        >
            <button
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                <ChevronLeft className="w-5 h-5" />
            </button>

            {[...Array(totalPages)].map((_, i) => {
                const page = i + 1;
                // Simple logic: show all. In reality, should truncate if too many pages.
                return (
                    <button
                        key={page}
                        onClick={() => handlePageChange(page)}
                        className={cn(
                            "w-10 h-10 rounded-lg text-sm font-bold transition-colors",
                            currentPage === page
                                ? "bg-primary text-white"
                                : "hover:bg-gray-100 dark:hover:bg-gray-800 text-text-light dark:text-text-dark"
                        )}
                    >
                        {page}
                    </button>
                );
            })}

            <button
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="p-2 rounded-lg border border-gray-200 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
                <ChevronRight className="w-5 h-5" />
            </button>
        </nav>
    );
}
