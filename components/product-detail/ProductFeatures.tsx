"use client";
import { ProductDetail } from "@/data/product-detail";
import { ChevronDown } from "lucide-react";

export default function ProductFeatures({ features }: { features: ProductDetail["features"] }) {
  return (
    <div className="border-t border-outline-variant pt-4 space-y-4">
      {features.map((feature, idx) => (
        <details key={idx} className="group border-b border-outline-variant last:border-b-0">
          <summary className="flex justify-between items-center cursor-pointer list-none py-4">
            <span className="font-label-caps text-xs text-primary-stitch uppercase tracking-widest">
              {feature.title}
            </span>
            <ChevronDown className="w-5 h-5 transition-transform duration-300 group-open:rotate-180 text-primary-stitch" />
          </summary>
          <div className="pb-6 text-on-surface-variant space-y-2">
            {feature.content.map((p, pIdx) => (
              <p key={pIdx}>{p}</p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
