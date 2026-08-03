import Link from "next/link";
import { MessageCircle } from "lucide-react";

export default function ProductShowcase() {
  return (
    <section className="py-section-gap">
      <div className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-16 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <span className="text-primary-stitch font-label-caps text-label-caps tracking-[0.2em] uppercase">
            Produk Kami
          </span>
          <h2 className="font-display-lg text-headline-lg mt-4">Produk Unggulan</h2>
        </div>
        <Link href="/produk" className="text-on-surface-variant font-label-caps text-label-caps border-b border-primary-stitch/20 pb-1 hover:text-primary-stitch transition-colors cursor-pointer">
          JELAJAHI SEMUA
        </Link>
      </div>
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-16">
          {/* Product Card 1 */}
          <div className="group cursor-pointer flex flex-col h-full">
            <div className="relative aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden mb-6">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt="A high-end, contemporary walnut lounge chair with deep emerald green velvet upholstery."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuByBK0RmhEy-mPse3hl5sfPuQSDv5AOvpCA1pJXrUMQNQH2iWZcmAzPYzO5p-Q27Aw5niLgWVhylsKSCS5wzcjkE82A2tBloZKCoCV0jxKhY6gJ-yO2_yNwJn0StUuSPVFv-nR5S6ItjEgSn8cV0dssVG-GxcEBa9a8upsO9yDl0GpGoruBKgzJhYocT3J4e-yBs_O1exxunRAYiVMvyGEaBU0pxUuJo4mB44PxWKu1s99ZDTagiR_-"
              />
            </div>
            <h3 className="font-headline-md text-body-lg mb-1 group-hover:text-primary-stitch transition-colors">Kursi Lounge Arlow</h3>
            <div className="flex gap-2 mb-4 flex-wrap">
              <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-caps text-[10px] rounded-full">
                KAYU WALNUT
              </span>
              <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-caps text-[10px] rounded-full">
                BELUDRU PREMIUM
              </span>
            </div>
            <p className="text-primary-stitch font-semibold mb-6">Rp 54.250.000</p>
            
            <div className="mt-auto flex flex-col gap-3">
              <Link href="/produk/arlow" className="w-full text-center bg-primary-stitch text-white py-4 rounded-xl font-label-caps text-xs tracking-widest uppercase hover:bg-[#4f3a04] transition-colors shadow-lg">
                Lihat Detail
              </Link>
              <a 
                href="https://wa.me/6289525853690?text=Halo%20Mebel%20Jepara%2C%20saya%20mau%20pesan%20produk%20Kursi%20Lounge%20Arlow.%20Boleh%20minta%20informasi%20lebih%20lanjut%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#e9c2a9]/20 text-[#6b4f3b] py-4 rounded-xl hover:bg-primary-stitch hover:text-white transition-all duration-300 group/btn active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="font-label-caps text-xs tracking-widest uppercase">Pesan via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Product Card 2 */}
          <div className="group cursor-pointer flex flex-col h-full">
            <div className="relative aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden mb-6">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt="A bespoke solid oak dining table with a unique pedestal base."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAxUZbdNrYLNdWjPSZlvlVcis8A9zX00M3CFw-bETTwN_2HdBi7oYjY3Uoqn6Fwpkkxi-TrmMhTJa7ED9k2zLDjk5UoJVukGDVXpQfCXCpwjNbA8-3aTmBRYdJO43yLHJKQhmo_mUFwqYHh8EYN0ggaCtUCEZnAIfcnz86LJWxFxjc1m8-l9vNBEizwCoBpJtB2GMwvwvJb58R7vNZHzqHdJghsbUckfbeYPMIyF8xb7_PTkdf_BPRK"
              />
            </div>
            <h3 className="font-headline-md text-body-lg mb-1 group-hover:text-primary-stitch transition-colors">Meja Makan Horizon</h3>
            <div className="flex gap-2 mb-4 flex-wrap">
              <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-caps text-[10px] rounded-full">
                OAK SOLID
              </span>
              <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-caps text-[10px] rounded-full">
                AKSEN KUNINGAN
              </span>
            </div>
            <p className="text-primary-stitch font-semibold mb-6">Rp 81.700.000</p>
            
            <div className="mt-auto flex flex-col gap-3">
              <Link href="/produk/horizon" className="w-full text-center bg-primary-stitch text-white py-4 rounded-xl font-label-caps text-xs tracking-widest uppercase hover:bg-[#4f3a04] transition-colors shadow-lg">
                Lihat Detail
              </Link>
              <a 
                href="https://wa.me/6289525853690?text=Halo%20Mebel%20Jepara%2C%20saya%20mau%20pesan%20produk%20Meja%20Makan%20Horizon.%20Boleh%20minta%20informasi%20lebih%20lanjut%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#e9c2a9]/20 text-[#6b4f3b] py-4 rounded-xl hover:bg-primary-stitch hover:text-white transition-all duration-300 group/btn active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="font-label-caps text-xs tracking-widest uppercase">Pesan via WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Product Card 3 */}
          <div className="group cursor-pointer flex flex-col h-full">
            <div className="relative aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden mb-6">
              <img
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                alt="A luxury leather-wrapped desk with integrated cable management."
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEhSP9_D7yUlCEVzNayru_sBD_6eU9ITq2l2il5g1ERHnQPvzazPUpa3GiDPDW1Z81dVWeYDzuwx2EHyZDxzcESXaPm_cv-LprgD9EyyilWVSuf2y7vCLkoSlaCrP_wes9rOYCQKGwsd1DID_ra9i28NsLtKU2m0Y9kg_y4nZ4dMbpc77lT34Mv4ajMOFS5LYsyLiPwlOQ8RXgWoHPkz4SRwcEhw4czCv5kOTzm3F58EbOn-C54UbB"
              />
            </div>
            <h3 className="font-headline-md text-body-lg mb-1 group-hover:text-primary-stitch transition-colors">Meja Kerja Eksekutif</h3>
            <div className="flex gap-2 mb-4 flex-wrap">
              <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-caps text-[10px] rounded-full">
                KULIT ITALIA
              </span>
              <span className="px-3 py-1 bg-secondary-container text-on-secondary-container font-label-caps text-[10px] rounded-full">
                EBONY
              </span>
            </div>
            <p className="text-primary-stitch font-semibold mb-6">Rp 76.200.000</p>
            
            <div className="mt-auto flex flex-col gap-3">
              <Link href="/produk/eksekutif" className="w-full text-center bg-primary-stitch text-white py-4 rounded-xl font-label-caps text-xs tracking-widest uppercase hover:bg-[#4f3a04] transition-colors shadow-lg">
                Lihat Detail
              </Link>
              <a 
                href="https://wa.me/6289525853690?text=Halo%20Mebel%20Jepara%2C%20saya%20mau%20pesan%20produk%20Meja%20Kerja%20Eksekutif.%20Boleh%20minta%20informasi%20lebih%20lanjut%3F"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#e9c2a9]/20 text-[#6b4f3b] py-4 rounded-xl hover:bg-primary-stitch hover:text-white transition-all duration-300 group/btn active:scale-[0.98]"
              >
                <MessageCircle className="w-4 h-4" />
                <span className="font-label-caps text-xs tracking-widest uppercase">Pesan via WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
