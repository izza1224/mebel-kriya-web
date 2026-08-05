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
import { useSiteInfo } from "@/components/providers/SiteInfoContext";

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
  const { siteInfo, loading } = useSiteInfo();

  const getSocialHandle = (urlOrHandle: string, defaultName: string) => {
    if (!urlOrHandle) return defaultName;
    try {
      const urlObj = new URL(urlOrHandle);
      const parts = urlObj.pathname.split('/').filter(Boolean);
      if (parts.length > 0) return parts[0].startsWith('@') ? parts[0] : `@${parts[0]}`;
    } catch {
      return urlOrHandle.startsWith('@') ? urlOrHandle : `@${urlOrHandle}`;
    }
    return defaultName;
  };

  const getSocialUrl = (platform: 'instagram' | 'tiktok', urlOrHandle: string) => {
    if (!urlOrHandle) return '#';
    if (urlOrHandle.startsWith('http')) return urlOrHandle;
    const handle = urlOrHandle.replace('@', '');
    return platform === 'instagram' ? `https://instagram.com/${handle}` : `https://tiktok.com/@${handle}`;
  };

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
              <li>
                <div className="flex flex-col space-y-2">
                  {loading ? (
                    <div className="flex flex-col space-y-2">
                      <div className="w-40 h-4 bg-outline-variant/20 animate-pulse rounded"></div>
                      <div className="w-32 h-4 bg-outline-variant/20 animate-pulse rounded"></div>
                      <div className="w-24 h-4 bg-outline-variant/20 animate-pulse rounded"></div>
                    </div>
                  ) : siteInfo?.operationalHours ? (
                    <>
                      <div className="flex"><span className="w-16 md:w-20 inline-block">Senin</span> <span>: {siteInfo.operationalHours.senin || '-'}</span></div>
                      <div className="flex"><span className="w-16 md:w-20 inline-block">Selasa</span> <span>: {siteInfo.operationalHours.selasa || '-'}</span></div>
                      <div className="flex"><span className="w-16 md:w-20 inline-block">Rabu</span> <span>: {siteInfo.operationalHours.rabu || '-'}</span></div>
                      <div className="flex"><span className="w-16 md:w-20 inline-block">Kamis</span> <span>: {siteInfo.operationalHours.kamis || '-'}</span></div>
                      <div className="flex"><span className="w-16 md:w-20 inline-block">Jumat</span> <span>: {siteInfo.operationalHours.jumat || '-'}</span></div>
                      <div className="flex"><span className="w-16 md:w-20 inline-block">Sabtu</span> <span>: {siteInfo.operationalHours.sabtu || '-'}</span></div>
                      <div className="flex"><span className="w-16 md:w-20 inline-block">Minggu</span> <span>: {siteInfo.operationalHours.minggu || '-'}</span></div>
                    </>
                  ) : (
                    <>
                      <div className="flex"><span className="w-28 inline-block">Senin - Sabtu</span> <span>: 09:00 - 18:00</span></div>
                      <div className="flex"><span className="w-28 inline-block">Minggu</span> <span>: Tutup</span></div>
                    </>
                  )}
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
              {loading ? (
                <>
                  <li className="flex items-center space-x-3"><div className="w-8 h-8 rounded-full bg-outline-variant/20 animate-pulse"></div><div className="w-32 h-4 bg-outline-variant/20 animate-pulse rounded"></div></li>
                  <li className="flex items-center space-x-3"><div className="w-8 h-8 rounded-full bg-outline-variant/20 animate-pulse"></div><div className="w-32 h-4 bg-outline-variant/20 animate-pulse rounded"></div></li>
                </>
              ) : (
                <>
                  {siteInfo?.whatsapp && (
                    <li>
                      <a href={`https://wa.me/${siteInfo.whatsapp.replace(/\D/g, '')}?text=Halo%20Mebel%20Kriya`} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-on-secondary-fixed-variant font-body-md hover:text-tertiary transition-colors group">
                        <div className="w-8 h-8 rounded-full bg-primary-stitch/5 flex items-center justify-center group-hover:bg-primary-stitch/10 transition-colors">
                          <Phone size={16} className="text-tertiary" />
                        </div>
                        <span>Konsultasi WhatsApp</span>
                      </a>
                    </li>
                  )}
                  {siteInfo?.email && (
                    <li>
                      <a href={`mailto:${siteInfo.email}`} className="flex items-center space-x-3 text-on-secondary-fixed-variant font-body-md hover:text-tertiary transition-colors group">
                        <div className="w-8 h-8 rounded-full bg-primary-stitch/5 flex items-center justify-center group-hover:bg-primary-stitch/10 transition-colors">
                          <Mail size={16} className="text-tertiary" />
                        </div>
                        <span>{siteInfo.email}</span>
                      </a>
                    </li>
                  )}
                  {(!siteInfo || (!siteInfo.whatsapp && !siteInfo.email)) && (
                    <>
                      <li>
                        <a href="https://wa.me/6289525853690?text=Halo%20Mebel%20Kriya" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-on-secondary-fixed-variant font-body-md hover:text-tertiary transition-colors group">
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
                    </>
                  )}
                  {siteInfo?.instagram && (
                    <li>
                      <a href={getSocialUrl('instagram', siteInfo.instagram)} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-on-secondary-fixed-variant font-body-md hover:text-tertiary transition-colors group">
                        <div className="w-8 h-8 rounded-full bg-primary-stitch/5 flex items-center justify-center group-hover:bg-primary-stitch/10 transition-colors">
                          <InstagramIcon className="w-4 h-4 text-tertiary" />
                        </div>
                        <span>{getSocialHandle(siteInfo.instagram, 'Instagram')}</span>
                      </a>
                    </li>
                  )}
                  {siteInfo?.tiktok && (
                    <li>
                      <a href={getSocialUrl('tiktok', siteInfo.tiktok)} target="_blank" rel="noopener noreferrer" className="flex items-center space-x-3 text-on-secondary-fixed-variant font-body-md hover:text-tertiary transition-colors group">
                        <div className="w-8 h-8 rounded-full bg-primary-stitch/5 flex items-center justify-center group-hover:bg-primary-stitch/10 transition-colors">
                          <TikTokIcon className="w-4 h-4 text-tertiary" />
                        </div>
                        <span>{getSocialHandle(siteInfo.tiktok, 'TikTok')}</span>
                      </a>
                    </li>
                  )}
                </>
              )}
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

      {/* Text hover effect */}
      <div className="flex h-[10rem] md:h-[15rem] lg:h-[25rem] -mt-8 md:-mt-16 lg:-mt-20 -mb-4 md:-mb-8 lg:-mb-12 opacity-80 pointer-events-auto items-center justify-center overflow-hidden">
        <TextHoverEffect text="MEBEL" className="z-50 w-full" />
      </div>

      <FooterBackgroundGradient />
    </footer>
  );
}
