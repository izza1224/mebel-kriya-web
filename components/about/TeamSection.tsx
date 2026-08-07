"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { cn } from "@/lib/utils";
import { TeamMember } from "@/types/firebase";

export default function TeamSection({ teamMembers = [] }: { teamMembers?: TeamMember[] }) {
  const activeMembers = teamMembers.filter(m => m.isActive);

  if (activeMembers.length === 0) return null;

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
            Sang Kreator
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

        <div className={cn(
          "grid gap-8",
          activeMembers.length === 1 ? "grid-cols-1 max-w-sm mx-auto" :
          activeMembers.length === 2 ? "grid-cols-1 sm:grid-cols-2 max-w-2xl mx-auto" :
          activeMembers.length === 3 ? "grid-cols-1 sm:grid-cols-3 max-w-4xl mx-auto" :
          "grid-cols-1 sm:grid-cols-2 md:grid-cols-4"
        )}>
          {activeMembers.map((member, index) => (
            <motion.div 
              key={member.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.8, delay: index * 0.15 }}
              className={cn("group", index % 2 !== 0 && "md:mt-12")}
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg mb-6 bg-surface-container shadow-sm">
                <img 
                  src={member.imageUrl}
                  alt={member.altText}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-110 group-hover:grayscale-0 grayscale"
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
