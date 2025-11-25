"use server";

import prisma from "@/lib/prisma";
import { Prisma } from "@prisma/client";
import { revalidatePath } from "next/cache";

export async function getProducts({
    page = 1,
    limit = 12,
    category,
    search,
    sort,
    minPrice,
    maxPrice,
    rating,
    inStock,
}: {
    page?: number;
    limit?: number;
    category?: string;
    search?: string;
    sort?: string;
    minPrice?: number;
    maxPrice?: number;
    rating?: number;
    inStock?: boolean;
}) {
    try {
        const skip = (page - 1) * limit;

        const where: Prisma.ProductWhereInput = {
            AND: [
                category
                    ? {
                        category: {
                            slug: {
                                in: category.split(","),
                            },
                        },
                    }
                    : {},
                search
                    ? {
                        OR: [
                            { name: { contains: search } },
                            { description: { contains: search } },
                        ],
                    }
                    : {},
                minPrice ? { price: { gte: minPrice } } : {},
                maxPrice ? { price: { lte: maxPrice } } : {},
                inStock ? { stock: { gt: 0 } } : {},
            ],
        };

        let orderBy: Prisma.ProductOrderByWithRelationInput = { createdAt: "desc" };

        if (sort === "price_asc") {
            orderBy = { price: "asc" };
        } else if (sort === "price_desc") {
            orderBy = { price: "desc" };
        } else if (sort === "name_asc") {
            orderBy = { name: "asc" };
        } else if (sort === "name_desc") {
            orderBy = { name: "desc" };
        } else if (sort === "best_selling") {
            orderBy = { createdAt: "desc" };
        }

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

        const parsedProducts = products.map((product) => ({
            ...product,
            images: typeof product.images === 'string' ? JSON.parse(product.images) : product.images,
        }));

        return {
            products: parsedProducts,
            total,
            page,
            totalPages: Math.ceil(total / limit),
        };
    } catch (error) {
        console.error("Error fetching products:", error);
        throw new Error("Failed to fetch products");
    }
}

export async function getProductBySlug(slug: string) {
    try {
        const product = await prisma.product.findUnique({
            where: { slug },
            include: {
                category: true,
                reviews: {
                    include: {
                        user: {
                            select: {
                                name: true,
                                // image: true, 
                            },
                        },
                    },
                    orderBy: {
                        createdAt: "desc",
                    },
                },
            },
        });

        if (!product) return null;

        return {
            ...product,
            images: typeof product.images === 'string' ? JSON.parse(product.images) : product.images,
        };
    } catch (error) {
        console.error("Error fetching product:", error);
        return null;
    }
}

export async function getCategories() {
    try {
        const categories = await prisma.category.findMany({
            include: {
                _count: {
                    select: { products: true },
                },
            },
        });
        return categories;
    } catch (error) {
        console.error("Error fetching categories:", error);
        return [];
    }
}

export async function getCategoryBySlug(slug: string) {
    try {
        const category = await prisma.category.findUnique({
            where: { slug },
        });
        return category;
    } catch (error) {
        console.error("Error fetching category:", error);
        return null;
    }
}

// --- Admin Actions ---

export async function createProduct(data: any) {
    try {
        const { name, description, price, compareAtPrice, stock, categoryId, images, status } = data;

        // Generate slug from name
        const slug = name
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)+/g, "");

        const product = await prisma.product.create({
            data: {
                name,
                slug,
                description,
                price: parseFloat(price),
                compareAtPrice: compareAtPrice ? parseFloat(compareAtPrice) : null,
                stock: parseInt(stock),
                categoryId,
                images: JSON.stringify(images),
                // status, // Assuming we might add status later to schema, or use stock > 0 logic
            },
        });

        revalidatePath("/products");
        revalidatePath("/admin/products");
        return { success: true, product };
    } catch (error) {
        console.error("Error creating product:", error);
        return { success: false, error: "Failed to create product" };
    }
}

export async function updateProduct(id: string, data: any) {
    try {
        const { name, description, price, compareAtPrice, stock, categoryId, images } = data;

        const product = await prisma.product.update({
            where: { id },
            data: {
                name,
                description,
                price: parseFloat(price),
                compareAtPrice: compareAtPrice ? parseFloat(compareAtPrice) : null,
                stock: parseInt(stock),
                categoryId,
                images: JSON.stringify(images),
            },
        });

        revalidatePath("/products");
        revalidatePath(`/products/${product.slug}`);
        revalidatePath("/admin/products");
        return { success: true, product };
    } catch (error) {
        console.error("Error updating product:", error);
        return { success: false, error: "Failed to update product" };
    }
}

export async function deleteProduct(id: string) {
    try {
        await prisma.product.delete({
            where: { id },
        });

        revalidatePath("/products");
        revalidatePath("/admin/products");
        return { success: true };
    } catch (error) {
        console.error("Error deleting product:", error);
        return { success: false, error: "Failed to delete product" };
    }
}

export async function createCategory(data: any) {
    try {
        const { name, description } = data;
        const slug = name
            .toLowerCase()
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .replace(/[^a-z0-9]+/g, "-")
            .replace(/(^-|-$)+/g, "");

        const category = await prisma.category.create({
            data: {
                name,
                slug,
                description,
            },
        });

        revalidatePath("/products");
        revalidatePath("/admin/categories");
        return { success: true, category };
    } catch (error) {
        console.error("Error creating category:", error);
        return { success: false, error: "Failed to create category" };
    }
}

export async function updateCategory(id: string, data: any) {
    try {
        const { name, description } = data;

        const category = await prisma.category.update({
            where: { id },
            data: {
                name,
                description,
            },
        });

        revalidatePath("/products");
        revalidatePath("/admin/categories");
        return { success: true, category };
    } catch (error) {
        console.error("Error updating category:", error);
        return { success: false, error: "Failed to update category" };
    }
}

export async function deleteCategory(id: string) {
    try {
        await prisma.category.delete({
            where: { id },
        });

        revalidatePath("/products");
        revalidatePath("/admin/categories");
        return { success: true };
    } catch (error) {
        console.error("Error deleting category:", error);
        return { success: false, error: "Failed to delete category" };
    }
}
