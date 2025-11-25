import HeroSection from "@/components/features/home/hero-section";
import CategoriesShowcase from "@/components/features/home/categories-showcase";
import FeaturedProducts from "@/components/features/home/featured-products";
import AboutSection from "@/components/features/home/about-section";
import { Metadata } from "next";

import { getProducts } from "@/lib/actions/products";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: "Sweet Bakery - Bánh Ngọt Cho Mọi Khoảnh Khắc",
  description: "Tiệm bánh ngọt Sweet Bakery chuyên cung cấp các loại bánh sinh nhật, bánh cưới, cookies, macarons tươi ngon mỗi ngày.",
};

export default async function Home() {
  const { products } = await getProducts({ limit: 8 });

  return (
    <div className="flex flex-col gap-0">
      <HeroSection />
      <CategoriesShowcase />
      <Suspense fallback={<div>Loading...</div>}>
        <FeaturedProducts products={products} />
      </Suspense>
      <AboutSection />
    </div>
  );
}
