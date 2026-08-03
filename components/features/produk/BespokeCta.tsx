"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function BespokeCta() {
  return (
    <section className="mt-32 bg-surface-container py-32 overflow-hidden">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid md:grid-cols-2 items-center gap-16">
        
        <motion.div 
          className="relative"
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="absolute -top-10 -left-10 w-40 h-40 bg-[#4f3a04]/10 rounded-full blur-3xl"></div>
          <h2 className="font-display-lg text-4xl md:text-5xl mb-8 leading-tight">
            Visi Anda, <br/>Keahlian Kami.
          </h2>
          <p className="font-body-lg text-lg text-on-surface-variant mb-10 max-w-md">
            Layanan pesanan khusus kami memungkinkan Anda menyesuaikan bahan, dimensi, dan sentuhan akhir. Berkolaborasi langsung dengan pengrajin ahli kami untuk menciptakan furnitur yang unik bagi Anda.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="bg-primary-stitch text-white px-10 py-4 rounded-full font-label-caps text-xs tracking-widest uppercase hover:shadow-xl transition-all">
              Jadwalkan Konsultasi
            </button>
            <button className="border border-outline text-[#1b1c1c] px-10 py-4 rounded-full font-label-caps text-xs tracking-widest uppercase hover:bg-white transition-all">
              Pelajari Lebih Lanjut
            </button>
          </div>
        </motion.div>

        <motion.div 
          className="relative"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
        >
          <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl relative">
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdfZPkH8HtkEmnveiPDkENxrGn0tHUv3Lcl26oKw8Kud2mUu2EaNlBzVBtnSwl_82pRlq8vwcG8I2_SANQ3PGJWVoJbz7UuTt7ZBhrpy2SrpDV40LnFqvzF5qPhmVDaMcV7WyiBgc8WU-6l9iNy6OcVckUSHxQ93YIRSK4B2LGX9ydjn9kzMpROX0huzLpWEeKLdzgG0kA91il77lrh3s0xaP9HepkuyqC29t7KudPy0YVtifC4bXw" 
              alt="Pengrajin bekerja" 
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
          
          <motion.div 
            className="absolute -bottom-6 -right-6 bg-white p-8 rounded-xl shadow-xl max-w-[200px] hidden lg:block"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.8, ease: "easeOut" }}
          >
            <p className="font-display-lg text-6xl text-[#4f3a04] mb-2 leading-none">25+</p>
            <p className="font-label-caps text-[10px] tracking-widest uppercase text-outline">
              Tahun Warisan Keahlian
            </p>
          </motion.div>
        </motion.div>

      </div>
    </section>
  );
}
