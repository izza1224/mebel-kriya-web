"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle, Loader2 } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { Product } from "@/types/firebase";
import { getFeaturedProducts } from "@/services/firebase/products";

export default function ProductShowcase() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await getFeaturedProducts();
        setProducts(data);
      } catch (error) {
        console.error("Error fetching featured products:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  if (loading) {
    return (
      <section className="py-section-gap flex justify-center items-center h-96">
        <Loader2 className="w-8 h-8 animate-spin text-primary-stitch" />
      </section>
    );
  }

  if (products.length === 0) {
    return null; // Hide if no featured products
  }

  return (
    <section className="py-section-gap">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <span className="text-primary-stitch font-label-caps text-label-caps tracking-[0.2em] uppercase">
            Produk Kami
          </span>
          <h2 className="font-display-lg text-headline-lg mt-4">Produk Unggulan</h2>
        </div>
        <Link href="/produk" className="text-on-surface-variant font-label-caps text-label-caps border-b border-primary-stitch/20 pb-1 hover:text-primary-stitch transition-colors cursor-pointer">
          JELAJAHI SEMUA
        </Link>
      </div>
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
          {products.map((product) => {
            const firstSpec = product.specs?.[0]?.value || "";
            const secondSpec = product.specs?.[1]?.value || "";
            const waText = product.price
              ? `Halo Mebel Kriya, saya mau pesan produk ${product.name}.`
              : `Halo Mebel Kriya, saya mau tanya harga untuk produk ${product.name}.`;

            return (
              <div key={product.id} className="group cursor-pointer flex flex-col h-full">
                <Link href={`/produk/${product.id}`} className="relative aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden mb-6 block">
                  <img
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    alt={product.images.main.alt}
                    src={product.images.main.url}
                  />
                </Link>
                <Link href={`/produk/${product.id}`}>
                  <h3 className="font-headline-md text-body-lg mb-1 group-hover:text-primary-stitch transition-colors">{product.name}</h3>
                </Link>
                <div className="flex gap-2 mb-4 flex-wrap">
                  {firstSpec && (
                    <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-caps text-[10px] rounded-full uppercase">
                      {firstSpec}
                    </span>
                  )}
                  {secondSpec && (
                    <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-caps text-[10px] rounded-full uppercase">
                      {secondSpec}
                    </span>
                  )}
                </div>
                {product.price && (
                  <p className="text-primary-stitch font-semibold mb-6">{formatPrice(product.price)}</p>
                )}
                
                <div className="mt-auto flex flex-col gap-3">
                  <Link href={`/produk/${product.id}`} className="w-full text-center bg-primary-stitch text-white py-4 rounded-xl font-label-caps text-xs tracking-widest uppercase hover:bg-[#4f3a04] transition-colors shadow-lg">
                    Lihat Detail
                  </Link>
                  <a 
                    href={`https://wa.me/6289525853690?text=${encodeURIComponent(waText)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 bg-[#e9c2a9]/20 text-[#6b4f3b] py-4 rounded-xl hover:bg-primary-stitch hover:text-white transition-all duration-300 group/btn active:scale-[0.98]"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span className="font-label-caps text-xs tracking-widest uppercase">Pesan via WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
