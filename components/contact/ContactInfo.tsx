"use client";

import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import Link from "next/link";

export default function ContactInfo() {
  return (
    <div className="lg:col-span-5 space-y-6">
      {/* WhatsApp CTA */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="bg-primary-container p-8 rounded-xl flex flex-col justify-between h-[300px] group transition-all duration-300 hover:shadow-xl relative overflow-hidden"
      >
        <div className="relative z-10">
          <h3 className="font-headline-md text-3xl text-on-primary-container mb-2">Bantuan Cepat</h3>
          <p className="text-on-primary-container/80 max-w-[280px] font-body-md">
            Bicara langsung dengan desainer utama kami untuk konsultasi waktu nyata.
          </p>
        </div>
        <a 
          href="https://wa.me/6289525853690?text=Halo%20Mebel%20Jepara%2C%20saya%20ingin%20berkonsultasi%20mengenai%20layanan%20Anda."
          target="_blank"
          rel="noopener noreferrer"
          className="relative z-10 inline-flex items-center gap-3 bg-on-primary-container text-primary-stitch font-label-caps text-label-caps py-4 px-8 rounded-full uppercase self-start hover:bg-white transition-colors duration-300 shadow-sm"
        >
          <MessageCircle className="w-5 h-5" />
          Chat via WhatsApp
        </a>
        {/* Watermark Icon */}
        <MessageCircle 
          className="absolute -right-8 -bottom-8 w-48 h-48 text-white/5 rotate-12 group-hover:rotate-0 transition-transform duration-700 pointer-events-none" 
          strokeWidth={1}
        />
      </motion.div>

      {/* Studio Info Card */}
      <motion.div 
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="bg-secondary-container p-8 rounded-xl space-y-8 h-[calc(100%-300px-1.5rem)] min-h-[300px]"
      >
        <div>
          <h4 className="font-label-caps text-label-caps text-on-secondary-container uppercase mb-4 opacity-70 tracking-widest">
            Studio Kami
          </h4>
          <p className="font-display-lg text-headline-md text-primary-stitch leading-tight">
            Jepara,<br />
            Jawa Tengah,<br />
            Indonesia
          </p>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <h4 className="font-label-caps text-label-caps text-on-secondary-container uppercase mb-2 opacity-70 tracking-widest">
              Senin - Jumat
            </h4>
            <p className="font-body-md text-primary-stitch">09:00 — 18:00</p>
          </div>
          <div>
            <h4 className="font-label-caps text-label-caps text-on-secondary-container uppercase mb-2 opacity-70 tracking-widest">
              Sabtu
            </h4>
            <p className="font-body-md text-primary-stitch">Dengan Perjanjian</p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
