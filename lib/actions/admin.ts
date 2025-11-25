"use server";

import { prisma } from "@/lib/prisma";

export async function getDashboardStats() {
    try {
        const [totalSales, totalOrders, totalProducts, totalUsers] = await Promise.all([
            prisma.order.aggregate({
                _sum: { total: true },
                where: { status: "completed" },
            }),
            prisma.order.count(),
            prisma.product.count(),
            prisma.user.count(),
        ]);

        // Get recent orders
        const recentOrders = await prisma.order.findMany({
            take: 5,
            orderBy: { createdAt: "desc" },
            include: { user: true },
        });

        // Get sales over time (last 7 days)
        // This is a simplified example. For production, use raw SQL or more complex grouping.
        const sevenDaysAgo = new Date();
        sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

        const recentSales = await prisma.order.findMany({
            where: {
                createdAt: { gte: sevenDaysAgo },
                status: "completed",
            },
            select: {
                createdAt: true,
                total: true,
            },
        });

        // Group by day
        const salesByDay = recentSales.reduce((acc, order) => {
            const date = order.createdAt.toISOString().split("T")[0];
            acc[date] = (acc[date] || 0) + order.total;
            return acc;
        }, {} as Record<string, number>);

        const salesChartData = Object.entries(salesByDay).map(([date, total]) => ({
            name: date,
            total,
        })).sort((a, b) => a.name.localeCompare(b.name));

        return {
            totalSales: totalSales._sum.total || 0,
            totalOrders,
            totalProducts,
            totalUsers,
            recentOrders,
            salesChartData,
        };
    } catch (error) {
        console.error("Error fetching dashboard stats:", error);
        return {
            totalSales: 0,
            totalOrders: 0,
            totalProducts: 0,
            totalUsers: 0,
            recentOrders: [],
            salesChartData: [],
        };
    }
}
