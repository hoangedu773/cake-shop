"use client";

import { useState } from "react";
import { updateOrderStatus } from "@/lib/actions/orders";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface OrderStatusSelectProps {
    orderId: string;
    currentStatus: string;
}

export default function OrderStatusSelect({ orderId, currentStatus }: OrderStatusSelectProps) {
    const [status, setStatus] = useState(currentStatus);
    const [loading, setLoading] = useState(false);

    const handleChange = async (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newStatus = e.target.value;
        setStatus(newStatus);
        setLoading(true);

        const result = await updateOrderStatus(orderId, newStatus);

        if (result.success) {
            toast.success("Đã cập nhật trạng thái đơn hàng");
        } else {
            toast.error("Cập nhật thất bại");
            setStatus(currentStatus); // Revert
        }
        setLoading(false);
    };

    return (
        <div className="relative">
            <select
                value={status}
                onChange={handleChange}
                disabled={loading}
                className="appearance-none bg-white dark:bg-card-dark border border-gray-300 dark:border-gray-700 text-gray-700 dark:text-gray-200 py-2 pl-4 pr-10 rounded-lg leading-tight focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium disabled:opacity-70"
            >
                <option value="pending">Chờ xử lý</option>
                <option value="processing">Đang xử lý</option>
                <option value="completed">Hoàn thành</option>
                <option value="cancelled">Đã hủy</option>
            </select>
            {loading && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <Loader2 className="w-4 h-4 animate-spin text-primary" />
                </div>
            )}
        </div>
    );
}
