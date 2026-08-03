"use client";

import { motion } from "framer-motion";
import { GALLERY_DATA } from "@/data/gallery";
import { GalleryCategory } from "@/lib/types/gallery";

interface GalleryFilterProps {
  activeCategory: GalleryCategory;
  onCategoryChange: (category: GalleryCategory) => void;
}

export default function GalleryFilter({ activeCategory, onCategoryChange }: GalleryFilterProps) {
  return (
    <div className="bg-background-stitch py-8 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="flex flex-wrap items-center gap-4 border-b border-outline-variant/50 pb-6">
        {GALLERY_DATA.categories.map((category) => (
          <button
            key={category}
            onClick={() => onCategoryChange(category)}
            className={`px-6 py-2 rounded-full font-label-caps text-label-caps transition-all duration-300 active:scale-95 ${
              activeCategory === category
                ? "bg-primary-stitch text-on-primary"
                : "border border-outline-variant text-on-surface-variant hover:border-primary-stitch hover:text-primary-stitch"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
