"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function WorkshopSection() {
  return (
    <section className="bg-surface-container-low py-section-gap">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="flex flex-col md:flex-row gap-6 md:gap-gutter mb-16 items-start md:items-end justify-between">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="max-w-xl"
          >
            <h2 className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-primary-stitch mb-6">
              Jiwa dari Workshop Kami
            </h2>
            <p className="font-body-md text-body-md text-on-surface-variant">
              Di dalam atelier kami, aroma kayu walnut dan cedar segar memenuhi udara. Di sini, para pengrajin ahli bekerja dengan tangan yang berpengalaman, mengubah kayu mentah menjadi objek keinginan yang indah.
            </p>
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-4"
          >
            <span className="font-label-caps text-label-caps text-outline uppercase tracking-widest text-xs md:text-sm whitespace-nowrap">
              DIKERJAKAN DENGAN TANGAN DI ITALIA
            </span>
            <div className="h-[1px] w-8 md:w-12 bg-outline-variant"></div>
          </motion.div>
        </div>

        {/* Bento Grid of Workshop Life */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-gutter auto-rows-[250px] md:auto-rows-[300px]">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-8 md:row-span-2 group overflow-hidden rounded-xl shadow-[0_20px_40px_rgba(107,79,59,0.05)] relative"
          >
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCY_zb_VhPyQjfjwo9hGMTAREpaiN7FKE-9IzvlYQLcMleX_WI3MhEYtotq4PWuQYO6Gm6ejDMmD4bfsiRKTKBNBT3IR1hmCnruyyliWOr-_IUilZJMivQbpxhSw5o5ePHkvkCCRIZx_A5-3y2KVhYqA0wOdEllazMZAyDK5KdMGJklvXxo8WAeBmSr4qDzW3UsAFFogGNlZG5JKcFdgNBEVogZ2Yhl3Qzj-xoE-znYtEj_Sm4vpSM"
              alt="Close-up pengrajin menggunakan tatah pada kayu ek padat"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-4 group overflow-hidden rounded-xl shadow-[0_20px_40px_rgba(107,79,59,0.05)] relative"
          >
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCPQ9JXlrJIeLAwUwGudH6gRtdbHPiUZPDau3XXQ-CG4XQS3qL0dbi5nxgKAb0AQhRw7m8qFnVh8FFqyPMPVmWIJKHC5VLfHURS4TOmlUS_N1nsFP9Y-saUHJH5eyPplmxT3B6EgxRsF-En-hSvFy4TnnA0kmbMmffiQ34hhHRfTuUrWrmUFb79K7hEZ0JJKyp6M7v3NnmagD2Uq-yd2x4B6qxsE78Lvu8WJXSKzL4kq-V3keADOBDs"
              alt="Macro serat kayu walnut premium"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="md:col-span-4 group overflow-hidden rounded-xl shadow-[0_20px_40px_rgba(107,79,59,0.05)] relative"
          >
            <Image 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAHMRCaUByG7MVDusDl9v6F9TYk4avqbrO-YGV4ew40b6GaL0Pmga-9ZevrA-ZD68Sa52R2h6r87mi0zNpLBdLWaRVrMpdN13uFgsrupBrNcobrGxiP4Rrko8uqlPecDIP4Wef5Yn7jDvbcR4kv82mdWiVqThm49z4iRi0qMz3pFye7QHJyz94J1sVUd12amBHgV_kJ-jJHHgweASaME1ID2CP5fjK4Lf4H8O0UUPEuF3bJ5R8_1D1Y"
              alt="Editorial shot workshop mewah yang terorganisir"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
