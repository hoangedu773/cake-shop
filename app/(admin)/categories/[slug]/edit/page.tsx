import { prisma } from "@/lib/prisma";
import CategoryForm from "../category-form";
import { notFound } from "next/navigation";

interface EditCategoryPageProps {
    params: Promise<{
        id: string;
    }>;
}

export default async function EditCategoryPage({ params }: EditCategoryPageProps) {
    const { id } = await params;

    const category = await prisma.category.findUnique({
        where: { id },
    });

    if (!category) {
        notFound();
    }

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold font-heading text-gray-900 dark:text-white">Chỉnh Sửa Danh Mục</h1>
            <div className="bg-white dark:bg-card-dark p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                <CategoryForm initialData={category} />
            </div>
        </div>
    );
}
