import prisma from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get("q");

    if (!query) {
        return NextResponse.json({ products: [], categories: [] });
    }

    try {
        const [products, categories] = await Promise.all([
            prisma.product.findMany({
                where: {
                    OR: [
                        { name: { contains: query } }, // SQLite doesn't support mode: 'insensitive' directly in all versions, but usually it is case-insensitive by default or we need raw query. For now assuming standard behavior.
                        { description: { contains: query } },
                    ],
                },
                take: 5,
                select: {
                    id: true,
                    name: true,
                    slug: true,
                    price: true,
                    images: true,
                },
            }),
            prisma.category.findMany({
                where: {
                    name: { contains: query },
                },
                take: 3,
                select: {
                    id: true,
                    name: true,
                    slug: true,
                },
            }),
        ]);

        return NextResponse.json({ products, categories });
    } catch (error) {
        console.error("Search API Error:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
