"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { useRef } from "react";
import { LucideIcon } from "lucide-react";

export interface GlassCardItem {
  icon: LucideIcon;
  title: string;
  subtitle: string;
}

export interface PremiumHeroCta {
  text: string;
  icon: LucideIcon;
  href?: string;
  onClick?: () => void;
}

export interface PremiumHeroProps {
  backgroundImage: string;
  overline: string;
  titleNormal: string;
  titleItalic: string;
  description: string;
  primaryCta: PremiumHeroCta;
  secondaryCta: PremiumHeroCta;
  glassCardTitle?: string;
  glassCardItems?: GlassCardItem[];
  centered?: boolean;
}

export default function PremiumHero({
  backgroundImage,
  overline,
  titleNormal,
  titleItalic,
  description,
  primaryCta,
  secondaryCta,
  glassCardTitle = "Informasi Cepat",
  glassCardItems,
  centered = false,
}: PremiumHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Parallax effect for the background image
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);

  const hasGlassCard = glassCardItems && glassCardItems.length > 0;

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center overflow-hidden pt-20">
      
      {/* Background with Parallax */}
      <motion.div 
        style={{ y }}
        className="absolute inset-0 z-0 w-full h-[150%] -top-[25%]"
      >
        <div 
          className="w-full h-full bg-cover bg-center transition-transform duration-[10000ms] ease-out hover:scale-105" 
          style={{ backgroundImage: `url('${backgroundImage}')` }}
        />
      </motion.div>

      {/* Dark Overlay for readability */}
      {!centered && <div className="absolute inset-0 z-0 bg-gradient-to-r from-black/80 via-black/40 to-black/20" />}
      {centered && <div className="absolute inset-0 z-0 bg-black/40" />}
      <div className="absolute inset-0 z-0 bg-gradient-to-t from-primary-stitch/80 via-transparent to-transparent" />

      <div className="relative z-10 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        {/* Left / Center Side: Headlines and CTAs */}
        <div className={`flex flex-col pt-12 md:pt-0 ${centered ? 'lg:col-span-12 items-center text-center' : 'lg:col-span-7'}`}>
          <motion.span 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-label-caps text-[10px] md:text-[12px] mb-4 block uppercase tracking-[0.2em] text-inverse-primary"
          >
            {overline}
          </motion.span>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display-lg text-4xl md:text-5xl lg:text-7xl text-white mb-6 leading-tight"
          >
            {titleNormal} <br/>
            <span className="italic text-tertiary-fixed font-light">{titleItalic}</span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className={`font-body-lg text-sm md:text-lg text-white/90 max-w-2xl mb-10 leading-relaxed font-normal ${centered ? 'mx-auto' : ''}`}
          >
            {description}
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className={`flex flex-col sm:flex-row gap-4 ${centered ? 'justify-center w-full' : ''}`}
          >
            {/* Primary CTA */}
            {primaryCta.href ? (
              primaryCta.href.startsWith("http") ? (
                <a 
                  href={primaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-tertiary-container text-on-tertiary-container font-label-caps text-[11px] py-4 px-8 rounded-full uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-lg active:scale-95 group"
                >
                  <primaryCta.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  {primaryCta.text}
                </a>
              ) : (
                <Link 
                  href={primaryCta.href}
                  className="inline-flex items-center justify-center gap-2 bg-tertiary-container text-on-tertiary-container font-label-caps text-[11px] py-4 px-8 rounded-full uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-lg active:scale-95 group"
                >
                  <primaryCta.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                  {primaryCta.text}
                </Link>
              )
            ) : (
              <button 
                onClick={primaryCta.onClick}
                className="inline-flex items-center justify-center gap-2 bg-tertiary-container text-on-tertiary-container font-label-caps text-[11px] py-4 px-8 rounded-full uppercase tracking-widest hover:bg-white transition-all duration-300 shadow-lg active:scale-95 group"
              >
                <primaryCta.icon className="w-4 h-4 group-hover:scale-110 transition-transform" />
                {primaryCta.text}
              </button>
            )}
            
            {/* Secondary CTA */}
            {secondaryCta.href ? (
              secondaryCta.href.startsWith("http") ? (
                <a 
                  href={secondaryCta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-transparent border border-white/30 text-white font-label-caps text-[11px] py-4 px-8 rounded-full uppercase tracking-widest hover:bg-white/10 hover:border-white transition-all duration-300 active:scale-95 group"
                >
                  <secondaryCta.icon className="w-4 h-4 group-hover:text-tertiary-fixed transition-colors" />
                  {secondaryCta.text}
                </a>
              ) : (
                <Link 
                  href={secondaryCta.href}
                  className="inline-flex items-center justify-center gap-2 bg-transparent border border-white/30 text-white font-label-caps text-[11px] py-4 px-8 rounded-full uppercase tracking-widest hover:bg-white/10 hover:border-white transition-all duration-300 active:scale-95 group"
                >
                  <secondaryCta.icon className="w-4 h-4 group-hover:text-tertiary-fixed transition-colors" />
                  {secondaryCta.text}
                </Link>
              )
            ) : (
              <button
                onClick={secondaryCta.onClick}
                className="inline-flex items-center justify-center gap-2 bg-transparent border border-white/30 text-white font-label-caps text-[11px] py-4 px-8 rounded-full uppercase tracking-widest hover:bg-white/10 hover:border-white transition-all duration-300 active:scale-95 group"
              >
                <secondaryCta.icon className="w-4 h-4 group-hover:text-tertiary-fixed transition-colors" />
                {secondaryCta.text}
              </button>
            )}
          </motion.div>
        </div>

        {/* Right Side: Glassmorphism Info Card (Optional) */}
        {hasGlassCard && (
          <motion.div 
            initial={{ opacity: 0, x: 40, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            className="lg:col-span-4 lg:col-start-9 mt-12 mb-16 lg:mt-0 lg:mb-0"
          >
            <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-6 md:p-8 rounded-2xl shadow-[0_30px_60px_rgba(0,0,0,0.15)] relative overflow-hidden group">
              {/* Ambient inner glow */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-tertiary-fixed to-transparent opacity-50" />
              <div className="absolute -inset-24 bg-gradient-to-tr from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000 blur-2xl" />

              <h3 className="font-label-caps text-[10px] text-white/70 uppercase tracking-widest mb-4 md:mb-6 border-b border-white/10 pb-3 relative z-10">
                {glassCardTitle}
              </h3>

              <div className="grid grid-cols-2 lg:grid-cols-1 gap-4 md:gap-6 relative z-10">
                {glassCardItems.map((item, index) => (
                  <div key={index} className="flex flex-col sm:flex-row items-start sm:items-center lg:items-start gap-3 sm:gap-4">
                    <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/10">
                      <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-tertiary-fixed" />
                    </div>
                    <div>
                      <h4 className="font-body-md text-white text-xs sm:text-sm font-medium mb-0.5 sm:mb-1">{item.title}</h4>
                      <p className="font-body-md text-white/70 text-[10px] sm:text-xs leading-relaxed whitespace-pre-line">{item.subtitle}</p>
                    </div>
                  </div>
                ))}
              </div>
              
            </div>
          </motion.div>
        )}

      </div>
    </section>
  );
}
