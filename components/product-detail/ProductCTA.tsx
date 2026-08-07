import { MessageCircle, Truck, Lock } from "lucide-react";
import { formatPrice } from "@/lib/utils";

export default function ProductCTA({ productName, price }: { productName?: string, price?: string }) {
  const message = productName 
    ? price 
      ? `Halo Mebel Kriya, saya mau pesan produk *${productName}*. Boleh minta informasi lebih lanjut?`
      : `Halo Mebel Kriya, saya tertarik dan ingin menanyakan harga untuk produk *${productName}*. Boleh minta informasi lebih lanjut?`
    : `Halo Mebel Kriya, saya ingin menanyakan informasi tentang produk Anda.`;
    
  return (
    <div className="pt-6 space-y-4">
      {price && (
        <div className="mb-4">
          <p className="text-sm font-label-caps tracking-widest text-on-surface-variant uppercase mb-1">Harga</p>
          <p className="text-3xl font-display-lg text-primary-stitch">{formatPrice(price)}</p>
        </div>
      )}
      <a 
        href={`https://wa.me/6289525853690?text=${encodeURIComponent(message)}`}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full bg-primary-stitch text-white py-6 rounded-lg font-label-caps text-xs uppercase tracking-[0.2em] hover:bg-[#4f3a04] transition-all duration-300 flex items-center justify-center group shadow-xl"
      >
        <MessageCircle className="mr-3 transition-transform group-hover:translate-x-1 w-5 h-5" />
        {price ? "Pesan via WhatsApp" : "Tanya via WhatsApp"}
      </a>
      
      <div className="flex items-center justify-center space-x-6 pt-2">
        <div className="flex items-center space-y-1">
          <Truck className="w-4 h-4 text-[#cfc5b9] mr-2" />
          <span className="text-xs text-on-surface-variant">Pengiriman Global White-Glove</span>
        </div>
        <div className="flex items-center space-y-1">
          <Lock className="w-4 h-4 text-[#cfc5b9] mr-2" />
          <span className="text-xs text-on-surface-variant">Inkuiri Aman</span>
        </div>
      </div>
    </div>
  );
}
