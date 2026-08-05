"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export interface ProductProps {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  badge?: string;
  badgeType?: "default" | "exclusive";
  category?: string;
}

export default function ProductCard({ product }: { product: ProductProps }) {
  return (
    <motion.div 
      className="group product-card flex flex-col h-full"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.7, ease: "easeOut" }}
    >
      <div className="flex flex-col flex-grow">
        <Link href={"/produk/" + product.id} className="flex flex-col flex-grow">
        <div className="relative aspect-[4/5] overflow-hidden rounded-xl mb-6 bg-surface-container-low transition-all duration-500 hover:shadow-[0_20px_40px_rgba(107,79,59,0.08)]">
          <Image 
            src={product.imageUrl} 
            alt={product.name} 
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          
          <div className="absolute inset-0 bg-primary-stitch/10 opacity-0 transition-all duration-300 flex items-center justify-center translate-y-4 group-hover:translate-y-0 group-hover:opacity-100 backdrop-blur-[2px]">
            <button className="bg-white text-primary-stitch px-8 py-3 rounded-full font-label-caps text-xs tracking-widest uppercase shadow-lg hover:bg-primary-stitch hover:text-white transition-colors duration-300">
              Lihat Detail
            </button>
          </div>
          
          {product.badge && (
            <div className={product.badgeType === 'exclusive' ? 'absolute top-4 right-4' : 'absolute top-4 left-4'}>
              <span className={
                product.badgeType === 'exclusive' 
                  ? 'bg-[#4f3a04] text-white px-3 py-1 rounded-full text-[10px] font-label-caps tracking-widest uppercase' 
                  : 'bg-white/90 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-label-caps tracking-widest uppercase'
              }>
                {product.badge}
              </span>
            </div>
          )}
        </div>
        
          <div className="flex flex-col">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-display-lg text-3xl leading-tight group-hover:text-primary-stitch transition-colors">
                {product.name}
              </h3>
            </div>
            <p className="text-on-surface-variant font-body-md text-sm mb-6 line-clamp-2">
              {product.description}
            </p>
          </div>
        </Link>
        
        <div className="mt-auto pt-2">
          <a 
            href={`https://wa.me/6289525853690?text=${encodeURIComponent(`Halo Mebel Kriya, saya tertarik dan ingin menanyakan harga untuk produk *${product.name}*. Boleh minta informasi lebih lanjut?`)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2 bg-[#e9c2a9]/20 text-[#6b4f3b] py-4 rounded-xl hover:bg-primary-stitch hover:text-white transition-all duration-300 group/btn active:scale-[0.98]"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="font-label-caps text-xs tracking-widest uppercase">Tanya Harga via WhatsApp</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
}
