"use client";

import React from "react";
import Link from "next/link";
import {
  MapPin,
  Clock,
  Phone,
  Mail,
  ArrowRight,
} from "lucide-react";
import { FooterBackgroundGradient, TextHoverEffect } from "@/components/ui/hover-footer";

// Custom TikTok Icon using SVG since Lucide doesn't have it natively in older versions
const TikTokIcon = (props: React.ComponentProps<"svg">) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
  </svg>
);

const InstagramIcon = (props: React.ComponentProps<"svg">) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

export default function Footer() {
  const footerLinks = [
    { label: "Beranda", href: "/" },
    { label: "Produk", href: "/produk" },
    { label: "Tentang Kami", href: "/tentang" },
    { label: "Galeri", href: "/galeri" },
    { label: "Kontak", href: "/kontak" },
  ];



  return (
    <footer className="bg-[#F4F4F6] relative h-fit overflow-hidden border-t border-outline-variant">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 z-40 relative">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8 lg:gap-16 pb-12">
          
          {/* Brand section */}
          <div className="flex flex-col space-y-6">
            <div className="font-display-lg text-headline-lg text-primary-stitch tracking-wide uppercase">
              Mebel<br/>Kriya
            </div>
            <p className="text-on-secondary-fixed-variant text-body-md leading-relaxed">
              Mebel Kriya menghadirkan furniture berkualitas dengan sentuhan keahlian pengrajin Indonesia, menggabungkan desain modern, material pilihan, dan pengerjaan yang presisi untuk menciptakan ruang yang nyaman dan elegan.
            </p>
          </div>

          {/* Navigation section */}
          <div>
            <h4 className="font-label-caps text-label-caps text-primary-stitch mb-6 uppercase tracking-widest">
              Navigasi
            </h4>
            <ul className="space-y-4">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-on-secondary-fixed-variant hover:text-tertiary transition-colors font-body-md"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Operational Hours section */}
          <div>
            <h4 className="font-label-caps text-label-caps text-primary-stitch mb-6 uppercase tracking-widest">
              Jam Operasional
            </h4>
            <ul className="space-y-4 text-on-secondary-fixed-variant font-body-md">
              <li className="flex items-start space-x-3">
                <Clock size={18} className="text-tertiary shrink-0 mt-0.5" />
                <div className="flex flex-col space-y-1">
                  <span>Senin: 09:00 - 18:00</span>
                  <span>Selasa: 09:00 - 18:00</span>
                  <span>Rabu: 09:00 - 18:00</span>
                  <span>Kamis: 09:00 - 18:00</span>
                  <span>Jumat: 09:00 - 18:00</span>
                  <span>Sabtu: 09:00 - 18:00</span>
                  <span>Minggu: Tutup</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Social Media section */}
          <div>
            <h4 className="font-label-caps text-label-caps text-primary-stitch mb-6 uppercase tracking-widest">
              Kontak
            </h4>
            <ul className="space-y-4">
              <li>
                <a href="https://wa.me/6289525853690?text=Halo%20Mebel%20Kriya%2C%20saya%20ingin%20berkonsultasi%20mengenai%20pembuatan%20furniture%20interior.%20Bisa%20dibantu%3F" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-on-secondary-fixed-variant font-body-md hover:text-tertiary transition-colors group">
                  <div className="w-8 h-8 rounded-full bg-primary-stitch/5 flex items-center justify-center group-hover:bg-primary-stitch/10 transition-colors">
                    <Phone size={16} className="text-tertiary" />
                  </div>
                  <span>Konsultasi WhatsApp</span>
                </a>
              </li>
              <li>
                <a href="mailto:hello@mebelkriya.com" className="flex items-center space-x-3 text-on-secondary-fixed-variant font-body-md hover:text-tertiary transition-colors group">
                  <div className="w-8 h-8 rounded-full bg-primary-stitch/5 flex items-center justify-center group-hover:bg-primary-stitch/10 transition-colors">
                    <Mail size={16} className="text-tertiary" />
                  </div>
                  <span>hello@mebelkriya.com</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center space-x-3 text-on-secondary-fixed-variant font-body-md hover:text-tertiary transition-colors group">
                  <div className="w-8 h-8 rounded-full bg-primary-stitch/5 flex items-center justify-center group-hover:bg-primary-stitch/10 transition-colors">
                    <InstagramIcon className="w-4 h-4 text-tertiary" />
                  </div>
                  <span>Instagram</span>
                </a>
              </li>
              <li>
                <a href="#" className="flex items-center space-x-3 text-on-secondary-fixed-variant font-body-md hover:text-tertiary transition-colors group">
                  <div className="w-8 h-8 rounded-full bg-primary-stitch/5 flex items-center justify-center group-hover:bg-primary-stitch/10 transition-colors">
                    <TikTokIcon className="w-4 h-4 text-tertiary" />
                  </div>
                  <span>TikTok</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <hr className="border-t border-outline-variant my-8" />

        {/* Footer bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center text-sm space-y-4 md:space-y-0 text-on-secondary-fixed-variant font-body-md">
          <p className="text-center md:text-left">
            &copy; {new Date().getFullYear()} Mebel Kriya. Seluruh Hak Cipta Dilindungi.
          </p>
          <div className="flex gap-8">
            <Link className="hover:text-tertiary transition-colors" href="#">
              Kebijakan Privasi
            </Link>
            <Link className="hover:text-tertiary transition-colors" href="#">
              Syarat &amp; Ketentuan
            </Link>
          </div>
        </div>
      </div>

      {/* Text hover effect (Hidden on small screens to prevent clipping bugs) */}
      <div className="hidden lg:flex h-[25rem] -mt-20 -mb-12 opacity-80 pointer-events-auto">
        <TextHoverEffect text="MEBEL" className="z-50" />
      </div>

      <FooterBackgroundGradient />
    </footer>
  );
}
