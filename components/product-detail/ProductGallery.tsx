"use client";
import { useState } from "react";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import { Product } from "@/types/firebase";

export default function ProductGallery({ images }: { images: Product["images"] }) {
  const [mainImage, setMainImage] = useState(images.main);
  const allImages = [images.main, ...(images.gallery || [])];

  return (
    <div className="lg:col-span-7 space-y-6">
      <div className="relative group overflow-hidden rounded-xl bg-surface-container-low cursor-zoom-in zoom-container h-[400px] md:h-[550px] xl:h-[650px]">
        <Image 
          src={mainImage.url} 
          alt={mainImage.alt}
          fill
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
          sizes="(max-width: 1024px) 100vw, 60vw"
          priority
        />
        <div className="absolute top-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/20 backdrop-blur-md p-3 rounded-full">
          <ZoomIn className="text-white w-6 h-6" />
        </div>
      </div>
      
      <div className="grid grid-cols-4 gap-4">
        {allImages.slice(0, 4).map((img, idx) => (
          <div 
            key={idx} 
            className={`rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-opacity relative aspect-square ${mainImage.url === img.url ? 'ring-2 ring-primary-stitch ring-offset-2' : ''}`}
            onClick={() => setMainImage(img)}
          >
            <Image 
              src={img.url}
              alt={img.alt}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 25vw, 15vw"
            />
            {idx === 3 && allImages.length > 4 && (
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white font-label-caps text-xs tracking-widest">
                +{allImages.length - 4} FOTO
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
