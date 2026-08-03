"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="py-section-gap relative">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto text-center relative z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-primary-stitch mb-8"
        >
          Siap untuk mendefinisikan ruang Anda?
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link 
            href="/kontak"
            className="inline-block bg-primary-stitch text-white px-10 md:px-12 py-4 md:py-5 font-label-caps text-label-caps tracking-widest rounded-full hover:bg-tertiary transition-all duration-300 transform hover:scale-105 active:scale-95"
          >
            MULAI PROYEK ANDA
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
