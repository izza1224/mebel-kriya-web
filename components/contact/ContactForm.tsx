"use client";

import { motion } from "framer-motion";

export default function ContactForm() {
  return (
    <div className="lg:col-span-7 bg-white p-8 md:p-16 rounded-xl shadow-[0_20px_40px_rgba(107,79,59,0.05)] h-full">
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="font-display-lg text-headline-lg-mobile md:text-headline-lg text-primary-stitch mb-12"
      >
        Hubungi Kami
      </motion.h2>

      <form className="space-y-12" onSubmit={(e) => e.preventDefault()}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Full Name */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="relative group"
          >
            <label className="font-label-caps text-label-caps text-outline uppercase block mb-1 transition-colors group-focus-within:text-tertiary">Nama Lengkap</label>
            <input 
              className="w-full bg-transparent border-0 border-b border-outline-variant rounded-none px-0 py-3 font-body-md text-on-surface focus:ring-0 focus:border-tertiary transition-colors" 
              placeholder="Elias Thorne" 
              type="text"
            />
          </motion.div>

          {/* Email */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative group"
          >
            <label className="font-label-caps text-label-caps text-outline uppercase block mb-1 transition-colors group-focus-within:text-tertiary">Alamat Email</label>
            <input 
              className="w-full bg-transparent border-0 border-b border-outline-variant rounded-none px-0 py-3 font-body-md text-on-surface focus:ring-0 focus:border-tertiary transition-colors" 
              placeholder="elias@example.com" 
              type="email"
            />
          </motion.div>
        </div>

        {/* Project Type */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="relative group"
        >
          <label className="font-label-caps text-label-caps text-outline uppercase block mb-1 transition-colors group-focus-within:text-tertiary">Jenis Proyek</label>
          <select className="w-full bg-transparent border-0 border-b border-outline-variant rounded-none px-0 py-3 font-body-md text-on-surface focus:ring-0 focus:border-tertiary transition-colors appearance-none cursor-pointer">
            <option>Kurasi Residensial</option>
            <option>Interior Komersial</option>
            <option>Furnitur Pesanan Khusus</option>
            <option>Konsultasi</option>
          </select>
        </motion.div>

        {/* Message */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="relative group"
        >
          <label className="font-label-caps text-label-caps text-outline uppercase block mb-1 transition-colors group-focus-within:text-tertiary">Pesan</label>
          <textarea 
            className="w-full bg-transparent border-0 border-b border-outline-variant rounded-none px-0 py-3 font-body-md text-on-surface focus:ring-0 focus:border-tertiary transition-colors resize-none" 
            placeholder="Bagaimana kami dapat membantu mendefinisikan ruang Anda?" 
            rows={4}
          />
        </motion.div>

        {/* Submit Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <button 
            type="submit"
            className="bg-primary-stitch text-on-primary font-label-caps text-label-caps px-12 py-4 rounded-full uppercase tracking-widest hover:bg-tertiary transition-colors duration-300 active:scale-95 shadow-md hover:shadow-lg"
          >
            Kirim Pesan
          </button>
        </motion.div>
      </form>
    </div>
  );
}
