"use client";

import { useEffect, useState } from "react";
import { getDashboardStats } from "@/lib/actions/admin";
import StatsCard from "@/components/admin/stats-card";
import { DollarSign, ShoppingBag, Users, Package, Loader2 } from "lucide-react";
import {
    LineChart,
    Line,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
} from "recharts";
import { formatPrice, formatDate } from "@/lib/utils";

export default function DashboardPage() {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            const data = await getDashboardStats();
            setStats(data);
            setLoading(false);
        };
        fetchStats();
    }, []);

    if (loading) {
        return (
            <div className="flex items-center justify-center h-96">
                <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold font-heading text-gray-900 dark:text-white">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatsCard
                    title="Tổng Doanh Thu"
                    value={formatPrice(stats.totalSales)}
                    icon={DollarSign}
                    trend={{ value: 12, label: "so với tháng trước" }}
                />
                <StatsCard
                    title="Tổng Đơn Hàng"
                    value={stats.totalOrders}
                    icon={ShoppingBag}
                    trend={{ value: 5, label: "so với tháng trước" }}
                />
                <StatsCard
                    title="Sản Phẩm"
                    value={stats.totalProducts}
                    icon={Package}
                />
                <StatsCard
                    title="Người Dùng"
                    value={stats.totalUsers}
                    icon={Users}
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Sales Chart */}
                <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h3 className="text-lg font-bold mb-4">Doanh Thu 7 Ngày Qua</h3>
                    <div className="h-80">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={stats.salesChartData}>
                                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                                <XAxis dataKey="name" stroke="#9ca3af" fontSize={12} tickFormatter={(value) => formatDate(value).split(',')[0]} />
                                <YAxis stroke="#9ca3af" fontSize={12} tickFormatter={(value) => `${value / 1000}k`} />
                                <Tooltip
                                    contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                    formatter={(value: number) => formatPrice(value)}
                                />
                                <Line type="monotone" dataKey="total" stroke="#ec4899" strokeWidth={2} dot={{ r: 4 }} activeDot={{ r: 6 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Recent Orders */}
                <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                    <h3 className="text-lg font-bold mb-4">Đơn Hàng Gần Đây</h3>
                    <div className="overflow-x-auto">
                        <table className="w-full text-sm text-left">
                            <thead className="text-xs text-gray-500 uppercase bg-gray-50 dark:bg-gray-800">
                                <tr>
                                    <th className="px-4 py-3">Mã Đơn</th>
                                    <th className="px-4 py-3">Khách Hàng</th>
                                    <th className="px-4 py-3">Tổng Tiền</th>
                                    <th className="px-4 py-3">Trạng Thái</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats.recentOrders.map((order: any) => (
                                    <tr key={order.id} className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                                        <td className="px-4 py-3 font-medium">#{order.id.slice(-6).toUpperCase()}</td>
                                        <td className="px-4 py-3">{order.user?.name || "Guest"}</td>
                                        <td className="px-4 py-3">{formatPrice(order.total)}</td>
                                        <td className="px-4 py-3">
                                            <span className={`px-2 py-1 rounded-full text-xs font-bold ${order.status === 'completed' ? 'bg-green-100 text-green-700' :
                                                    order.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                                                        'bg-gray-100 text-gray-700'
                                                }`}>
                                                {order.status}
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}
