"use client";

import { motion } from "framer-motion";

export default function MissionVision() {
  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-gutter items-start">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <h2 className="font-label-caps text-label-caps text-primary-stitch uppercase tracking-widest">
            Misi Kami
          </h2>
          <p className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-on-background leading-tight">
            Menciptakan lingkungan yang menginspirasi ketenangan dan keanggunan melalui pencarian kesempurnaan artistik.
          </p>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="space-y-6 md:mt-24"
        >
          <h2 className="font-label-caps text-label-caps text-primary-stitch uppercase tracking-widest">
            Visi Kami
          </h2>
          <p className="font-body-lg text-body-lg text-on-surface-variant">
            Kami membayangkan dunia di mana kemewahan tidak didefinisikan oleh ekses, tetapi oleh integrasi yang cermat antara keterampilan berkelanjutan dan desain abadi. Setiap karya yang kami ciptakan adalah komitmen terhadap masa depan ini—perpaduan teknik warisan dan kepekaan modern.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
