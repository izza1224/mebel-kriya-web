"use client";

import { motion } from "framer-motion";

export default function MissionVision() {
  return (
    <section className="py-24 px-margin-mobile md:px-margin-desktop bg-[#fbfaf8] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[150%] bg-gradient-to-tr from-primary-stitch/5 to-transparent blur-3xl transform rotate-12" />
        <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[150%] bg-gradient-to-bl from-tertiary-fixed/10 to-transparent blur-3xl transform -rotate-12" />
      </div>

      <div className="max-w-container-max mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-24 items-start">
          
          {/* Misi */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="md:col-span-7 relative"
          >
            {/* Large Decorative Quote */}
            <span className="absolute -top-16 -left-4 md:-left-8 text-[120px] md:text-[160px] font-display-lg text-primary-stitch/10 leading-none pointer-events-none select-none">
              &ldquo;
            </span>

            <div className="relative z-10 pt-8 md:pt-12">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-[1px] bg-primary-stitch/30" />
                <h2 className="font-label-caps text-label-caps text-primary-stitch uppercase tracking-[0.3em]">
                  Misi Kami
                </h2>
              </div>
              <p className="font-display-lg text-3xl md:text-5xl text-on-background leading-[1.3] text-balance">
                Menciptakan lingkungan yang menginspirasi <span className="italic text-primary-stitch">ketenangan</span> dan <span className="italic text-primary-stitch">keanggunan</span> melalui pencarian kesempurnaan artistik.
              </p>
            </div>
          </motion.div>

          {/* Visi */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-5 md:mt-32 relative"
          >
            <div className="bg-white p-8 md:p-10 lg:p-12 rounded-2xl shadow-[0_20px_40px_-15px_rgba(107,79,59,0.1)] relative border border-primary-stitch/10">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-[1px] bg-tertiary" />
                <h2 className="font-label-caps text-label-caps text-tertiary uppercase tracking-[0.3em]">
                  Visi Kami
                </h2>
              </div>
              <p className="font-body-lg text-body-lg text-on-surface-variant leading-relaxed">
                Kami membayangkan dunia di mana kemewahan tidak didefinisikan oleh ekses, tetapi oleh integrasi yang cermat antara keterampilan berkelanjutan dan desain abadi. Setiap karya yang kami ciptakan adalah komitmen terhadap masa depan ini—perpaduan teknik warisan dan kepekaan modern.
              </p>
            </div>
          </motion.div>
          
        </div>
      </div>
    </section>
  );
}
