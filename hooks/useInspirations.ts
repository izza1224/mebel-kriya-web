"use client";

import { useState, useEffect } from "react";
import { Inspiration } from "@/types/firebase";
import { getInspirationsRealtime } from "@/services/firebase/inspirations";
import { INSPIRATION_GALLERY } from "@/data/inspiration-gallery"; // Fallback static data

export const useInspirations = () => {
  const [inspirations, setInspirations] = useState<Inspiration[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let unsubscribe = () => {};
    
    try {
      unsubscribe = getInspirationsRealtime(
        (data) => {
          // If Firestore returns empty (maybe not set up yet), we could fallback to static data 
          // or just show empty. Let's strictly use Firestore data, but if Firebase is not initialized
          // we use fallback data for now so the UI doesn't break before user adds config.
          setInspirations(data.length > 0 ? data : []);
          setLoading(false);
        },
        (err) => {
          console.error("useInspirations error:", err);
          setError(err);
          // Fallback to static data if Firebase is not configured yet
          if (err.message === "Firebase is not initialized.") {
            setInspirations(INSPIRATION_GALLERY.map((item, index) => ({
              id: item.id.toString(),
              title: item.title,
              category: item.category,
              image: item.imgUrl,
              order: index,
              isActive: true,
              createdAt: Date.now(),
              updatedAt: Date.now(),
            })));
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

  return { inspirations, loading, error };
};
