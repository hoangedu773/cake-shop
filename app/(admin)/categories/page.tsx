"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getCategories, deleteCategory } from "@/lib/actions/products";
import DataTable from "@/components/admin/data-table";
import { Plus, Edit, Trash2 } from "lucide-react";
import { toast } from "sonner";

export default function CategoriesPage() {
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchCategories = async () => {
        setLoading(true);
        const data = await getCategories();
        setCategories(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchCategories();
    }, []);

    const handleDelete = async (id: string) => {
        if (confirm("Bạn có chắc chắn muốn xóa danh mục này? Các sản phẩm trong danh mục này có thể bị ảnh hưởng.")) {
            const result = await deleteCategory(id);
            if (result.success) {
                toast.success("Đã xóa danh mục");
                fetchCategories();
            } else {
                toast.error("Xóa danh mục thất bại");
            }
        }
    };

    const columns = [
        {
            header: "Tên danh mục",
            accessorKey: "name",
            className: "font-medium text-gray-900 dark:text-white",
        },
        {
            header: "Slug",
            accessorKey: "slug",
        },
        {
            header: "Mô tả",
            accessorKey: "description",
            cell: (item: any) => <span className="truncate max-w-xs block">{item.description || "-"}</span>,
        },
        {
            header: "Số sản phẩm",
            accessorKey: "_count",
            cell: (item: any) => item._count?.products || 0,
        },
        {
            header: "Hành động",
            cell: (item: any) => (
                <div className="flex items-center gap-2">
                    <Link
                        href={`/admin/categories/${item.id}/edit`}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-full transition-colors"
                    >
                        <Edit className="w-4 h-4" />
                    </Link>
                    <button
                        onClick={() => handleDelete(item.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-full transition-colors"
                    >
                        <Trash2 className="w-4 h-4" />
                    </button>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <h1 className="text-2xl font-bold font-heading text-gray-900 dark:text-white">Quản Lý Danh Mục</h1>
                <Link
                    href="/admin/categories/new"
                    className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
                >
                    <Plus className="w-4 h-4" />
                    Thêm Danh Mục
                </Link>
            </div>

            {loading ? (
                <div className="text-center py-10">Đang tải...</div>
            ) : (
                <DataTable
                    data={categories}
                    columns={columns}
                    searchKey="name"
                    pageSize={10}
                />
            )}
        </div>
    );
}
