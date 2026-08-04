import InspirationCarousel from "./InspirationCarousel";
import { INSPIRATION_GALLERY } from "@/data/inspiration-gallery";

export default function InspirasiInterior() {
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
        <InspirationCarousel cards={INSPIRATION_GALLERY} />
      </div>
    </section>
  );
}
