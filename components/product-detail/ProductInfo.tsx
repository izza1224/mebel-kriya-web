import { Product } from "@/types/firebase";

export default function ProductInfo({ product }: { product: Product }) {
  return (
    <div className="space-y-4">
      {product.series && (
        <p className="font-label-caps text-xs text-[#4f3a04] tracking-[0.2em] uppercase">
          {product.series}
        </p>
      )}
      <h1 className="font-display-lg text-4xl md:text-5xl lg:text-[64px] text-primary-stitch leading-tight">
        {product.name}
      </h1>
      <p className="font-body-lg text-lg text-on-surface-variant leading-relaxed whitespace-pre-line">
        {product.description}
      </p>
    </div>
  );
}
