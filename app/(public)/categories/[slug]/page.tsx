import { Metadata } from "next";
import { notFound } from "next/navigation";
import ProductGrid from "@/components/features/products/product-grid";
import ProductFilters from "@/components/features/products/product-filters";
import Breadcrumb from "@/components/shared/breadcrumb";
import Pagination from "@/components/shared/pagination";
import { LayoutGrid, List } from "lucide-react";
import { getCategoryBySlug, getProducts } from "@/lib/actions/products";
import { Suspense } from "react";

interface CategoryPageProps {
    params: Promise<{
        slug: string;
    }>;
    searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
    const { slug } = await params;
    const category = await getCategoryBySlug(slug);

    if (!category) {
        return {
            title: "Không tìm thấy danh mục",
        };
    }

    return {
        title: `${category.name} - Sweet Bakery`,
        description: category.description || `Các sản phẩm thuộc danh mục ${category.name}`,
    };
}

export default async function CategoryPage({ params, searchParams }: CategoryPageProps) {
    const { slug } = await params;
    const categoryData = await getCategoryBySlug(slug);

    if (!categoryData) {
        notFound();
    }

    const resolvedSearchParams = await searchParams;
    const page = typeof resolvedSearchParams.page === "string" ? parseInt(resolvedSearchParams.page) : 1;
    const limit = typeof resolvedSearchParams.limit === "string" ? parseInt(resolvedSearchParams.limit) : 12;
    const search = typeof resolvedSearchParams.search === "string" ? resolvedSearchParams.search : undefined;
    const sort = typeof resolvedSearchParams.sort === "string" ? resolvedSearchParams.sort : undefined;
    const minPrice = typeof resolvedSearchParams.minPrice === "string" ? parseInt(resolvedSearchParams.minPrice) : undefined;
    const maxPrice = typeof resolvedSearchParams.maxPrice === "string" ? parseInt(resolvedSearchParams.maxPrice) : undefined;

    const { products, total, totalPages } = await getProducts({
        page,
        limit,
        category: slug, // Force category from params
        search,
        sort,
        minPrice,
        maxPrice,
    });

    return (
        <div className="container mx-auto px-4 py-8">
            <Breadcrumb
                items={[
                    { label: "Sản phẩm", href: "/products" },
                    { label: categoryData.name },
                ]}
                className="mb-8"
            />

            <div className="mb-8">
                <h1 className="text-3xl font-bold text-text-light dark:text-text-dark mb-2">{categoryData.name}</h1>
                {categoryData.description && (
                    <p className="text-text-light/60 dark:text-text-dark/60 max-w-2xl">{categoryData.description}</p>
                )}
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-64 flex-shrink-0">
                    <div className="sticky top-24">
                        <ProductFilters />
                    </div>
                </aside>

                {/* Main Content */}
                <div className="flex-1">
                    {/* Toolbar */}
                    <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 bg-card-light dark:bg-card-dark p-4 rounded-xl shadow-sm border border-gray-100 dark:border-gray-800">
                        <p className="text-text-light/60 dark:text-text-dark/60 text-sm">
                            Hiển thị <span className="font-bold text-text-light dark:text-text-dark">{(page - 1) * limit + 1}-{Math.min(page * limit, total)}</span> của <span className="font-bold text-text-light dark:text-text-dark">{total}</span> sản phẩm
                        </p>

                        <div className="flex items-center gap-4">
                            <div className="flex items-center gap-2">
                                <span className="text-sm text-text-light/60 dark:text-text-dark/60">Sắp xếp:</span>
                                <select className="bg-transparent border-none text-sm font-bold focus:ring-0 cursor-pointer text-text-light dark:text-text-dark outline-none">
                                    <option value="newest">Mới nhất</option>
                                    <option value="price_asc">Giá tăng dần</option>
                                    <option value="price_desc">Giá giảm dần</option>
                                    <option value="best_seller">Bán chạy nhất</option>
                                </select>
                            </div>

                            <div className="flex items-center gap-1 border-l border-gray-200 dark:border-gray-700 pl-4">
                                <button className="p-2 text-primary bg-primary/10 rounded-lg">
                                    <LayoutGrid className="size-4" />
                                </button>
                                <button className="p-2 text-text-light/40 dark:text-text-dark/40 hover:text-primary transition-colors">
                                    <List className="size-4" />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Product Grid */}
                    <Suspense fallback={<div>Loading...</div>}>
                        <ProductGrid products={products} />
                    </Suspense>

                    {/* Pagination */}
                    <Pagination
                        currentPage={page}
                        totalPages={totalPages}
                    />
                </div>
            </div>
        </div>
    );
}
