"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { MessageCircle, Menu } from "lucide-react";

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 bg-white/80 backdrop-blur-md shadow-[0_20px_40px_rgba(107,79,59,0.05)] border-b border-white/20 ${
        scrolled ? "py-0" : "py-4"
      }`}
    >
      <div className="flex justify-between items-center h-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="font-display-lg text-headline-md text-primary-stitch tracking-tight">
          MEBEL KRIYA
        </div>
        <div className="hidden md:flex gap-10 items-center">
          <Link
            className="font-body-md text-body-md tracking-widest text-primary-stitch border-b-2 border-tertiary pb-1 transition-all duration-300"
            href="#"
          >
            Beranda
          </Link>
          <Link
            className="font-body-md text-body-md tracking-widest text-on-surface-variant hover:text-primary-stitch transition-all duration-300"
            href="#"
          >
            Produk
          </Link>
          <Link
            className="font-body-md text-body-md tracking-widest text-on-surface-variant hover:text-primary-stitch transition-all duration-300"
            href="/tentang"
          >
            Tentang Kami
          </Link>
          <Link
            className="font-body-md text-body-md tracking-widest text-on-surface-variant hover:text-primary-stitch transition-all duration-300"
            href="/galeri"
          >
            Galeri
          </Link>
          <Link
            className="font-body-md text-body-md tracking-widest text-on-surface-variant hover:text-primary-stitch transition-all duration-300"
            href="#"
          >
            Kontak
          </Link>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-primary-stitch hover:opacity-80 active:scale-95 duration-200">
            <MessageCircle className="w-6 h-6 stroke-[1.5]" />
          </button>
          <button className="md:hidden text-primary-stitch">
            <Menu className="w-6 h-6 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </nav>
  );
}
