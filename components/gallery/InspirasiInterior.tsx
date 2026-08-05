"use client";

import InspirationCarousel from "./InspirationCarousel";
import { useInspirations } from "@/hooks/useInspirations";

export default function InspirasiInterior() {
  const { inspirations, loading } = useInspirations();

  // Map from Firebase Inspiration type to the InspirationItem expected by carousel
  const carouselCards = inspirations.map((item, index) => ({
    id: item.id || index.toString(), // fallback to index string if id is missing
    title: item.title,
    category: item.category || "Inspirasi",
    imgUrl: item.image,
  }));

  return (
    <section className="py-12 md:py-16 bg-surface-container-lowest overflow-hidden">
      <div className="px-margin-desktop max-w-container-max mx-auto text-center mb-8">
        <h2 className="font-display-lg text-headline-lg text-primary-stitch mb-2 md:mb-4">
          Inspirasi Interior
        </h2>
        <p className="text-on-surface-variant font-body-md text-body-lg max-w-2xl mx-auto">
          Temukan inspirasi desain dan hasil karya terbaik kami untuk berbagai ruangan dan gaya hunian.
        </p>
      </div>
      
      <div className="w-full">
        {loading ? (
          <div className="flex justify-center items-center w-full h-[350px] md:h-[450px] lg:h-[500px]">
            <div className="w-[280px] sm:w-[400px] md:w-[500px] lg:w-[640px] aspect-video bg-outline-variant/20 animate-pulse rounded-2xl"></div>
          </div>
        ) : (
          <InspirationCarousel cards={carouselCards} />
        )}
      </div>
    </section>
  );
}
