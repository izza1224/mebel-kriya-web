"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function GalleryCTA() {
  return (
    <section className="bg-surface-container-low py-section-gap px-margin-mobile md:px-margin-desktop">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-display-lg text-headline-lg-mobile md:text-display-lg text-primary-stitch mb-8"
        >
          Wujudkan Inspirasi Ini di Rumah Anda
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-body-lg text-body-lg text-on-surface-variant mb-12"
        >
          Konsultan desain kami siap membantu Anda menciptakan ruang yang mencerminkan estetika dan gaya hidup unik Anda. Mari mulai perjalanan Anda menuju kemewahan kustom.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Link 
            href="/kontak"
            className="inline-flex items-center justify-center px-10 py-5 bg-primary-stitch text-on-primary font-label-caps text-label-caps tracking-widest rounded-full hover:bg-tertiary transition-all duration-300 shadow-lg active:scale-95 group"
          >
            Hubungi Kami
            <ArrowRight className="w-5 h-5 ml-3 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
