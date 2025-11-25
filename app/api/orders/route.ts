import { auth } from "@/auth";
import { createOrder, getOrders } from "@/lib/actions/orders";
import { NextResponse } from "next/server";

export async function GET(req: Request) {
    const session = await auth();

    if (!session || !session.user) {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    const orders = await getOrders(session.user.id!);
    return NextResponse.json(orders);
}

export async function POST(req: Request) {
    const session = await auth();

    if (!session || !session.user) {
        return new NextResponse("Unauthorized", { status: 401 });
    }

    try {
        const body = await req.json();
        const { items, shippingInfo, paymentMethod, total } = body;

        const result = await createOrder({
            items,
            shippingInfo,
            paymentMethod,
            userId: session.user.id!,
            total,
        });

        if (result.success) {
            return NextResponse.json({ orderId: result.orderId });
        } else {
            return new NextResponse(result.error, { status: 500 });
        }
    } catch (error) {
        console.error("[ORDERS_POST]", error);
        return new NextResponse("Internal Error", { status: 500 });
    }
}
