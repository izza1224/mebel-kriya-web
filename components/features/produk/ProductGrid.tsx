"use client";

import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import ProductCard from "./ProductCard";
import { useProducts } from "@/hooks/useProducts";
import { Loader2 } from "lucide-react";

interface ProductGridProps {
  activeCategory: string;
  searchQuery: string;
}

export default function ProductGrid({ activeCategory, searchQuery }: ProductGridProps) {
  const [displayedCount, setDisplayedCount] = useState(6);
  const { products, loading } = useProducts();

  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      if (!product.isPublished) return false;
      const matchCategory = activeCategory === "Semua Produk" || product.category === activeCategory;
      const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [products, activeCategory, searchQuery]);

  const visibleProducts = filteredProducts.slice(0, displayedCount);

  const handleLoadMore = () => {
    setDisplayedCount(prev => prev + 6);
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center py-32">
        <Loader2 className="w-8 h-8 animate-spin text-primary-stitch" />
      </div>
    );
  }

  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
      {visibleProducts.length === 0 ? (
        <div className="text-center py-20 text-on-surface-variant font-body-md">
          Tidak ada produk yang cocok dengan pencarian atau filter Anda.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
      
      {displayedCount < filteredProducts.length && (
        <motion.div 
          className="mt-24 flex flex-col items-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="text-on-surface-variant font-body-md mb-6">
            Menampilkan {visibleProducts.length} dari {filteredProducts.length} karya istimewa
          </p>
          <button 
            onClick={handleLoadMore}
            className="border border-primary-stitch text-primary-stitch px-12 py-4 rounded-full font-label-caps text-xs tracking-widest uppercase hover:bg-primary-stitch hover:text-white transition-all duration-300 active:scale-95"
          >
            Lihat Produk Lainnya
          </button>
        </motion.div>
      )}
    </section>
  );
}
