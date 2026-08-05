"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import gsap from "gsap";
import Image from "next/image";
import { InspirationItem } from "@/data/inspiration-gallery";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface InspirationCarouselProps {
  cards: InspirationItem[];
}

function getResponsiveMultiplier(width: number) {
  if (width < 480) return 0.4;
  if (width < 640) return 0.5;
  if (width < 768) return 0.6;
  if (width < 1024) return 0.8;
  return 1.0;
}

function getHeightMultiplier(width: number) {
  let idealPx: number;
  if (width < 480) idealPx = 22 * 16;
  else if (width < 640) idealPx = 26 * 16;
  else if (width < 768) idealPx = 28 * 16;
  else if (width < 1024) idealPx = 34 * 16;
  else idealPx = 38 * 16;

  const available = window.innerHeight * 0.7;
  if (available >= idealPx) return 1;
  return available / idealPx;
}

function getSlotConfig(totalCards: number, slot: number, maxVisible: number) {
  const center = maxVisible >> 1;
  const distance = maxVisible > 1 ? (slot - center) / center : 0;
  const absDistance = Math.abs(distance);
  return {
    rot: distance * 15, // Reduced rotation for more elegant look
    scale: 1.0 - 0.15 * absDistance * absDistance,
    x: distance * 35, // Adjusted for 16:9 width
    y: absDistance * absDistance * 4.0, // Reduced vertical drop
    zIndex: Math.round(10 - Math.abs(slot - center)),
  };
}

