export interface Inspiration {
  id: string;
  title: string;
  category: string;
  image: string; // URL from Firebase Storage
  order: number;
  isActive: boolean;
  createdAt: number; // Timestamp
  updatedAt: number; // Timestamp
}

export interface SiteInformation {
  operationalHours: {
    senin: string;
    selasa: string;
    rabu: string;
    kamis: string;
    jumat: string;
    sabtu: string;
    minggu: string;
  };
  location: string;
  whatsapp: string; // ex: 6281234567890
  email: string;
  instagram: string; // URL
  tiktok: string; // URL
  googleMapsEmbed: string; // Iframe HTML
  googleMapsLink: string; // URL
  updatedAt: number; // Timestamp
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  photo?: string;
  rating: number; // 1-5
  review: string;
  verified: boolean;
  order: number;
  isPublished: boolean;
  createdAt: number;
  updatedAt: number;
}

export interface Product {
  id: string; // Document ID / Slug
  name: string;
  category: string;
  subcategory: string;
  series?: string;
  description: string;
  price?: string; // Optional price input
  images: {
    main: { url: string; alt: string };
    gallery: { url: string; alt: string }[];
  };
  specs: { icon: string; label: string; value: string }[];
  features: { title: string; content: string[] }[];
  isFeatured: boolean;
  isPublished: boolean;
  order: number;
  createdAt: number;
  updatedAt: number;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  imageUrl: string;
  altText: string;
  order: number;
  isActive: boolean;
  createdAt: number;
  updatedAt: number;
}
