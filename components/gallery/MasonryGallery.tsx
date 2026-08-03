"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { GalleryItem } from "@/lib/types/gallery";

interface MasonryGalleryProps {
  items: GalleryItem[];
}

export default function MasonryGallery({ items }: MasonryGalleryProps) {
  return (
    <main className="px-margin-mobile md:px-margin-desktop py-12 max-w-container-max mx-auto">
      <motion.div 
        layout
        className="columns-1 md:columns-2 lg:columns-3 gap-6"
      >
        {items.map((item, index) => (
          <motion.div 
            key={item.id}
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="break-inside-avoid mb-6 group relative overflow-hidden rounded-xl bg-surface-stitch shadow-[0_20px_40px_rgba(107,79,59,0.05)]"
          >
            {/* Aspect ratio is not forced to allow masonry effect depending on natural image sizes, 
                but since we don't have natural height readily available, we can just use 
                a generic container with some height or rely on Next.js Image with intrinsic sizing if available. 
                Using layout="responsive" or width/height. We'll use standard img tags or Next Image with 
                0 height/width trick to auto scale. */}
            <Image 
              src={item.imageUrl}
              alt={item.altText}
              width={800}
              height={1000}
              className="w-full h-auto transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
            />
            <div className="opacity-0 transition-opacity duration-400 ease-in-out group-hover:opacity-100 absolute inset-0 bg-primary-container/40 flex flex-col justify-end p-8 text-white">
              <span className="font-label-caps text-label-caps uppercase tracking-widest mb-2">
                {item.label}
              </span>
              <h3 className="font-headline-md text-headline-md leading-tight mb-2">
                {item.title}
              </h3>
              <p className="font-body-md opacity-90">
                {item.description}
              </p>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </main>
  );
}
