"use client";

import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import ProductCard, { ProductProps } from "./ProductCard";

const BASE_PRODUCTS: ProductProps[] = [
  {
    id: "arlow",
    name: "Kursi Lounge Arlow",
    description: "Kursi lounge elegan dengan rangka kayu walnut solid dan dudukan beludru premium berwarna hijau zamrud.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuByBK0RmhEy-mPse3hl5sfPuQSDv5AOvpCA1pJXrUMQNQH2iWZcmAzPYzO5p-Q27Aw5niLgWVhylsKSCS5wzcjkE82A2tBloZKCoCV0jxKhY6gJ-yO2_yNwJn0StUuSPVFv-nR5S6ItjEgSn8cV0dssVG-GxcEBa9a8upsO9yDl0GpGoruBKgzJhYocT3J4e-yBs_O1exxunRAYiVMvyGEaBU0pxUuJo4mB44PxWKu1s99ZDTagiR_-",
    badge: "Produk Terbaru",
    badgeType: "default",
    category: "Kursi"
  },
  {
    id: "horizon",
    name: "Meja Makan Horizon",
    description: "Meja makan bundar dari kayu oak solid berdesain unik dengan aksen kuningan di bagian tengah, sempurna untuk ruang makan modern.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBW_yGEkvda8z7bHwyGCS5xjlvMmPcPBohyLsp0PYrNgzzcymzQ0yf4nTkbxdlfGeApexlu8dYCP4uQRLaFMqGYmhH8XgPGkDpX-BuCDX6RDp71Ym3GU-aQUfgHKg_gtnAgOXEDpZ-6f70FtEWIS9Tu5LHMZirnUW4asKDVRaq4IVwPWRLxBPV1ZCs0wcRrRuJ5ujmN2ySpW6-mlw5DaKEF0n-jQXemMJQYAS-tNFQScjv_D9H0IxpM",
    category: "Meja"
  },
  {
    id: "nocturne",
    name: "Rangka Tempat Tidur Nocturne",
    description: "Tempat peristirahatan profil rendah berlapis beludru Italia. Dibuat dengan sistem penyangga baja tersembunyi untuk kestabilan tanpa suara.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBfPlcmhKQo5ETkSqeL92di991fMGgtKLZ8w0Yp1-DzPaINRl6BL16aHMvsrWIVeYX4wi4qQVsq_ej6v6VlPCWtetHuMfq7wDCDCm2H1dyYixYrz0ylpLRYC0pe7FA2OHWEvwed_b1CSRNbjNq_lvH1VjiH6X9oLQKlvogdCzDEMH-NszjypJxOUHzS9a-_8HT4mYMqUA3CHrc3hftalvkuowNK5qScmh9BgdaRQ_RXR5Sfh0HsWh6j",
    badge: "Eksklusif",
    badgeType: "exclusive",
    category: "Tempat Tidur"
  },
  {
    id: "solstice",
    name: "Lampu Lantai Solstice",
    description: "Kuningan sikat dan kaca tiup tangan. Sebuah patung bercahaya yang menentukan atmosfer ruang tamu modern mana pun.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuAzrxJuYqezSXcUJ46_cisKC4COOQhCsuhrV2qswmwRSLg_YTKchRhsLSkebV6VybgTN5G8hhHseIwNQp5neJ3bouBEIRTUcyaSe371cS1Ucy7Pr3u6a9fxhu9uQK94OothkSeuWlpHxp85_COq1zcOCtZqPYu0VAdqkVZpoF0VeVAR9uiH8T0YXoZtD8cEHbjWjsXPMeLAjzfLajUyy_MEEL2w6jKBABihxTemtalnK6QYYOfDzeDf",
    category: "Lampu"
  },
  {
    id: "eksekutif",
    name: "Meja Kerja Eksekutif",
    description: "Meja kerja mewah berlapis kulit Italia dengan manajemen kabel terintegrasi.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuBEhSP9_D7yUlCEVzNayru_sBD_6eU9ITq2l2il5g1ERHnQPvzazPUpa3GiDPDW1Z81dVWeYDzuwx2EHyZDxzcESXaPm_cv-LprgD9EyyilWVSuf2y7vCLkoSlaCrP_wes9rOYCQKGwsd1DID_ra9i28NsLtKU2m0Y9kg_y4nZ4dMbpc77lT34Mv4ajMOFS5LYsyLiPwlOQ8RXgWoHPkz4SRwcEhw4czCv5kOTzm3F58EbOn-C54UbB",
    category: "Meja"
  },
  {
    id: "cloud",
    name: "Sofa Modular Cloud",
    description: "Kemewahan adaptif untuk rumah modern. Sistem modul empuk yang dapat dikonfigurasi ulang sesuai kebutuhan pertemuan Anda.",
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDskKQ2euCjX_wpcSXa-ugLNgONxiMaXIeYQJw2RjjPvCXQ9YuFZFARMdcL8ye9XBNgGF8619M79cT5ifIol5q8dWrDw0sxiKVJ65SR2POLAyj7Db7vzEwDf_cNQpRWwtrymXMZaGpZDO7mdeV-A8Xlmew4OQmkfYxSmnLRguGIVQcJgSfASMU8mfKifzB-tPkYy3p_0vzaOZ_1w818lrOvfvGTDkx6VHEFUHBhV3QnR9DTSMGqGpYL",
    category: "Sofa"
  }
];

// Duplicate base products to simulate 42 items
const DUMMY_PRODUCTS = Array.from({ length: 42 }).map((_, i) => {
  const base = BASE_PRODUCTS[i % BASE_PRODUCTS.length];
  return { ...base, id: `${base.id}-${i}` }; // Make IDs unique
});

interface ProductGridProps {
  activeCategory: string;
  searchQuery: string;
}

export default function ProductGrid({ activeCategory, searchQuery }: ProductGridProps) {
  const [displayedCount, setDisplayedCount] = useState(6);

  const filteredProducts = useMemo(() => {
    return DUMMY_PRODUCTS.filter(product => {
      const matchCategory = activeCategory === "Semua Produk" || product.category === activeCategory;
      const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    });
  }, [activeCategory, searchQuery]);

  const visibleProducts = filteredProducts.slice(0, displayedCount);

  const handleLoadMore = () => {
    setDisplayedCount(prev => prev + 6);
  };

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
