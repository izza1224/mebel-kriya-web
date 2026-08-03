"use client";

import { motion } from "framer-motion";
import { COMPANY_DATA } from "@/data/company";

export default function WhyChooseUs() {
  return (
    <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-12">
        {COMPANY_DATA.values.map((value, index) => (
          <motion.div 
            key={value.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="p-8 border border-outline-variant/30 hover:border-tertiary transition-colors duration-300 group"
          >
            <span className="font-display-lg text-display-lg-mobile md:text-display-lg text-outline-variant opacity-30 group-hover:opacity-100 group-hover:text-tertiary transition-all duration-500 mb-6 block">
              {value.number}
            </span>
            <h3 className="font-headline-md text-headline-md text-primary-stitch mb-4">
              {value.title}
            </h3>
            <p className="font-body-md text-body-md text-on-surface-variant">
              {value.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
