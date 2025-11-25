import { unstable_cache } from "next/cache";
import prisma from "@/lib/prisma";

/**
 * Cache wrapper cho danh sách sản phẩm
 * Revalidate: 1 giờ (3600 giây)
 */
export const getCachedProducts = unstable_cache(
    async (params: any) => {
        const { getProducts } = await import("@/lib/actions/products");
        return getProducts(params);
    },
    ["products-list"],
    {
        revalidate: 3600,
        tags: ["products"],
    }
);

/**
 * Cache wrapper cho danh mục
 * Revalidate: 24 giờ (86400 giây)
 */
export const getCachedCategories = unstable_cache(
    async () => {
        const { getCategories } = await import("@/lib/actions/products");
        return getCategories();
    },
    ["categories-list"],
    {
        revalidate: 86400,
        tags: ["categories"],
    }
);

/**
 * Cache wrapper cho chi tiết sản phẩm
 * Revalidate: 2 giờ (7200 giây)
 */
export const getCachedProductBySlug = unstable_cache(
    async (slug: string) => {
        const { getProductBySlug } = await import("@/lib/actions/products");
        return getProductBySlug(slug);
    },
    ["product-detail"],
    {
        revalidate: 7200,
        tags: ["product"],
    }
);
