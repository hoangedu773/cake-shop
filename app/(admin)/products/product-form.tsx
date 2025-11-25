"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import ImageUpload from "@/components/admin/image-upload";
import { createProduct, updateProduct, getCategories } from "@/lib/actions/products";

const productSchema = z.object({
    name: z.string().min(2, "Tên sản phẩm phải có ít nhất 2 ký tự"),
    description: z.string().min(10, "Mô tả phải có ít nhất 10 ký tự"),
    price: z.string().min(1, "Vui lòng nhập giá"),
    compareAtPrice: z.string().optional(),
    stock: z.string().min(1, "Vui lòng nhập số lượng tồn kho"),
    categoryId: z.string().min(1, "Vui lòng chọn danh mục"),
    images: z.array(z.string()).min(1, "Vui lòng upload ít nhất 1 ảnh"),
});

type ProductFormData = z.infer<typeof productSchema>;

interface ProductFormProps {
    initialData?: any;
}

export default function ProductForm({ initialData }: ProductFormProps) {
    const router = useRouter();
    const [categories, setCategories] = useState<any[]>([]);
    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        watch,
        formState: { errors },
    } = useForm<ProductFormData>({
        resolver: zodResolver(productSchema),
        defaultValues: initialData
            ? {
                ...initialData,
                price: initialData.price.toString(),
                compareAtPrice: initialData.compareAtPrice?.toString() || "",
                stock: initialData.stock.toString(),
                categoryId: initialData.categoryId,
                images: initialData.images || [],
            }
            : {
                name: "",
                description: "",
                price: "",
                compareAtPrice: "",
                stock: "0",
                categoryId: "",
                images: [],
            },
    });

    const images = watch("images");

    useEffect(() => {
        const fetchCategories = async () => {
            const data = await getCategories();
            setCategories(data);
        };
        fetchCategories();
    }, []);

    const onSubmit = async (data: ProductFormData) => {
        setLoading(true);
        try {
            if (initialData) {
                await updateProduct(initialData.id, data);
                toast.success("Cập nhật sản phẩm thành công");
            } else {
                await createProduct(data);
                toast.success("Tạo sản phẩm thành công");
            }
            router.push("/admin/products");
            router.refresh();
        } catch (error) {
            toast.error("Có lỗi xảy ra");
        } finally {
            setLoading(false);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 max-w-4xl">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium mb-1">Tên sản phẩm</label>
                        <input
                            {...register("name")}
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            placeholder="Bánh kem dâu tây"
                        />
                        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
                    </div>

                    <div>
                        <label className="block text-sm font-medium mb-1">Mô tả</label>
                        <textarea
                            {...register("description")}
                            rows={5}
                            className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            placeholder="Mô tả chi tiết về sản phẩm..."
                        />
                        {errors.description && <p className="text-red-500 text-sm mt-1">{errors.description.message}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Giá (VNĐ)</label>
                            <input
                                type="number"
                                {...register("price")}
                                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                placeholder="150000"
                            />
                            {errors.price && <p className="text-red-500 text-sm mt-1">{errors.price.message}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Giá gốc (VNĐ) - Tùy chọn</label>
                            <input
                                type="number"
                                {...register("compareAtPrice")}
                                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                placeholder="200000"
                            />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium mb-1">Tồn kho</label>
                            <input
                                type="number"
                                {...register("stock")}
                                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                                placeholder="100"
                            />
                            {errors.stock && <p className="text-red-500 text-sm mt-1">{errors.stock.message}</p>}
                        </div>
                        <div>
                            <label className="block text-sm font-medium mb-1">Danh mục</label>
                            <select
                                {...register("categoryId")}
                                className="w-full px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none transition-all"
                            >
                                <option value="">Chọn danh mục</option>
                                {categories.map((cat) => (
                                    <option key={cat.id} value={cat.id}>
                                        {cat.name}
                                    </option>
                                ))}
                            </select>
                            {errors.categoryId && <p className="text-red-500 text-sm mt-1">{errors.categoryId.message}</p>}
                        </div>
                    </div>
                </div>

                <div>
                    <label className="block text-sm font-medium mb-4">Hình ảnh sản phẩm</label>
                    <ImageUpload
                        value={images}
                        onChange={(urls) => setValue("images", urls)}
                        onRemove={(url) => setValue("images", images.filter((current) => current !== url))}
                    />
                    {errors.images && <p className="text-red-500 text-sm mt-1">{errors.images.message}</p>}
                </div>
            </div>

            <div className="flex justify-end gap-4">
                <button
                    type="button"
                    onClick={() => router.back()}
                    className="px-6 py-2 border border-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                >
                    Hủy
                </button>
                <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-2 bg-primary text-white rounded-lg font-bold hover:bg-primary/90 transition-colors flex items-center gap-2"
                >
                    {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                    {initialData ? "Cập Nhật" : "Tạo Sản Phẩm"}
                </button>
            </div>
        </form>
    );
}
