"use client";

import { ChevronDown, Map, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useSiteInfo } from "@/components/providers/SiteInfoContext";

export default function FaqMapSection() {
  const { siteInfo } = useSiteInfo();
  
  const mapEmbedUrl = siteInfo?.googleMapsEmbed || "https://maps.google.com/maps?q=Jepara&t=&z=16&ie=UTF8&iwloc=&output=embed";
  const mapLink = siteInfo?.googleMapsLink || "https://maps.app.goo.gl/xmSNxAKdeGPjKzaMA";
  return (
    <section className="py-section-gap">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto grid md:grid-cols-2 gap-24">
        <div>
          <h2 className="font-display-lg text-headline-lg mb-12">Pertanyaan Umum</h2>
          <div className="space-y-4">
            <details className="group border-b border-outline-variant pb-4" open>
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <span className="font-headline-md text-body-lg">
                  Apakah Anda melayani pengiriman ke luar kota?
                </span>
                <ChevronDown className="transition-transform group-open:rotate-180 text-primary-stitch" />
              </summary>
              <p className="mt-4 text-on-surface-variant font-body-md">
                Ya, kami menyediakan layanan pengiriman untuk unit eksklusif kami ke seluruh wilayah di Indonesia. Biaya pengiriman bervariasi tergantung pada jarak kota tujuan dan ukuran barang.
              </p>
            </details>
            <details className="group border-b border-outline-variant pb-4">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <span className="font-headline-md text-body-lg">
                  Berapa rata-rata waktu pengerjaan?
                </span>
                <ChevronDown className="transition-transform group-open:rotate-180 text-primary-stitch" />
              </summary>
              <p className="mt-4 text-on-surface-variant font-body-md">
                Waktu pengerjaan sangat bervariasi untuk setiap produk, tergantung pada kerumitan desain dan material yang digunakan. Silakan merujuk pada spesifikasi waktu produksi di halaman detail masing-masing produk atau hubungi kami.
              </p>
            </details>
            <details className="group border-b border-outline-variant pb-4">
              <summary className="flex justify-between items-center cursor-pointer list-none">
                <span className="font-headline-md text-body-lg">
                  Dapatkah saya mengunjungi studio?
                </span>
                <ChevronDown className="transition-transform group-open:rotate-180 text-primary-stitch" />
              </summary>
              <p className="mt-4 text-on-surface-variant font-body-md">
                Kunjungan ke studio kami hanya dapat dilakukan melalui perjanjian terlebih dahulu untuk memastikan kami dapat memberikan perhatian penuh pada diskusi proyek Anda.
              </p>
            </details>
          </div>
        </div>
        <div className="relative h-[400px] md:h-full min-h-[400px] rounded-xl overflow-hidden shadow-xl">
          <div className="absolute inset-0 overflow-hidden">
            <iframe 
              src={mapEmbedUrl}
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen={true} 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            ></iframe>
          </div>
          <div className="absolute bottom-8 left-8 right-8 p-8 bg-white/90 backdrop-blur-md rounded-lg shadow-2xl">
            <h4 className="font-headline-md text-body-lg mb-2 text-primary-stitch">
              Studio Mebel Kriya
            </h4>
            <p className="text-on-surface-variant font-body-md text-sm mb-4">
              Jepara, Jawa Tengah, Indonesia
            </p>
            <a
              className="text-primary-stitch font-label-caps text-[10px] tracking-widest flex items-center gap-2 hover:underline"
              href={mapLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              PETUNJUK ARAH <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
