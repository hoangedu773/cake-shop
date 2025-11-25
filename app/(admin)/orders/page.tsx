"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getAllOrders, updateOrderStatus } from "@/lib/actions/orders";
import DataTable from "@/components/admin/data-table";
import { Eye, CheckCircle, XCircle, Truck, Clock } from "lucide-react";
import { formatPrice, formatDate } from "@/lib/utils";
import { toast } from "sonner";

export default function AdminOrdersPage() {
    const [orders, setOrders] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchOrders = async () => {
        setLoading(true);
        const data = await getAllOrders();
        setOrders(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchOrders();
    }, []);

    const handleStatusUpdate = async (id: string, status: string) => {
        const result = await updateOrderStatus(id, status);
        if (result.success) {
            toast.success("Cập nhật trạng thái thành công");
            fetchOrders();
        } else {
            toast.error("Cập nhật thất bại");
        }
    };

    const columns = [
        {
            header: "Mã đơn",
            accessorKey: "id",
            cell: (item: any) => <span className="font-mono">#{item.id.slice(-6).toUpperCase()}</span>,
        },
        {
            header: "Khách hàng",
            accessorKey: "user",
            cell: (item: any) => (
                <div>
                    <p className="font-medium">{item.user?.name || "Guest"}</p>
                    <p className="text-xs text-gray-500">{item.user?.email}</p>
                </div>
            ),
        },
        {
            header: "Ngày đặt",
            accessorKey: "createdAt",
            cell: (item: any) => formatDate(item.createdAt),
        },
        {
            header: "Tổng tiền",
            accessorKey: "total",
            cell: (item: any) => formatPrice(item.total),
        },
        {
            header: "Trạng thái",
            accessorKey: "status",
            cell: (item: any) => (
                <span className={`px-2 py-1 rounded-full text-xs font-bold flex items-center gap-1 w-fit ${item.status === 'completed' ? 'bg-green-100 text-green-700' :
                        item.status === 'processing' ? 'bg-blue-100 text-blue-700' :
                            item.status === 'cancelled' ? 'bg-red-100 text-red-700' :
                                'bg-yellow-100 text-yellow-700'
                    }`}>
                    {item.status === 'completed' && <CheckCircle className="w-3 h-3" />}
                    {item.status === 'processing' && <Truck className="w-3 h-3" />}
                    {item.status === 'cancelled' && <XCircle className="w-3 h-3" />}
                    {item.status === 'pending' && <Clock className="w-3 h-3" />}
                    {item.status}
                </span>
            ),
        },
        {
            header: "Hành động",
            cell: (item: any) => (
                <div className="flex items-center gap-2">
                    <Link
                        href={`/admin/orders/${item.id}`}
                        className="p-2 text-gray-600 hover:bg-gray-100 rounded-full transition-colors"
                        title="Xem chi tiết"
                    >
                        <Eye className="w-4 h-4" />
                    </Link>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold font-heading text-gray-900 dark:text-white">Quản Lý Đơn Hàng</h1>

            {loading ? (
                <div className="text-center py-10">Đang tải...</div>
            ) : (
                <DataTable
                    data={orders}
                    columns={columns}
                    searchKey="id"
                    pageSize={10}
                />
            )}
        </div>
    );
}
