import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { z } from "zod";
import { Prisma } from "@prisma/client";

// Schema for product creation
const productSchema = z.object({
    name: z.string().min(1),
    slug: z.string().min(1),
    description: z.string(),
    price: z.number().min(0),
    originalPrice: z.number().optional(),
    images: z.array(z.string()).min(1),
    categoryId: z.string(),
    stock: z.number().int().min(0).default(0),
    isNew: z.boolean().optional(),
    isSale: z.boolean().optional(),
    isBestSeller: z.boolean().optional(),
});

export async function GET(request: NextRequest) {
    try {
        const searchParams = request.nextUrl.searchParams;

        // Pagination
        const page = parseInt(searchParams.get("page") || "1");
        const limit = parseInt(searchParams.get("limit") || "12");
        const skip = (page - 1) * limit;

        // Filtering
        const category = searchParams.get("category");
        const minPrice = searchParams.get("minPrice");
        const maxPrice = searchParams.get("maxPrice");
        const search = searchParams.get("search");
        const sort = searchParams.get("sort"); // price-asc, price-desc, name-asc, newest

        const where: Prisma.ProductWhereInput = {};

        if (category) {
            where.category = {
                slug: category,
            };
        }

        if (minPrice || maxPrice) {
            where.price = {};
            if (minPrice) where.price.gte = parseFloat(minPrice);
            if (maxPrice) where.price.lte = parseFloat(maxPrice);
        }

        if (search) {
            where.name = {
                contains: search,
            };
        }

        // Sorting
        let orderBy: Prisma.ProductOrderByWithRelationInput = { createdAt: "desc" };

        if (sort === "price-asc") orderBy = { price: "asc" };
        else if (sort === "price-desc") orderBy = { price: "desc" };
        else if (sort === "name-asc") orderBy = { name: "asc" };
        else if (sort === "newest") orderBy = { createdAt: "desc" };

        // Execute query
        const [products, total] = await Promise.all([
            prisma.product.findMany({
                where,
                orderBy,
                skip,
                take: limit,
                include: {
                    category: true,
                },
            }),
            prisma.product.count({ where }),
        ]);

        // Parse images JSON
        const parsedProducts = products.map(product => ({
            ...product,
            images: JSON.parse(product.images),
        }));

        return NextResponse.json({
            products: parsedProducts,
            total,
            page,
            totalPages: Math.ceil(total / limit),
        });
    } catch (error) {
        console.error("Error fetching products:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();

        // Validate body
        const validatedData = productSchema.parse(body);

        // Convert images array to JSON string
        const productData = {
            ...validatedData,
            images: JSON.stringify(validatedData.images),
        };

        const product = await prisma.product.create({
            data: productData,
        });

        return NextResponse.json(product, { status: 201 });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return NextResponse.json(
                { error: "Validation Error", details: error.errors },
                { status: 400 }
            );
        }

        console.error("Error creating product:", error);
        return NextResponse.json(
            { error: "Internal Server Error" },
            { status: 500 }
        );
    }
}
