"use client";

import { useEffect, useState } from "react";
import { getUsers, updateUserRole } from "@/lib/actions/users";
import DataTable from "@/components/admin/data-table";
import { formatDate } from "@/lib/utils";
import { toast } from "sonner";
import { Shield, ShieldAlert, User } from "lucide-react";

export default function UsersPage() {
    const [users, setUsers] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    const fetchUsers = async () => {
        setLoading(true);
        const data = await getUsers();
        setUsers(data);
        setLoading(false);
    };

    useEffect(() => {
        fetchUsers();
    }, []);

    const handleRoleChange = async (userId: string, newRole: string) => {
        if (confirm(`Bạn có chắc chắn muốn thay đổi vai trò của người dùng này thành ${newRole}?`)) {
            const result = await updateUserRole(userId, newRole);
            if (result.success) {
                toast.success("Cập nhật vai trò thành công");
                fetchUsers();
            } else {
                toast.error("Cập nhật thất bại");
            }
        }
    };

    const columns = [
        {
            header: "Tên người dùng",
            accessorKey: "name",
            cell: (item: any) => (
                <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-bold">
                        {item.name?.[0]?.toUpperCase() || "U"}
                    </div>
                    <div>
                        <p className="font-medium text-gray-900 dark:text-white">{item.name}</p>
                        <p className="text-xs text-gray-500">{item.email}</p>
                    </div>
                </div>
            ),
        },
        {
            header: "Vai trò",
            accessorKey: "role",
            cell: (item: any) => (
                <div className="flex items-center gap-2">
                    {item.role === "admin" || item.role === "ADMIN" ? (
                        <span className="px-2 py-1 rounded-full bg-purple-100 text-purple-700 text-xs font-bold flex items-center gap-1">
                            <ShieldAlert className="w-3 h-3" /> Admin
                        </span>
                    ) : (
                        <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-700 text-xs font-bold flex items-center gap-1">
                            <User className="w-3 h-3" /> User
                        </span>
                    )}
                </div>
            ),
        },
        {
            header: "Đơn hàng",
            accessorKey: "_count",
            cell: (item: any) => item._count?.orders || 0,
        },
        {
            header: "Ngày tham gia",
            accessorKey: "createdAt",
            cell: (item: any) => formatDate(item.createdAt),
        },
        {
            header: "Hành động",
            cell: (item: any) => (
                <select
                    value={item.role}
                    onChange={(e) => handleRoleChange(item.id, e.target.value)}
                    className="text-sm border border-gray-200 dark:border-gray-700 rounded-lg p-1 bg-transparent focus:outline-none focus:ring-2 focus:ring-primary/20"
                >
                    <option value="user">User</option>
                    <option value="admin">Admin</option>
                </select>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold font-heading text-gray-900 dark:text-white">Quản Lý Người Dùng</h1>

            {loading ? (
                <div className="text-center py-10">Đang tải...</div>
            ) : (
                <DataTable
                    data={users}
                    columns={columns}
                    searchKey="name"
                    pageSize={10}
                />
            )}
        </div>
    );
}
