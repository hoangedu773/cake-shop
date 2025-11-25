import Link from "next/link";
import { Cake, Heart, Cookie, Disc, PieChart, IceCream } from "lucide-react";
import SectionHeading from "@/components/shared/section-heading";

const categories = [
    {
        name: "Bánh Sinh Nhật",
        count: "24 sản phẩm",
        icon: Cake,
        href: "/products/birthday-cake",
        color: "bg-pink-100 text-pink-600 dark:bg-pink-900/20 dark:text-pink-400",
    },
    {
        name: "Bánh Cưới",
        count: "12 sản phẩm",
        icon: Heart,
        href: "/products/wedding-cake",
        color: "bg-red-100 text-red-600 dark:bg-red-900/20 dark:text-red-400",
    },
    {
        name: "Cookies",
        count: "35 sản phẩm",
        icon: Cookie,
        href: "/products/cookies",
        color: "bg-amber-100 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400",
    },
    {
        name: "Macarons",
        count: "18 sản phẩm",
        icon: Disc,
        href: "/products/macarons",
        color: "bg-purple-100 text-purple-600 dark:bg-purple-900/20 dark:text-purple-400",
    },
    {
        name: "Bánh Tart",
        count: "15 sản phẩm",
        icon: PieChart,
        href: "/products/tarts",
        color: "bg-orange-100 text-orange-600 dark:bg-orange-900/20 dark:text-orange-400",
    },
    {
        name: "Cupcakes",
        count: "28 sản phẩm",
        icon: IceCream,
        href: "/products/cupcakes",
        color: "bg-blue-100 text-blue-600 dark:bg-blue-900/20 dark:text-blue-400",
    },
];

export default function CategoriesShowcase() {
    return (
        <section className="py-16 sm:py-24 bg-background-light dark:bg-background-dark">
            <div className="container mx-auto px-4">
                <SectionHeading
                    title="Khám Phá Danh Mục"
                    subtitle="Thế Giới Bánh Ngọt"
                />

                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
                    {categories.map((category) => {
                        const Icon = category.icon;
                        return (
                            <Link
                                key={category.name}
                                href={category.href}
                                className="group block text-center p-6 bg-white dark:bg-card-dark rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border border-transparent hover:border-primary/20"
                            >
                                <div className={`flex items-center justify-center size-16 rounded-full mx-auto mb-4 transition-transform group-hover:scale-110 ${category.color}`}>
                                    <Icon className="size-8" />
                                </div>
                                <h3 className="font-bold text-text-light dark:text-text-dark group-hover:text-primary transition-colors">
                                    {category.name}
                                </h3>
                                <p className="text-sm text-text-light/50 dark:text-text-dark/50 mt-1">
                                    {category.count}
                                </p>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
