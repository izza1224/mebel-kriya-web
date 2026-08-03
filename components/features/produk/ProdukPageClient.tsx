"use client";

import { useState } from "react";
import ProductHero from "./ProductHero";
import ProductGrid from "./ProductGrid";
import BespokeCta from "./BespokeCta";

export default function ProdukPageClient() {
  const [activeCategory, setActiveCategory] = useState("Semua Produk");
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <main className="w-full bg-background-stitch min-h-screen">
      <ProductHero 
        activeCategory={activeCategory} 
        setActiveCategory={setActiveCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <ProductGrid 
        activeCategory={activeCategory} 
        searchQuery={searchQuery} 
      />
      <BespokeCta />
    </main>
  );
}
