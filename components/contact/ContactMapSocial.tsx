"use client";

import { motion } from "framer-motion";
import { MapPin, Play } from "lucide-react";
import { useSiteInfo } from "@/components/providers/SiteInfoContext";

export default function ContactMapSocial() {
  const { siteInfo, loading } = useSiteInfo();
  
  const mapEmbedUrl = siteInfo?.googleMapsEmbed || "https://maps.google.com/maps?q=Jepara&t=&z=16&ie=UTF8&iwloc=&output=embed";
  const mapLink = siteInfo?.googleMapsLink || "https://maps.app.goo.gl/xmSNxAKdeGPjKzaMA";
  return (
    <section className="bg-surface-container-low py-section-gap">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          
          {/* Map Column */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-8 h-[500px] rounded-xl overflow-hidden shadow-sm relative transition-all duration-700 group"
          >
            <div className="absolute inset-0 transition-all duration-700">
              <iframe 
                src={mapEmbedUrl}
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen={true} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-full scale-[1.2] group-hover:scale-100 transition-transform duration-1000"
              ></iframe>
            </div>
            <a 
              href={mapLink} 
              target="_blank" 
              rel="noopener noreferrer"
              className="absolute bottom-6 left-6 bg-white/80 backdrop-blur-md border border-white/20 p-4 rounded-lg flex items-center gap-4 shadow-lg cursor-pointer hover:bg-white transition-colors duration-300"
            >
              <MapPin className="text-primary-stitch w-5 h-5" />
              <span className="font-label-caps text-label-caps text-primary-stitch uppercase tracking-widest">
                Buka di Google Maps
              </span>
            </a>
          </motion.div>

          {/* Social Feed Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Instagram */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 bg-white p-8 rounded-xl border border-outline-variant/30 flex flex-col justify-between shadow-sm"
            >
              <div>
                <h4 className="font-label-caps text-label-caps text-outline uppercase mb-4 tracking-widest">
                  Instagram
                </h4>
                <p className="font-headline-md text-2xl text-primary-stitch mb-6">@mebel_kriya</p>
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div 
                  className="aspect-square bg-cover bg-center rounded-lg cursor-pointer hover:opacity-80 transition-opacity" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCPaAefFPKLiG00UYa40V9vcm1xwtDYUqDrBbmQDj2kVj4kC_gbnqNsImdLQmcZIPTNxXpLGyOmUJkACrpNWleNjV5gIFraWktY3t_1RIcouCfgChznpa6s9edE4vUfYlzqb3uqhVtF_fWMUubxNX8jJfhwmU4QbBUI87EmYEllLaHWvbrbgT1O5aRXh1lgCWcT6IvP98KAJoLOncq0HLu__ATWeAXCMmfB4Du2dqLg146tgQVNfdCM')" }} 
                />
                <div 
                  className="aspect-square bg-cover bg-center rounded-lg cursor-pointer hover:opacity-80 transition-opacity" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDAwatbpbohOWgtz9A1M0YkJvT2Kk63IpPVPtcLiwdFLg3U-ZzQ0VV5awjNOQ0GJZo2unRNOoqkh-p8Bd2KM4x32ExhaInlBP9GlL467VIwlqK1XW0lBhbelBDKOpB-Z02eVeCQaR1fvaRoOjbMbx2YIGqoETh17dREw0lgf0oOktgalU3xr4ptP10Xi8rZ2TPMkBK4uSsq39OxSV8eMgcYGUH8odhvJCUciul8qKKb_Vy-6ur96Ca4')" }} 
                />
                <div 
                  className="aspect-square bg-cover bg-center rounded-lg cursor-pointer hover:opacity-80 transition-opacity" 
                  style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDm7PwmUiZpzYmD9Cbd04Ssdkk_dHIi2LJzzOrcQe351PMphzC_blwdJchG24REnkkSIsy4sIqXltJZLhmKCLNnZYuxNoY3Ve6JT6oion5YGTU55tWhCmSY9f46IUctBXSYJNJrR9u8rqJLeBVBBmMGuBPVGNGGUFcmju6-4DrlZJxRdXcSK98Lr3FhKjPmiMKO_0fa7Bh2zVYeSb5QtFePKBQvMRTGtWBSZ63pAiLpR34sMdGbDS9a')" }} 
                />
              </div>
            </motion.div>

            {/* TikTok */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex-1 bg-white p-8 rounded-xl border border-outline-variant/30 flex flex-col justify-between shadow-sm"
            >
              <div>
                <h4 className="font-label-caps text-label-caps text-outline uppercase mb-4 tracking-widest">
                  TikTok
                </h4>
                <p className="font-headline-md text-2xl text-primary-stitch mb-6">MebelKriya_Live</p>
              </div>
              <div className="flex items-center gap-4 group cursor-pointer">
                <div className="w-16 h-16 rounded-full bg-secondary-container flex items-center justify-center group-hover:bg-primary-stitch transition-colors duration-300">
                  <Play className="w-6 h-6 text-primary-stitch group-hover:text-white transition-colors duration-300" fill="currentColor" />
                </div>
                <span className="font-body-md text-on-surface-variant max-w-[150px]">
                  Tonton proses pengerjaan di balik layar
                </span>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
