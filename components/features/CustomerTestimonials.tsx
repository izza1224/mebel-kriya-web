"use client";

import { useTestimonials } from "@/hooks/useTestimonials";
import { Star, CheckCircle2, User } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function CustomerTestimonials() {
  const { testimonials, loading } = useTestimonials();

  if (loading) {
    return (
      <section className="py-section-gap bg-surface-container flex justify-center items-center h-64">
        <Loader2 className="w-8 h-8 animate-spin text-primary-stitch" />
      </section>
    );
  }

  if (!testimonials || testimonials.length === 0) {
    return null; // Don't show if no testimonials
  }

  // Split and duplicate array for two rows
  const firstRow = [...testimonials, ...testimonials, ...testimonials];
  const secondRow = [...testimonials].reverse();
  const secondRowDuplicated = [...secondRow, ...secondRow, ...secondRow];

  return (
    <section className="py-section-gap bg-surface-container overflow-hidden">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-100% / 3)); }
        }
        @keyframes marquee-reverse {
          0% { transform: translateX(calc(-100% / 3)); }
          100% { transform: translateX(0); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 40s linear infinite;
        }
        .animate-marquee-reverse {
          display: flex;
          width: max-content;
          animation: marquee-reverse 40s linear infinite;
        }
        .animate-marquee:hover,
        .animate-marquee-reverse:hover {
          animation-play-state: paused;
        }
      `}</style>
      
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-12 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-secondary-container text-primary-stitch mb-6">
          <span className="w-2 h-2 rounded-full bg-primary-stitch animate-pulse" />
          <span className="font-label-caps text-[10px] tracking-widest uppercase">
            Testimoni Pelanggan
          </span>
        </div>
        <h2 className="font-display-lg text-headline-lg mb-6 text-primary-stitch">
          Apa Kata Pelanggan Kami
        </h2>
        <p className="text-on-surface-variant font-body-md max-w-2xl mx-auto text-lg leading-relaxed">
          Kepercayaan pelanggan menjadi alasan kami terus menjaga kualitas setiap karya yang kami hasilkan.
        </p>
      </div>

      <div className="relative marquee-container mt-10 flex flex-col gap-6">
        {/* Baris Pertama: Kanan ke Kiri */}
        <div className="animate-marquee gap-6 px-3">
          {firstRow.map((testimonial, idx) => (
            <div
              key={`row1-${testimonial.id}-${idx}`}
              className="w-[280px] md:w-[320px] lg:w-[350px] flex-shrink-0 bg-white p-5 md:p-6 rounded-2xl border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center overflow-hidden border border-outline-variant/50 flex-shrink-0">
                  {testimonial.photo ? (
                    <Image 
                      src={testimonial.photo} 
                      alt={testimonial.name} 
                      width={40} 
                      height={40} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-5 h-5 text-outline" />
                  )}
                </div>
                <div>
                  <h4 className="font-display-lg text-base text-primary-stitch leading-tight">{testimonial.name}</h4>
                  <p className="text-xs text-on-surface-variant">{testimonial.city}</p>
                </div>
              </div>
              
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-3.5 h-3.5 ${i < testimonial.rating ? 'text-yellow-500 fill-yellow-500' : 'text-outline-variant fill-transparent'}`} 
                  />
                ))}
              </div>
              
              <p className="text-on-surface-variant font-body-md text-sm mb-2 line-clamp-4 leading-relaxed flex-grow">
                &quot;{testimonial.review}&quot;
              </p>
            </div>
          ))}
        </div>

        {/* Baris Kedua: Kiri ke Kanan */}
        <div className="animate-marquee-reverse gap-6 px-3">
          {secondRowDuplicated.map((testimonial, idx) => (
            <div
              key={`row2-${testimonial.id}-${idx}`}
              className="w-[280px] md:w-[320px] lg:w-[350px] flex-shrink-0 bg-white p-5 md:p-6 rounded-2xl border border-outline-variant/30 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300 group flex flex-col"
            >
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-surface-container-low flex items-center justify-center overflow-hidden border border-outline-variant/50 flex-shrink-0">
                  {testimonial.photo ? (
                    <Image 
                      src={testimonial.photo} 
                      alt={testimonial.name} 
                      width={40} 
                      height={40} 
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <User className="w-5 h-5 text-outline" />
                  )}
                </div>
                <div>
                  <h4 className="font-display-lg text-base text-primary-stitch leading-tight">{testimonial.name}</h4>
                  <p className="text-xs text-on-surface-variant">{testimonial.city}</p>
                </div>
              </div>
              
              <div className="flex gap-1 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-3.5 h-3.5 ${i < testimonial.rating ? 'text-yellow-500 fill-yellow-500' : 'text-outline-variant fill-transparent'}`} 
                  />
                ))}
              </div>
              
              <p className="text-on-surface-variant font-body-md text-sm mb-2 line-clamp-4 leading-relaxed flex-grow">
                &quot;{testimonial.review}&quot;
              </p>
            </div>
          ))}
        </div>
        
        {/* Gradients for smooth fade out at edges */}
        <div className="absolute inset-y-0 left-0 w-16 md:w-32 bg-gradient-to-r from-surface-container to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-16 md:w-32 bg-gradient-to-l from-surface-container to-transparent pointer-events-none" />
      </div>
    </section>
  );
}
