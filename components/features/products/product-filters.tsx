"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, Filter, X, Star, Check } from "lucide-react";
import { cn, formatPrice } from "@/lib/utils";
import { getCategories } from "@/lib/actions/products";

interface ProductFiltersProps {
    className?: string;
}

export default function ProductFilters({ className }: ProductFiltersProps) {
    const router = useRouter();
    const searchParams = useSearchParams();

    // State for accordion sections
    const [openSections, setOpenSections] = useState<Record<string, boolean>>({
        category: true,
        price: true,
        rating: true,
        availability: true,
        sort: true,
    });

    // Filter states
    const [categories, setCategories] = useState<any[]>([]);
    const [priceRange, setPriceRange] = useState([0, 5000000]);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [minRating, setMinRating] = useState<number | null>(null);
    const [inStock, setInStock] = useState(false);
    const [sort, setSort] = useState("newest");

    // Fetch categories
    useEffect(() => {
        const fetchCategories = async () => {
            const data = await getCategories();
            setCategories(data);
        };
        fetchCategories();
    }, []);

    // Initialize from URL
    useEffect(() => {
        const categoryParam = searchParams.get("category");
        if (categoryParam) {
            setSelectedCategories(categoryParam.split(","));
        }

        const minPrice = searchParams.get("minPrice");
        const maxPrice = searchParams.get("maxPrice");
        if (minPrice && maxPrice) {
            setPriceRange([parseInt(minPrice), parseInt(maxPrice)]);
        }

        const ratingParam = searchParams.get("rating");
        if (ratingParam) {
            setMinRating(parseInt(ratingParam));
        }

        const stockParam = searchParams.get("inStock");
        if (stockParam === "true") {
            setInStock(true);
        }

        const sortParam = searchParams.get("sort");
        if (sortParam) {
            setSort(sortParam);
        }
    }, [searchParams]);

    const toggleSection = (section: string) => {
        setOpenSections((prev) => ({
            ...prev,
            [section]: !prev[section],
        }));
    };

    const handleCategoryChange = (slug: string) => {
        setSelectedCategories((prev) => {
            if (prev.includes(slug)) {
                return prev.filter((c) => c !== slug);
            } else {
                return [...prev, slug];
            }
        });
    };

    const applyFilters = () => {
        const params = new URLSearchParams(searchParams.toString());

        // Category
        if (selectedCategories.length > 0) {
            params.set("category", selectedCategories.join(","));
        } else {
            params.delete("category");
        }

        // Price
        params.set("minPrice", priceRange[0].toString());
        params.set("maxPrice", priceRange[1].toString());

        // Rating
        if (minRating) {
            params.set("rating", minRating.toString());
        } else {
            params.delete("rating");
        }

        // Stock
        if (inStock) {
            params.set("inStock", "true");
        } else {
            params.delete("inStock");
        }

        // Sort
        if (sort) {
            params.set("sort", sort);
        }

        // Reset page
        params.set("page", "1");

        router.push(`/products?${params.toString()}`);
    };

    const clearFilters = () => {
        setPriceRange([0, 5000000]);
        setSelectedCategories([]);
        setMinRating(null);
        setInStock(false);
        setSort("newest");
        router.push("/products");
    };

    return (
        <div className={cn("space-y-6", className)}>
            {/* Header Mobile */}
            <div className="lg:hidden flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold flex items-center gap-2">
                    <Filter className="size-5" /> Bộ Lọc
                </h3>
                <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-full">
                    <X className="size-5" />
                </button>
            </div>

            {/* Sort Section */}
            <div className="border-b border-primary/10 pb-6">
                <button
                    className="flex items-center justify-between w-full py-2 font-bold text-text-light dark:text-text-dark hover:text-primary transition-colors"
                    onClick={() => toggleSection("sort")}
                >
                    <span>Sắp Xếp</span>
                    {openSections.sort ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                </button>

                {openSections.sort && (
                    <div className="mt-4 space-y-2 animate-in slide-in-from-top-2 duration-200">
                        <select
                            value={sort}
                            onChange={(e) => setSort(e.target.value)}
                            className="w-full p-2 border border-gray-200 dark:border-gray-700 rounded-lg bg-transparent focus:outline-none focus:ring-2 focus:ring-primary/20"
                        >
                            <option value="newest">Mới nhất</option>
                            <option value="price_asc">Giá: Thấp đến Cao</option>
                            <option value="price_desc">Giá: Cao đến Thấp</option>
                            <option value="name_asc">Tên: A-Z</option>
                            <option value="name_desc">Tên: Z-A</option>
                            <option value="best_selling">Bán chạy nhất</option>
                        </select>
                    </div>
                )}
            </div>

            {/* Categories Section */}
            <div className="border-b border-primary/10 pb-6">
                <button
                    className="flex items-center justify-between w-full py-2 font-bold text-text-light dark:text-text-dark hover:text-primary transition-colors"
                    onClick={() => toggleSection("category")}
                >
                    <span>Danh Mục</span>
                    {openSections.category ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                </button>

                {openSections.category && (
                    <div className="mt-4 space-y-3 animate-in slide-in-from-top-2 duration-200 max-h-60 overflow-y-auto custom-scrollbar">
                        {categories.map((cat) => (
                            <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                                <div className={cn(
                                    "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                                    selectedCategories.includes(cat.slug)
                                        ? "bg-primary border-primary text-white"
                                        : "border-gray-300 group-hover:border-primary"
                                )}>
                                    {selectedCategories.includes(cat.slug) && <Check className="w-3 h-3" />}
                                </div>
                                <input
                                    type="checkbox"
                                    className="hidden"
                                    checked={selectedCategories.includes(cat.slug)}
                                    onChange={() => handleCategoryChange(cat.slug)}
                                />
                                <span className="text-sm text-text-light/80 dark:text-text-dark/80 group-hover:text-primary transition-colors">
                                    {cat.name}
                                </span>
                            </label>
                        ))}
                    </div>
                )}
            </div>

            {/* Price Section */}
            <div className="border-b border-primary/10 pb-6">
                <button
                    className="flex items-center justify-between w-full py-2 font-bold text-text-light dark:text-text-dark hover:text-primary transition-colors"
                    onClick={() => toggleSection("price")}
                >
                    <span>Khoảng Giá</span>
                    {openSections.price ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                </button>

                {openSections.price && (
                    <div className="mt-4 space-y-4 animate-in slide-in-from-top-2 duration-200">
                        <div className="flex items-center justify-between text-sm text-text-light/60 dark:text-text-dark/60">
                            <span>{formatPrice(priceRange[0])}</span>
                            <span>{formatPrice(priceRange[1])}</span>
                        </div>
                        <div className="relative h-2 bg-gray-200 rounded-lg">
                            <div
                                className="absolute h-full bg-primary rounded-lg"
                                style={{
                                    left: `${(priceRange[0] / 5000000) * 100}%`,
                                    right: `${100 - (priceRange[1] / 5000000) * 100}%`
                                }}
                            />
                            <input
                                type="range"
                                min="0"
                                max="5000000"
                                step="50000"
                                value={priceRange[0]}
                                onChange={(e) => {
                                    const val = Math.min(parseInt(e.target.value), priceRange[1] - 50000);
                                    setPriceRange([val, priceRange[1]]);
                                }}
                                className="absolute w-full h-full opacity-0 cursor-pointer z-10"
                            />
                            <input
                                type="range"
                                min="0"
                                max="5000000"
                                step="50000"
                                value={priceRange[1]}
                                onChange={(e) => {
                                    const val = Math.max(parseInt(e.target.value), priceRange[0] + 50000);
                                    setPriceRange([priceRange[0], val]);
                                }}
                                className="absolute w-full h-full opacity-0 cursor-pointer z-10"
                            />
                        </div>
                    </div>
                )}
            </div>

            {/* Rating Section */}
            <div className="border-b border-primary/10 pb-6">
                <button
                    className="flex items-center justify-between w-full py-2 font-bold text-text-light dark:text-text-dark hover:text-primary transition-colors"
                    onClick={() => toggleSection("rating")}
                >
                    <span>Đánh Giá</span>
                    {openSections.rating ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                </button>

                {openSections.rating && (
                    <div className="mt-4 space-y-2 animate-in slide-in-from-top-2 duration-200">
                        {[5, 4, 3].map((rating) => (
                            <label key={rating} className="flex items-center gap-3 cursor-pointer group">
                                <div className={cn(
                                    "w-5 h-5 rounded-full border flex items-center justify-center transition-colors",
                                    minRating === rating
                                        ? "bg-primary border-primary text-white"
                                        : "border-gray-300 group-hover:border-primary"
                                )}>
                                    {minRating === rating && <div className="w-2 h-2 rounded-full bg-white" />}
                                </div>
                                <input
                                    type="radio"
                                    name="rating"
                                    className="hidden"
                                    checked={minRating === rating}
                                    onChange={() => setMinRating(minRating === rating ? null : rating)}
                                />
                                <div className="flex items-center gap-1">
                                    <div className="flex text-yellow-400">
                                        {[...Array(5)].map((_, i) => (
                                            <Star
                                                key={i}
                                                className={cn("size-4", i < rating ? "fill-current" : "text-gray-300")}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-sm text-text-light/60 dark:text-text-dark/60">trở lên</span>
                                </div>
                            </label>
                        ))}
                    </div>
                )}
            </div>

            {/* Availability Section */}
            <div className="border-b border-primary/10 pb-6">
                <button
                    className="flex items-center justify-between w-full py-2 font-bold text-text-light dark:text-text-dark hover:text-primary transition-colors"
                    onClick={() => toggleSection("availability")}
                >
                    <span>Tình Trạng</span>
                    {openSections.availability ? <ChevronUp className="size-4" /> : <ChevronDown className="size-4" />}
                </button>

                {openSections.availability && (
                    <div className="mt-4 space-y-3 animate-in slide-in-from-top-2 duration-200">
                        <label className="flex items-center gap-3 cursor-pointer group">
                            <div className={cn(
                                "w-5 h-5 rounded border flex items-center justify-center transition-colors",
                                inStock
                                    ? "bg-primary border-primary text-white"
                                    : "border-gray-300 group-hover:border-primary"
                            )}>
                                {inStock && <Check className="w-3 h-3" />}
                            </div>
                            <input
                                type="checkbox"
                                className="hidden"
                                checked={inStock}
                                onChange={() => setInStock(!inStock)}
                            />
                            <span className="text-sm text-text-light/80 dark:text-text-dark/80 group-hover:text-primary transition-colors">
                                Còn hàng
                            </span>
                        </label>
                    </div>
                )}
            </div>

            {/* Actions */}
            <div className="pt-4 space-y-3">
                <button
                    onClick={applyFilters}
                    className="w-full bg-primary text-white font-bold py-3 px-4 rounded-lg hover:bg-primary/90 transition-colors shadow-md hover:shadow-lg transform hover:-translate-y-0.5 duration-200"
                >
                    Áp Dụng
                </button>
                <button
                    onClick={clearFilters}
                    className="w-full bg-transparent border border-primary/20 text-text-light dark:text-text-dark font-bold py-3 px-4 rounded-lg hover:bg-primary/5 transition-colors"
                >
                    Xóa Bộ Lọc
                </button>
            </div>
        </div>
    );
}
