export type GalleryCategory = "Semua Proyek" | "Ruang Tamu" | "Kamar Tidur" | "Ruang Makan" | "Ruang Kerja";

export interface GalleryItem {
  id: string;
  category: GalleryCategory;
  imageUrl: string;
  altText: string;
  label: string; // e.g., "Proyek Selesai", "Inspirasi Interior"
  title: string;
  description: string;
}

export interface GalleryData {
  categories: GalleryCategory[];
  items: GalleryItem[];
}
