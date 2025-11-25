import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");

    if (!query || query.length < 2) {
        return NextResponse.json([]);
    }

    try {
        const products = await prisma.product.findMany({
            where: {
                name: { contains: query },
            },
            take: 5,
            select: {
                name: true,
            },
        });

        const suggestions = products.map((p) => p.name);
        return NextResponse.json(suggestions);
    } catch (error) {
        console.error("Suggestions API Error:", error);
        return NextResponse.json([], { status: 500 });
    }
}
