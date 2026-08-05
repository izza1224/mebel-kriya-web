"use client";

import { useState } from "react";
import GalleryHeader from "@/components/gallery/GalleryHeader";
import GalleryFilter from "@/components/gallery/GalleryFilter";
import MasonryGallery from "@/components/gallery/MasonryGallery";
import GalleryCTA from "@/components/gallery/GalleryCTA";
import { GALLERY_DATA } from "@/data/gallery";
import { GalleryCategory } from "@/lib/types/gallery";

export default function GaleriPage() {
  const [activeCategory, setActiveCategory] = useState<GalleryCategory>("Semua Proyek");

  const filteredItems = GALLERY_DATA.items.filter(
    (item) => activeCategory === "Semua Proyek" || item.category === activeCategory
  );

  return (
    <main className="bg-background-stitch min-h-screen">
      <GalleryHeader />
      <GalleryFilter 
        activeCategory={activeCategory} 
        onCategoryChange={setActiveCategory} 
      />
      <MasonryGallery items={filteredItems} />
      <GalleryCTA />
    </main>
  );
}
