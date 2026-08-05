import ProdukPageClient from "@/components/features/produk/ProdukPageClient";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Produk",
  description: "Jelajahi koleksi furnitur buatan tangan kami yang eksklusif, di mana keahlian tradisional bertemu dengan kemewahan minimalis modern.",
};

export default function ProdukPage() {
  return <ProdukPageClient />;
}
