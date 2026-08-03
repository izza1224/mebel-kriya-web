"use client";
import { useState } from "react";
import { ProductDetail } from "@/data/product-detail";
import { cn } from "@/lib/utils";

export default function ProductInfo({ product }: { product: ProductDetail }) {
  const [selectedColor, setSelectedColor] = useState(product.defaultColorId);
  const activeColorObj = product.colors.find(c => c.id === selectedColor);

  return (
    <div className="space-y-4">
      <p className="font-label-caps text-xs text-[#4f3a04] tracking-[0.2em] uppercase">
        {product.series}
      </p>
      <h1 className="font-display-lg text-4xl md:text-5xl lg:text-[64px] text-primary-stitch leading-tight">
        {product.name}
      </h1>
      <p className="font-body-lg text-lg text-on-surface-variant leading-relaxed">
        {product.description}
      </p>

      <div className="pt-6 space-y-4">
        <span className="font-label-caps text-xs text-primary-stitch uppercase tracking-widest">
          Pilih Finishing
        </span>
        <div className="flex space-x-4">
          {product.colors.map((color) => (
            <button 
              key={color.id}
              onClick={() => setSelectedColor(color.id)}
              className={cn(
                "w-12 h-12 rounded-full p-1 transition-all duration-300",
                selectedColor === color.id 
                  ? "border-2 border-primary-stitch" 
                  : "border border-outline-variant hover:border-primary-stitch"
              )}
            >
              <span 
                className="block w-full h-full rounded-full" 
                style={{ backgroundColor: color.hex }}
              />
            </button>
          ))}
        </div>
        <p className="text-sm text-on-surface-variant italic">
          Terpilih: {activeColorObj?.name}
        </p>
      </div>
    </div>
  );
}
