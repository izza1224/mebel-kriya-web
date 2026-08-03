import Image from "next/image";
import { ArrowRight, Plus } from "lucide-react";
import { ProductDetail } from "@/data/product-detail";
import Link from "next/link";

export default function RelatedProducts({ products }: { products: ProductDetail["relatedProducts"] }) {
  return (
    <section className="mt-32">
      <div className="flex justify-between items-end mb-12">
        <div className="space-y-4">
          <span className="font-label-caps text-xs text-primary-stitch uppercase tracking-widest">
            Lengkapi Tampilan
          </span>
          <h2 className="font-display-lg text-4xl md:text-5xl text-primary-stitch">
            Karya Artisan Terkait
          </h2>
        </div>
        <Link href="/produk" className="hidden md:flex items-center text-primary-stitch font-label-caps text-xs uppercase tracking-widest hover:opacity-70 transition-opacity">
          Lihat Produk <ArrowRight className="ml-2 w-4 h-4" />
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((item) => (
          <div key={item.id} className="group cursor-pointer">
            <div className="relative overflow-hidden rounded-xl bg-surface-container mb-6 aspect-[3/4]">
              <Image 
                src={item.imageUrl}
                alt={item.imageAlt}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <button className="absolute bottom-6 right-6 bg-white/80 backdrop-blur-md w-12 h-12 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <Plus className="text-primary-stitch w-6 h-6" />
              </button>
            </div>
            <div className="space-y-1">
              <h3 className="font-display-lg text-xl text-primary-stitch">
                {item.name}
              </h3>
              <p className="font-label-caps text-xs text-on-surface-variant uppercase tracking-wider">
                {item.material}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
