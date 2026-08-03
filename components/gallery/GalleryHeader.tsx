"use client";

import PremiumHero from "@/components/shared/PremiumHero";
import { CheckCircle, Home, Compass, Heart, ArrowRight, MessageCircle } from "lucide-react";

export default function GalleryHeader() {
  const primaryCta = {
    text: "Lihat Koleksi",
    icon: ArrowRight,
    onClick: () => {
      window.scrollBy({ top: 800, behavior: 'smooth' });
    }
  };

  const secondaryCta = {
    text: "Konsultasi",
    icon: MessageCircle,
    href: "/kontak",
  };

  const glassCardItems = [
    {
      icon: CheckCircle,
      title: "Project Selesai",
      subtitle: "Ratusan proyek kelas atas"
    },
    {
      icon: Home,
      title: "Interior Modern",
      subtitle: "Gaya kontemporer elegan"
    },
    {
      icon: Compass,
      title: "Furniture Custom",
      subtitle: "Sesuai visi dan kebutuhan"
    },
    {
      icon: Heart,
      title: "Kepuasan Pelanggan",
      subtitle: "Diakui klien mancanegara"
    }
  ];

  return (
    <PremiumHero
      backgroundImage="/images/hero_galeri.png"
      overline="Inspirasi Interior"
      titleNormal="Inspirasi Proyek"
      titleItalic="Interior Modern."
      description="Temukan harmoni dan estetika dalam portfolio desain terbaik kami. Referensi sempurna untuk ruang impian yang mendefinisikan gaya hidup Anda."
      primaryCta={primaryCta}
      secondaryCta={secondaryCta}
      glassCardTitle="Pencapaian Kami"
      glassCardItems={glassCardItems}
    />
  );
}
