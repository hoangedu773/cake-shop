"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { getProducts, deleteProduct } from "@/lib/actions/products";
import DataTable from "@/components/admin/data-table";
import { Button } from "@/components/ui/button"; // Assuming we have a Button or use standard button
import { Plus, Edit, Trash2, MoreHorizontal } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export default function ProductsPage() {
    const [products, setProducts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const router = useRouter();

    const fetchProducts = async () => {
        setLoading(true);
        const data = await getProducts({ limit: 100 }); // Fetch all for now or implement server-side pagination later
        setProducts(data.products);
        setLoading(false);
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleDelete = async (id: string) => {
        if (confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) {
            const result = await deleteProduct(id);
            if (result.success) {
                toast.success("Đã xóa sản phẩm");
                fetchProducts();
            } else {
                toast.error("Xóa sản phẩm thất bại");
            }
        }
    };

    const columns = [
        {
            header: "Hình ảnh",
            accessorKey: "images",
            cell: (item: any) => (
                <div className="relative w-12 h-12 rounded-md overflow-hidden bg-gray-100 dark:bg-gray-800">
                    {item.images && item.images[0] ? (
                        <Image
                            src={item.images[0]}
                            alt={item.name}
                            fill
                            className="object-cover"
                        />
                    ) : (
                        <div className="flex items-center justify-center h-full text-xs text-gray-400">No img</div>
                    )}
                </div>
            ),
        },
        {
            header: "Tên sản phẩm",
            accessorKey: "name",
            className: "font-medium text-gray-900 dark:text-white",
        },
        {
            header: "Giá",
            accessorKey: "price",
            cell: (item: any) => formatPrice(item.price),
        },
        {
            header: "Tồn kho",
            accessorKey: "stock",
        },
        {
            header: "Danh mục",
            accessorKey: "category",
            cell: (item: any) => item.category?.name || "N/A",
        },
        {
            header: "Hành động",
            cell: (item: any) => (
                <div className="flex items-center gap-2">
                    <Link
                        href={`/admin/products/${item.id}/edit`}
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
                <h1 className="text-2xl font-bold font-heading text-gray-900 dark:text-white">Quản Lý Sản Phẩm</h1>
                <Link
                    href="/admin/products/new"
                    className="px-4 py-2 bg-primary text-white rounded-lg font-medium hover:bg-primary/90 transition-colors flex items-center gap-2"
                >
                    <Plus className="w-4 h-4" />
                    Thêm Sản Phẩm
                </Link>
            </div>

            {loading ? (
                <div className="text-center py-10">Đang tải...</div>
            ) : (
                <DataTable
                    data={products}
                    columns={columns}
                    searchKey="name"
                    pageSize={10}
                />
            )}
        </div>
    );
}
