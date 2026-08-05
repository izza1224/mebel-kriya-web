"use client";

import PremiumHero from "@/components/shared/PremiumHero";

import { MessageCircle, MapPin, Clock, Phone, Hammer } from "lucide-react";
import { useSiteInfo } from "@/components/providers/SiteInfoContext";

export default function ContactHero() {
  const { siteInfo } = useSiteInfo();

  const getFormattedHours = () => {
    if (!siteInfo?.operationalHours) {
      return "Senin - Sabtu: 09:00 — 18:00\nMinggu: Tutup";
    }

    const oh = siteInfo.operationalHours;
    const days = [
      { name: 'Senin', time: oh.senin },
      { name: 'Selasa', time: oh.selasa },
      { name: 'Rabu', time: oh.rabu },
      { name: 'Kamis', time: oh.kamis },
      { name: 'Jumat', time: oh.jumat },
      { name: 'Sabtu', time: oh.sabtu },
      { name: 'Minggu', time: oh.minggu },
    ];

    const groups: { start: string; end: string; time: string }[] = [];
    
    let currentGroup = { start: days[0].name, end: days[0].name, time: days[0].time };

    for (let i = 1; i < days.length; i++) {
      if (days[i].time === currentGroup.time) {
        currentGroup.end = days[i].name;
      } else {
        groups.push({ ...currentGroup });
        currentGroup = { start: days[i].name, end: days[i].name, time: days[i].time };
      }
    }
    groups.push(currentGroup);

    return groups.map(g => {
      const dayRange = g.start === g.end ? g.start : `${g.start} - ${g.end}`;
      return `${dayRange}: ${g.time || '-'}`;
    }).join('\n');
  };

  const primaryCta = {
    text: "Konsultasi WhatsApp",
    icon: MessageCircle,
    href: siteInfo?.whatsapp ? `https://wa.me/${siteInfo.whatsapp.replace(/\D/g, '')}?text=Halo%20Mebel%20Kriya%2C%20saya%20ingin%20berkonsultasi` : "https://wa.me/6289525853690?text=Halo%20Mebel%20Kriya%2C%20saya%20ingin%20berkonsultasi%20mengenai%20pembuatan%20furniture%20interior.%20Bisa%20dibantu%3F",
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
      subtitle: getFormattedHours()
    },
    {
      icon: MapPin,
      title: "Lokasi Workshop",
      subtitle: siteInfo?.location || "Jepara,\nJawa Tengah, Indonesia"
    },
    {
      icon: Phone,
      title: "Kontak",
      subtitle: (siteInfo?.whatsapp ? `${siteInfo.whatsapp}\n` : '') + (siteInfo?.email || "hello@mebelkriya.com")
    },
    {
      icon: Hammer,
      title: "Layanan Custom",
      subtitle: "Menerima pesanan furniture dengan desain dan ukuran kustom"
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
