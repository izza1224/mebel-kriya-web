"use client";

import { motion } from "framer-motion";
import { Search } from "lucide-react";

const categories = [
  "Semua Produk",
  "Kursi",
  "Meja",
  "Sofa",
  "Tempat Tidur",
  "Lampu",
  "Penyimpanan"
];

interface ProductHeroProps {
  activeCategory: string;
  setActiveCategory: (cat: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export default function ProductHero({ activeCategory, setActiveCategory, searchQuery, setSearchQuery }: ProductHeroProps) {
  return (
    <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-16 pt-32">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <motion.div 
          className="max-w-2xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h1 className="font-display-lg text-4xl md:text-6xl mb-6 leading-tight tracking-tight">
            Kurasi Furnitur <br />
            <span className="italic font-normal">Terbaik</span>
          </h1>
          <p className="font-body-lg text-lg text-on-surface-variant max-w-lg">
            Jelajahi produk furnitur buatan tangan kami yang eksklusif, di mana keahlian tradisional bertemu dengan kemewahan minimalis modern.
          </p>
        </motion.div>
        
        <motion.div 
          className="flex items-center gap-4 bg-white/90 shadow-md p-3 rounded-full border border-outline-variant/30 transition-all focus-within:shadow-lg focus-within:border-primary-stitch"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <Search className="ml-4 text-primary-stitch w-5 h-5" />
          <input 
            className="bg-transparent border-none focus:outline-none focus:ring-0 text-base font-body-md w-48 md:w-64 placeholder:text-on-surface-variant/50 text-on-surface" 
            placeholder="Cari produk..." 
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </motion.div>
      </div>

      <motion.div 
        className="flex overflow-x-auto scrollbar-hide gap-4 pb-4 border-b border-outline-variant/20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
      >
        {categories.map((category) => (
          <button 
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-8 py-3 rounded-full font-label-caps text-xs tracking-widest uppercase whitespace-nowrap transition-all duration-300 ${
              activeCategory === category 
                ? "bg-primary-stitch text-white" 
                : "bg-surface-container-high text-on-surface-variant hover:bg-secondary-container"
            }`}
          >
            {category}
          </button>
        ))}
      </motion.div>
    </section>
  );
}
