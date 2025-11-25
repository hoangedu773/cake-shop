"use server";

import { prisma } from "@/lib/prisma";
import { CartItem } from "@/types/product";
import { ShippingInfo } from "@/stores/cart-store";
import { revalidatePath } from "next/cache";

interface CreateOrderParams {
    items: CartItem[];
    shippingInfo: ShippingInfo;
    paymentMethod: string;
    userId: string;
    total: number;
}

export async function createOrder(data: CreateOrderParams) {
    try {
        const { items, shippingInfo, paymentMethod, userId, total } = data;

        // Create order in database
        const order = await prisma.order.create({
            data: {
                userId,
                items: JSON.stringify(items),
                shippingInfo: JSON.stringify(shippingInfo),
                paymentMethod,
                total,
                status: "pending",
            },
        });

        revalidatePath("/orders");
        return { success: true, orderId: order.id };
    } catch (error) {
        console.error("Error creating order:", error);
        return { success: false, error: "Failed to create order" };
    }
}

export async function getOrders(userId: string) {
    try {
        const orders = await prisma.order.findMany({
            where: { userId },
            orderBy: { createdAt: "desc" },
        });
        return orders;
    } catch (error) {
        console.error("Error fetching orders:", error);
        return [];
    }
}

export async function getOrderById(orderId: string) {
    try {
        const order = await prisma.order.findUnique({
            where: { id: orderId },
            include: { user: true },
        });
        return order;
    } catch (error) {
        console.error("Error fetching order:", error);
        return null;
    }
}

// --- Admin Actions ---

export async function getAllOrders() {
    try {
        const orders = await prisma.order.findMany({
            orderBy: { createdAt: "desc" },
            include: { user: true },
        });
        return orders;
    } catch (error) {
        console.error("Error fetching all orders:", error);
        return [];
    }
}

export async function updateOrderStatus(orderId: string, status: string) {
    try {
        await prisma.order.update({
            where: { id: orderId },
            data: { status },
        });

        revalidatePath("/orders");
        revalidatePath(`/orders/${orderId}`);
        revalidatePath("/admin/orders");
        revalidatePath(`/admin/orders/${orderId}`);
        return { success: true };
    } catch (error) {
        console.error("Error updating order status:", error);
        return { success: false, error: "Failed to update order status" };
    }
}
