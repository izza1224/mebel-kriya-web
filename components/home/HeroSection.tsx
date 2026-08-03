"use client";

import PremiumHero from "@/components/shared/PremiumHero";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function HeroSection() {
  const primaryCta = {
    text: "Lihat Produk",
    icon: ArrowRight,
    href: "/produk",
  };

  const secondaryCta = {
    text: "Konsultasi WhatsApp",
    icon: MessageCircle,
    href: "https://wa.me/6289525853690?text=Halo%20Mebel%20Jepara%2C%20saya%20ingin%20berkonsultasi%20mengenai%20pembuatan%20furniture%20interior.%20Bisa%20dibantu%3F",
  };

  return (
    <PremiumHero
      backgroundImage="/images/hero_beranda.png"
      overline="Mebel Kriya"
      titleNormal="Furniture Berkualitas"
      titleItalic="untuk Hunian Impian Anda."
      description="Mebel Kriya menghadirkan furniture berkualitas dengan sentuhan keahlian pengrajin Indonesia, menggabungkan desain modern, material pilihan, dan pengerjaan yang presisi untuk menciptakan ruang yang nyaman dan elegan."
      primaryCta={primaryCta}
      secondaryCta={secondaryCta}
      centered={true}
    />
  );
}
