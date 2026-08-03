"use client";

import PremiumHero from "@/components/shared/PremiumHero";
import { Package, ShieldCheck, PenTool, LayoutTemplate, ArrowRight, MessageCircle } from "lucide-react";

export default function ProductHero() {
  const primaryCta = {
    text: "Lihat Detail",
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
      icon: Package,
      title: "Jumlah Produk",
      subtitle: "100+ Kurasi desain mewah"
    },
    {
      icon: LayoutTemplate,
      title: "Material Premium",
      subtitle: "Hanya material terbaik dunia"
    },
    {
      icon: PenTool,
      title: "Furniture Custom",
      subtitle: "Dapat disesuaikan sesuai ruangan"
    },
    {
      icon: ShieldCheck,
      title: "Garansi",
      subtitle: "Jaminan kualitas kayu"
    }
  ];

  return (
    <PremiumHero
      backgroundImage="/images/hero_produk.png"
      overline="Luxury Furniture Collection"
      titleNormal="Koleksi Furnitur"
      titleItalic="Mewah Kami."
      description="Jelajahi mahakarya desain yang dibuat dengan dedikasi tinggi. Setiap siluet menceritakan keanggunan, setiap tekstur memancarkan kemewahan."
      primaryCta={primaryCta}
      secondaryCta={secondaryCta}
      glassCardTitle="Kualitas Produk"
      glassCardItems={glassCardItems}
    />
  );
}