export default function InspirationCarousel({ cards }: InspirationCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isAnimating = useRef(false);
  const hasEntered = useRef(false);
  const directionRef = useRef<"left" | "right" | null>(null);
  const prevVisible = useRef<Set<number>>(new Set());

  const totalCards = cards.length;
  
  const [maxVisible, setMaxVisible] = useState(7);
  
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) setMaxVisible(3);
      else if (width < 1024) setMaxVisible(5);
      else setMaxVisible(7);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const needsPagination = totalCards >= 3;
  const halfVisible = maxVisible >> 1;
  const [centerIndex, setCenterIndex] = useState(totalCards >> 1);

  const getVisibleMap = useCallback((center: number, currentMax: number) => {
    const map = new Map<number, number>();
    if (totalCards <= currentMax) {
      const currentCenter = currentMax >> 1;
      const startSlot = currentCenter - (totalCards - 1) / 2;
      for (let i = 0; i < totalCards; i++) {
        const midI = Math.floor((totalCards - 1) / 2);
        const offset = i - midI;
        const cardIndex = (center + offset + totalCards) % totalCards;
        map.set(cardIndex, startSlot + i);
      }
      return map;
    }
    const half = currentMax >> 1;
    for (let slot = 0; slot < currentMax; slot++) {
      map.set(((center + slot - half) % totalCards + totalCards) % totalCards, slot);
    }
    return map;
  }, [totalCards, cards]);

  const cycle = useCallback((direction: "left" | "right") => {
    if (isAnimating.current || !needsPagination) return;
    isAnimating.current = true;
    directionRef.current = direction;
    setCenterIndex(prev =>
      direction === "right" ? (prev + 1) % totalCards : (prev - 1 + totalCards) % totalCards
    );
  }, [totalCards, needsPagination]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || !totalCards) return;

    const cardElements = Array.from(container.querySelectorAll<HTMLElement>(".fan-card"));
    if (!cardElements.length) return;

    const visibleMap = getVisibleMap(centerIndex, maxVisible);
    const previouslyVisible = prevVisible.current;
    const direction = directionRef.current;
    const isFirstMount = !hasEntered.current;
    
    const multiplier = getResponsiveMultiplier(window.innerWidth);
    const hMult = getHeightMultiplier(window.innerWidth);
    
    const slotCount = needsPagination ? maxVisible : totalCards;
    const config = (slot: number) => getSlotConfig(slotCount, slot, maxVisible);

    if (isFirstMount) isAnimating.current = true;

    let completedCount = 0;
    const visibleCount = visibleMap.size;
    const onCardDone = () => {
      if (++completedCount >= visibleCount) {
        isAnimating.current = false;
        if (isFirstMount) hasEntered.current = true;
      }
    };

    cardElements.forEach((card, cardIndex) => {
      const slot = visibleMap.get(cardIndex);
      const wasVisible = previouslyVisible.has(cardIndex);

      if (slot !== undefined) {
        const { x, y, rot, scale, zIndex } = config(slot);
        const target = {
          x: `${x * multiplier}rem`,
          y: `${y * hMult}rem`,
          rotation: rot,
          scale,
          opacity: 1,
          zIndex,
        };

        if (isFirstMount) {
          gsap.set(card, { x: 0, y: `${10 * hMult}rem`, rotation: 0, scale: 0.8, opacity: 0 });
          gsap.to(card, { ...target, duration: 1.4, ease: "power3.out", delay: 0.1 + slot * 0.1, onComplete: onCardDone });
        } else if (!wasVisible) {
          const enterX = direction === "right" ? 30 : -30;
          gsap.set(card, { x: `${enterX}rem`, y: `${y * hMult}rem`, rotation: direction === "right" ? 15 : -15, scale: 0.8, opacity: 0 });
          gsap.to(card, { ...target, duration: 0.8, ease: "power2.out", onComplete: onCardDone });
        } else {
          gsap.to(card, { ...target, duration: 0.8, ease: "power2.out", onComplete: onCardDone });
        }
      } else if (wasVisible) {
        const exitX = direction === "right" ? -30 : 30;
        gsap.to(card, { x: `${exitX}rem`, opacity: 0, scale: 0.8, rotation: direction === "right" ? -15 : 15, duration: 0.5, ease: "power2.in", zIndex: 0 });
      } else if (isFirstMount) {
        gsap.set(card, { opacity: 0, scale: 0.8, x: 0, y: 0, zIndex: 0 });
      }
    });

    prevVisible.current = new Set(visibleMap.keys());

    // Hover interactions
    const visibleEntries: { el: HTMLElement; slot: number }[] = [];
    cardElements.forEach((el, i) => {
      const slot = visibleMap.get(i);
      if (slot !== undefined) visibleEntries.push({ el, slot });
    });
    visibleEntries.sort((a, b) => a.slot - b.slot);

    let activeSlot: number | null = null;
    let leaveTimer: NodeJS.Timeout | null = null;
    const centerSlot = maxVisible >> 1;

    const updateHoverLayout = (hoveredSlot: number | null) => {
      const mult = getResponsiveMultiplier(window.innerWidth);
      const hM = getHeightMultiplier(window.innerWidth);

      visibleEntries.forEach(({ el, slot }) => {
        const base = config(slot);
        let targetX = base.x * mult;
        let targetY = base.y * hM;
        let targetRot = base.rot;
        let targetScale = base.scale;
        let delay = 0;

        if (hoveredSlot !== null) {
          const distance = Math.abs(slot - hoveredSlot);
          delay = distance * 0.03;

          if (slot === hoveredSlot) {
            targetY -= 1.5 * hM;
            targetScale *= 1.05; // Elegant slight zoom
          } else {
            const normalized = centerSlot > 0 ? (slot - centerSlot) / centerSlot : 0;
            const pushStrength = 4 * (1 - Math.abs(normalized)) * (1 + 0.2 * Math.max(0, 3 - distance));

            if (slot < hoveredSlot) {
              targetX -= pushStrength * mult;
              targetRot -= 1.5 / (distance + 1);
            } else {
              targetX += pushStrength * mult;
              targetRot += 1.5 / (distance + 1);
            }
          }
        } else {
          delay = Math.abs(slot - centerSlot) * 0.03;
        }

        gsap.to(el, {
          x: `${targetX}rem`, y: `${targetY}rem`, rotation: targetRot, scale: targetScale,
          duration: 0.6, delay, ease: "power2.out", overwrite: "auto",
        });
        gsap.set(el, { zIndex: hoveredSlot === slot ? 50 : base.zIndex });
      });
    };

    const enterHandlers = visibleEntries.map(({ el, slot }) => {
      const handler = () => {
        if (isAnimating.current) return;
        if (leaveTimer) { clearTimeout(leaveTimer); leaveTimer = null; }
        if (activeSlot !== slot) { activeSlot = slot; updateHoverLayout(slot); }
      };
      el.addEventListener("mouseenter", handler);
      return { el, handler };
    });

    const onMouseLeave = () => {
      if (isAnimating.current) return;
      if (leaveTimer) clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => { activeSlot = null; updateHoverLayout(null); }, 100);
    };
    container.addEventListener("mouseleave", onMouseLeave);

    const onResize = () => { if (!isAnimating.current) updateHoverLayout(activeSlot); };
    window.addEventListener("resize", onResize);

    return () => {
      enterHandlers.forEach(({ el, handler }) => el.removeEventListener("mouseenter", handler));
      container.removeEventListener("mouseleave", onMouseLeave);
      window.removeEventListener("resize", onResize);
      if (leaveTimer) clearTimeout(leaveTimer);
    };
  }, [centerIndex, totalCards, getVisibleMap, needsPagination, maxVisible]);

  if (!totalCards) return null;

  return (
    <div className="flex flex-col items-center w-full relative z-20">
      <div className="flex items-center justify-center w-full max-w-[100rem] overflow-visible">
        <div ref={containerRef} className="relative flex justify-center items-center w-full h-[350px] md:h-[450px] lg:h-[500px] overflow-visible">
          {cards.map((card, index) => {
            return (
              <div 
                key={card.id} 
                className="fan-card absolute w-[280px] sm:w-[400px] md:w-[500px] lg:w-[640px] aspect-video origin-bottom rounded-2xl overflow-hidden shadow-2xl bg-surface-container-lowest cursor-pointer group"
              >
                <div className="relative w-full h-full overflow-hidden">
                  <Image 
                    src={card.imgUrl} 
                    alt={card.title} 
                    fill 
                    unoptimized={true}
                    sizes="(max-width: 640px) 280px, (max-width: 1024px) 500px, 640px"
                    className="object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                  {/* Luxury Hover Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-stitch/90 via-primary-stitch/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-6 md:p-8">
                    <span className="text-tertiary font-label-caps text-xs md:text-sm uppercase tracking-widest mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                      {card.category}
                    </span>
                    <h3 className="text-white font-display-lg text-2xl md:text-3xl transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-150">
                      {card.title}
                    </h3>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {needsPagination && (
        <div className="flex items-center justify-center gap-6 mt-4 md:mt-8 z-30">
          <button 
            className="relative flex items-center justify-center w-12 h-12 rounded-full border border-outline-variant bg-white/50 backdrop-blur-md text-primary-stitch shadow-sm hover:bg-white hover:text-tertiary hover:border-tertiary/50 transition-all duration-300 active:scale-95 cursor-pointer"
            onClick={() => cycle("left")} 
            aria-label="Previous"
          >
            <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
          </button>
          
          <div className="flex items-center gap-3">
            {cards.map((_, i) => (
              <span 
                key={i} 
                className={`w-2 h-2 rounded-full transition-all duration-500 ${
                  i === centerIndex 
                    ? "bg-tertiary scale-150 shadow-[0_0_8px_rgba(212,175,55,0.6)]" 
                    : "bg-outline-variant"
                }`} 
              />
            ))}
          </div>
          
          <button 
            className="relative flex items-center justify-center w-12 h-12 rounded-full border border-outline-variant bg-white/50 backdrop-blur-md text-primary-stitch shadow-sm hover:bg-white hover:text-tertiary hover:border-tertiary/50 transition-all duration-300 active:scale-95 cursor-pointer"
            onClick={() => cycle("right")} 
            aria-label="Next"
          >
            <ChevronRight className="w-5 h-5 stroke-[1.5]" />
          </button>
        </div>
      )}
    </div>
  );
}
