"use client";

import { useEffect, useState, useRef } from "react";
import { useInView } from "framer-motion";

import { Clock, Palette, Award, Sparkles } from "lucide-react";

const AnimatedCounter = ({ end, duration, suffix = "" }: { end: number, duration: number, suffix?: string }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  useEffect(() => {
    if (isInView) {
      let startTimestamp: number;
      const step = (timestamp: number) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) {
          window.requestAnimationFrame(step);
        }
      };
      window.requestAnimationFrame(step);
    }
  }, [isInView, end, duration]);

  return <div ref={ref} className="font-display-lg text-[3.5rem] md:text-[4rem] text-primary-stitch mb-3 leading-none">{count}{suffix}</div>;
};

export default function StatsSection() {
  return (
    <section className="py-24 bg-[#FAF9F7] border-b border-outline-variant relative overflow-hidden">
      <div className="px-margin-desktop max-w-container-max mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-y-12 md:gap-y-0 md:divide-x divide-outline-variant text-center">
          
          <div className="px-4 flex flex-col items-center justify-center group hover:-translate-y-2 transition-transform duration-500">
            <div className="w-12 h-12 rounded-full bg-primary-stitch/5 flex items-center justify-center mb-6 group-hover:bg-primary-stitch/10 transition-colors">
              <Clock className="w-5 h-5 text-tertiary" />
            </div>
            <AnimatedCounter end={15} duration={2000} suffix="+" />
            <div className="font-label-caps text-xs md:text-sm text-on-surface-variant uppercase tracking-[0.2em]">
              Tahun Pengalaman
            </div>
          </div>

          <div className="px-4 flex flex-col items-center justify-center group hover:-translate-y-2 transition-transform duration-500">
            <div className="w-12 h-12 rounded-full bg-primary-stitch/5 flex items-center justify-center mb-6 group-hover:bg-primary-stitch/10 transition-colors">
              <Palette className="w-5 h-5 text-tertiary" />
            </div>
            <AnimatedCounter end={500} duration={2000} suffix="+" />
            <div className="font-label-caps text-xs md:text-sm text-on-surface-variant uppercase tracking-[0.2em]">
              Desain Unik
            </div>
          </div>

          <div className="px-4 flex flex-col items-center justify-center group hover:-translate-y-2 transition-transform duration-500">
            <div className="w-12 h-12 rounded-full bg-primary-stitch/5 flex items-center justify-center mb-6 group-hover:bg-primary-stitch/10 transition-colors">
              <Award className="w-5 h-5 text-tertiary" />
            </div>
            <AnimatedCounter end={12} duration={2000} suffix="" />
            <div className="font-label-caps text-xs md:text-sm text-on-surface-variant uppercase tracking-[0.2em]">
              Penghargaan Global
            </div>
          </div>

          <div className="px-4 flex flex-col items-center justify-center group hover:-translate-y-2 transition-transform duration-500">
            <div className="w-12 h-12 rounded-full bg-primary-stitch/5 flex items-center justify-center mb-6 group-hover:bg-primary-stitch/10 transition-colors">
              <Sparkles className="w-5 h-5 text-tertiary" />
            </div>
            <AnimatedCounter end={100} duration={2000} suffix="%" />
            <div className="font-label-caps text-xs md:text-sm text-on-surface-variant uppercase tracking-[0.2em]">
              Buatan Tangan
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
