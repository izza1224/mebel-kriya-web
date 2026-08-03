"use client";

import PremiumHero from "@/components/shared/PremiumHero";
import { MessageCircle, MapPin, Clock, Phone } from "lucide-react";

export default function ContactHero() {
  const primaryCta = {
    text: "Konsultasi WhatsApp",
    icon: MessageCircle,
    href: "https://wa.me/6289525853690?text=Halo%20Mebel%20Jepara%2C%20saya%20ingin%20berkonsultasi%20mengenai%20pembuatan%20furniture%20interior.%20Bisa%20dibantu%3F",
  };

  const secondaryCta = {
    text: "Lokasi Workshop",
    icon: MapPin,
    onClick: () => {
      window.scrollBy({ top: 800, behavior: 'smooth' });
    }
  };

  const glassCardItems = [
    {
      icon: Clock,
      title: "Jam Operasional",
      subtitle: "Senin - Sabtu: 09:00 — 18:00\nMinggu: Tutup"
    },
    {
      icon: MapPin,
      title: "Lokasi Workshop",
      subtitle: "Jepara,\nJawa Tengah, Indonesia"
    },
    {
      icon: Phone,
      title: "Kontak",
      subtitle: "+62 895-2585-3690\nhello@mebeljepara.com"
    }
  ];

  return (
    <PremiumHero
      backgroundImage="/images/contact_hero_bg.png"
      overline="Konsultasi Pribadi"
      titleNormal="Mewujudkan Hunian"
      titleItalic="Impian Anda."
      description="Berbincanglah dengan tim desain utama kami. Kami siap mendengarkan visi Anda dan menerjemahkannya ke dalam mahakarya interior eksklusif yang tak lekang oleh waktu."
      primaryCta={primaryCta}
      secondaryCta={secondaryCta}
      glassCardTitle="Informasi Cepat"
      glassCardItems={glassCardItems}
    />
  );
}
