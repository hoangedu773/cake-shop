import { getProductBySlug } from "@/lib/actions/products";
import { prisma } from "@/lib/prisma";
import ProductForm from "../product-form";
import { notFound } from "next/navigation";

interface EditProductPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditProductPage({ params }: EditProductPageProps) {
    const { id } = await params;

    // Fetch product by ID directly since we are in admin and need ID, not slug
    const product = await prisma.product.findUnique({
        where: { id },
    });

    if (!product) {
        notFound();
    }

    // Parse images if string
    const formattedProduct = {
        ...product,
        images: typeof product.images === 'string' ? JSON.parse(product.images) : product.images,
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold font-heading text-gray-900 dark:text-white">Chỉnh Sửa Sản Phẩm</h1>
            <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <ProductForm initialData={formattedProduct} />
            </div>
        </div>
    );
}
