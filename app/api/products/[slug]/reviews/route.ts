import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";

const reviewSchema = z.object({
    rating: z.number().min(1).max(5),
    comment: z.string().optional(),
    userId: z.string(),
});

export async function GET(
    request: NextRequest,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params;

        const product = await prisma.product.findUnique({
            where: { slug },
            select: { id: true },
        });

        if (!product) {
            return NextResponse.json(
                { error: "Product not found" },
                { status: 404 }
            );
        }

        const reviews = await prisma.review.findMany({
            where: {
                productId: product.id,
            },
            include: {
                user: {
                    select: {
                        name: true,
                        // image: true, // Uncomment if user has image
                    },
                },
            },
            orderBy: {
                createdAt: "desc",
            },
        });

        return NextResponse.json(reviews);
    } catch (error) {
        console.error("Error fetching reviews:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}

export async function POST(
    request: NextRequest,
    { params }: { params: Promise<{ slug: string }> }
) {
    try {
        const { slug } = await params;
        const body = await request.json();

        // Validate body
        const validatedData = reviewSchema.parse(body);

        const product = await prisma.product.findUnique({
            where: { slug },
            select: { id: true },
        });

        if (!product) {
            return NextResponse.json(
                { error: "Product not found" },
                { status: 404 }
            );
        }

        // Create review
        const review = await prisma.review.create({
            data: {
                ...validatedData,
                productId: product.id,
            },
        });

        // Update product rating
        const aggregates = await prisma.review.aggregate({
            where: { productId: product.id },
            _avg: { rating: true },
            _count: { rating: true },
        });

        await prisma.product.update({
            where: { id: product.id },
            data: {
                rating: aggregates._avg.rating || 0,
                reviewCount: aggregates._count.rating || 0,
            },
        });

        return NextResponse.json(review, { status: 201 });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: "Validation Error", details: error.errors },
                { status: 400 }
            );
        }

        console.error("Error creating review:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
