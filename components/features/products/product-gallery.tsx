"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface ProductGalleryProps {
    images: string[];
    className?: string;
}

export default function ProductGallery({ images, className }: ProductGalleryProps) {
    const [selectedImage, setSelectedImage] = useState(images[0]);

    return (
        <div className={cn("flex flex-col gap-4", className)}>
            {/* Main Image */}
            <div className="relative w-full aspect-square bg-card-light dark:bg-card-dark rounded-xl overflow-hidden shadow-sm group">
                <Image
                    src={selectedImage}
                    alt="Product Image"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105 cursor-zoom-in"
                    priority
                />
                <div className="absolute top-4 left-4">
                    <span className="bg-primary text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                        BESTSELLER
                    </span>
                </div>
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
                {images.map((image, index) => (
                    <button
                        key={index}
                        className={cn(
                            "relative aspect-square rounded-lg overflow-hidden border-2 transition-all duration-200",
                            selectedImage === image
                                ? "border-primary ring-2 ring-primary/20"
                                : "border-transparent hover:border-primary/50 opacity-70 hover:opacity-100"
                        )}
                        onClick={() => setSelectedImage(image)}
                    >
                        <Image
                            src={image}
                            alt={`Product Thumbnail ${index + 1}`}
                            fill
                            className="object-cover"
                        />
                    </button>
                ))}
            </div>
        </div>
    );
}
