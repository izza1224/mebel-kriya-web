"use client";

import PremiumHero from "@/components/shared/PremiumHero";
import { Calendar, Hammer, Trophy, Star, ArrowRight, MessageCircle } from "lucide-react";

export default function AboutHero() {
  const primaryCta = {
    text: "Lihat Proses Kami",
    icon: ArrowRight,
    onClick: () => {
      window.scrollBy({ top: 800, behavior: 'smooth' });
    }
  };

  const secondaryCta = {
    text: "Hubungi Kami",
    icon: MessageCircle,
    href: "/kontak",
  };

  const glassCardItems = [
    {
      icon: Calendar,
      title: "Tahun Berdiri",
      subtitle: "Sejak tahun 2004"
    },
    {
      icon: Hammer,
      title: "Pengrajin",
      subtitle: "Tim ahli yang berdedikasi"
    },
    {
      icon: Trophy,
      title: "Project",
      subtitle: "Pemenang penghargaan desain"
    },
    {
      icon: Star,
      title: "Komitmen",
      subtitle: "Keunggulan pada setiap detail"
    }
  ];

  return (
    <PremiumHero
      backgroundImage="/images/hero_tentang.png"
      overline="Workshop & Craftsmanship"
      titleNormal="Bengkel & Mahakarya"
      titleItalic="Pengrajin Kami."
      description="Menghidupkan warisan pertukangan kayu dunia, studio kami adalah tempat di mana material mentah diubah menjadi sejarah baru yang elegan."
      primaryCta={primaryCta}
      secondaryCta={secondaryCta}
      glassCardTitle="Jejak Kami"
      glassCardItems={glassCardItems}
    />
  );
}
