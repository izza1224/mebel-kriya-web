"use client";

import { motion } from "framer-motion";
import { MapPin, Play, MessageCircle } from "lucide-react";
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
                className="w-full h-full"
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

          {/* Info Cards Column */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Guarantee Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 bg-surface-container-low p-8 rounded-xl border border-outline-variant/30 flex flex-col justify-center items-start shadow-sm group hover:shadow-md transition-shadow"
            >
              <div className="w-12 h-12 bg-primary-container text-on-primary-container rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>
              </div>
              <h4 className="font-headline-md text-xl text-on-surface mb-2">Garansi Premium</h4>
              <p className="font-body-md text-on-surface-variant text-sm leading-relaxed">
                Setiap karya Mebel Kriya dilindungi garansi struktural. Kami memastikan material kayu solid terbaik untuk investasi jangka panjang Anda.
              </p>
            </motion.div>

            {/* Consultation Card */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex-1 bg-primary-stitch p-8 rounded-xl flex flex-col justify-center items-start shadow-sm relative overflow-hidden group"
            >
              <div className="relative z-10">
                <div className="w-12 h-12 bg-white/10 text-white rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/></svg>
                </div>
                <h4 className="font-headline-md text-xl text-white mb-2">Pengiriman & Instalasi</h4>
                <p className="font-body-md text-white/80 text-sm leading-relaxed">
                  Kami menyediakan layanan pengiriman antar kota dengan armada khusus yang aman. Tim profesional kami juga akan membantu merakit dan menata furnitur langsung di ruangan Anda.
                </p>
              </div>
              <svg xmlns="http://www.w3.org/2000/svg" className="absolute -right-6 -bottom-6 w-32 h-32 text-white/10 group-hover:scale-110 transition-transform duration-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"><path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/></svg>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
