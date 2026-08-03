import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-section-gap bg-surface-container">
      <div className="px-margin-mobile md:px-margin-desktop max-w-4xl mx-auto text-center flex flex-col items-center">
        <Quote className="w-16 h-16 text-primary-stitch opacity-30 mb-8 stroke-[1]" />
        <div>
          <p className="font-display-lg text-headline-md italic text-on-surface-variant leading-relaxed mb-10">
            &quot;Mebel Kriya tidak hanya membuatkan kami meja makan; mereka menciptakan jantung hunian kami. Kualitas kriyanya sangat berbeda dari apa pun yang pernah kami lihat di ritel modern.&quot;
          </p>
          <div className="font-label-caps text-label-caps tracking-widest text-primary-stitch uppercase">
            — Elena &amp; Marc Sterling, London
          </div>
        </div>
      </div>
    </section>
  );
}
