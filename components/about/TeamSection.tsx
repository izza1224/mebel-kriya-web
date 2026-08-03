"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { COMPANY_DATA } from "@/data/company";
import { cn } from "@/lib/utils";

export default function TeamSection() {
  return (
    <section className="py-section-gap bg-surface-stitch">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="text-center mb-16 md:mb-20">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-on-background mb-4"
          >
            Para Visioner
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="font-body-md text-body-md text-on-surface-variant max-w-xl mx-auto"
          >
            Dipimpin oleh tim desainer peraih penghargaan dan pengrajin ahli yang percaya pada kekuatan estetika yang halus.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {COMPANY_DATA.team.map((member, index) => (
            <motion.div 
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className={cn("group", index % 2 !== 0 && "md:mt-12")}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg mb-6 bg-surface-container shadow-sm">
                <Image 
                  src={member.imageUrl}
                  alt={member.altText}
                  fill
                  className="object-cover transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 grayscale"
                />
              </div>
              <h4 className="font-headline-md text-body-lg font-semibold text-on-background">
                {member.name}
              </h4>
              <p className="font-label-caps text-label-caps text-primary-stitch uppercase">
                {member.role}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
