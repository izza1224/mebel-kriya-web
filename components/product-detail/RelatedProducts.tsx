import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Product } from "@/types/firebase";
import { formatPrice } from "@/lib/utils";
import Link from "next/link";

export default function RelatedProducts({ products }: { products: Product[] }) {
  if (!products || products.length === 0) return null;

  return (
    <section className="mt-32">
      <div className="flex justify-between items-end mb-12">
        <div className="space-y-4">
          <span className="font-label-caps text-xs text-primary-stitch uppercase tracking-widest">
            Koleksi Serupa
          </span>
          <h2 className="font-display-lg text-4xl md:text-5xl text-primary-stitch">
            Produk Terkait
          </h2>
        </div>
        <Link href="/produk" className="hidden md:flex items-center text-primary-stitch font-label-caps text-xs uppercase tracking-widest hover:opacity-70 transition-opacity">
          Lihat Semua Produk <ArrowRight className="ml-2 w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((item) => {
          const subtitle = item.specs && item.specs.length > 0 ? item.specs[0].value : item.subcategory;
          return (
            <Link href={`/produk/${item.id}`} key={item.id} className="group cursor-pointer block">
              <div className="relative overflow-hidden rounded-xl bg-surface-container mb-6 aspect-[3/4]">
                <img 
                  src={item.images?.main?.url}
                  alt={item.images?.main?.alt || item.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="space-y-1">
                <h3 className="font-display-lg text-xl text-primary-stitch group-hover:text-primary-stitch/70 transition-colors">
                  {item.name}
                </h3>
                <p className="font-label-caps text-xs text-on-surface-variant uppercase tracking-wider">
                  {subtitle}
                </p>
                {item.price && (
                  <p className="font-semibold text-primary-stitch text-sm mt-2">{formatPrice(item.price)}</p>
                )}
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
