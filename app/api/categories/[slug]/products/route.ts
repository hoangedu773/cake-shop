import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params;
        const searchParams = request.nextUrl.searchParams;

        // Pagination
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "12");
        const skip = (page - 1) * limit;

        // Find category first
        const category = await prisma.category.findUnique({
            where: { slug },
        });

        if (!category) {
            return NextResponse.json(
                { error: "Category not found" },
                { status: 404 }
            );
        }

        // Get products in category
        const [products, total] = await Promise.all([
            prisma.product.findMany({
                where: {
                    categoryId: category.id,
                },
                orderBy: {
                    createdAt: "desc",
                },
                skip,
                take: limit,
                include: {
                    category: true,
                },
            }),
            prisma.product.count({
                where: {
                    categoryId: category.id,
                },
            }),
        ]);

        // Parse images JSON
        const parsedProducts = products.map(product => ({
            ...product,
            images: JSON.parse(product.images),
        }));

        return NextResponse.json({
            category,
            products: parsedProducts,
            total,
            page,
            totalPages: Math.ceil(total / limit),
        });
    } catch (error) {
        console.error("Error fetching category products:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
