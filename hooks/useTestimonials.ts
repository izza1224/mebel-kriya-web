"use client";

import { useState, useEffect } from "react";
import { Testimonial } from "@/types/firebase";
import { getTestimonialsRealtime } from "@/services/firebase/testimonials";

const FALLBACK_TESTIMONIALS: Partial<Testimonial>[] = [
  {
    id: "1",
    name: "Elena & Marc Sterling",
    city: "London",
    rating: 5,
    review: "Mebel Kriya tidak hanya membuatkan kami meja makan; mereka menciptakan jantung hunian kami. Kualitas kriyanya sangat berbeda dari apa pun yang pernah kami lihat di ritel modern.",
    verified: true,
    isPublished: true,
    order: 1,
  },
  {
    id: "2",
    name: "Budi Santoso",
    city: "Jakarta",
    rating: 5,
    review: "Pengerjaan sangat rapi dan presisi. Material kayu jati yang digunakan benar-benar berkualitas tinggi. Pelayanan ramah dan sangat komunikatif selama proses pembuatan.",
    verified: true,
    isPublished: true,
    order: 2,
  },
  {
    id: "3",
    name: "Sarah Wijaya",
    city: "Bandung",
    rating: 5,
    review: "Sangat puas dengan custom lemari pakaian dari Mebel Kriya. Desainnya elegan dan ukurannya pas dengan ruangan saya. Harganya sangat sepadan dengan hasil yang didapatkan.",
    verified: true,
    isPublished: true,
    order: 3,
  },
  {
    id: "4",
    name: "David Chen",
    city: "Surabaya",
    rating: 5,
    review: "Kursi lounge yang saya pesan luar biasa nyaman. Detail ukirannya halus dan finishingnya sempurna. Sangat direkomendasikan untuk Anda yang mencari furniture premium.",
    verified: true,
    isPublished: true,
    order: 4,
  },
];

export const useTestimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let unsubscribe = () => {};
    
    try {
      unsubscribe = getTestimonialsRealtime(
        (data) => {
          // Hanya ambil yang isPublished = true dan diurutkan sesuai order dari Firestore
          const publishedData = data.filter((item) => item.isPublished);
          
          // Jika belum ada data sama sekali di Firestore, gunakan fallback untuk preview desain
          if (publishedData.length === 0 && data.length === 0) {
            setTestimonials(FALLBACK_TESTIMONIALS.map((item, index) => ({
              ...item,
              id: item.id || index.toString(),
              createdAt: Date.now(),
              updatedAt: Date.now(),
            } as Testimonial)));
          } else {
            setTestimonials(publishedData);
          }
          setLoading(false);
        },
        (err) => {
          console.error("useTestimonials error:", err);
          setError(err);
          // Fallback to static data if Firebase is not configured yet
          if (err.message === "Firebase is not initialized.") {
            setTestimonials(FALLBACK_TESTIMONIALS.map((item, index) => ({
              ...item,
              id: item.id || index.toString(),
              createdAt: Date.now(),
              updatedAt: Date.now(),
            } as Testimonial)));
          }
          setLoading(false);
        }
      );
    } catch (err: any) {
      setError(err);
      setLoading(false);
    }

    return () => unsubscribe();
  }, []);

  return { testimonials, loading, error };
};
