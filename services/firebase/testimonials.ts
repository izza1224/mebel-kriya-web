import { collection, query, orderBy, onSnapshot, getDocs } from "firebase/firestore";
import { db } from "@/config/firebase";
import { Testimonial } from "@/types/firebase";

export const getTestimonialsRealtime = (
  onData: (data: Testimonial[]) => void,
  onError: (error: Error) => void
) => {
  if (!db) {
    onError(new Error("Firebase is not initialized."));
    return () => {};
  }

  try {
    const q = query(
      collection(db, "testimonials"),
      orderBy("order", "asc")
    );

    const unsubscribe = onSnapshot(
      q,
      (querySnapshot) => {
        const testimonials: Testimonial[] = [];
        querySnapshot.forEach((doc) => {
          testimonials.push({ id: doc.id, ...doc.data() } as Testimonial);
        });
        onData(testimonials);
      },
      (error) => {
        console.error("Error fetching testimonials realtime:", error);
        onError(error);
      }
    );

    return unsubscribe;
  } catch (error: any) {
    console.error("Error setting up testimonials realtime listener:", error);
    onError(error);
    return () => {};
  }
};

export const getTestimonials = async (): Promise<Testimonial[]> => {
  if (!db) {
    throw new Error("Firebase is not initialized.");
  }

  try {
    const q = query(
      collection(db, "testimonials"),
      orderBy("order", "asc")
    );
    const querySnapshot = await getDocs(q);
    const testimonials: Testimonial[] = [];
    querySnapshot.forEach((doc) => {
      testimonials.push({ id: doc.id, ...doc.data() } as Testimonial);
    });
    return testimonials;
  } catch (error: any) {
    console.error("Error fetching testimonials:", error);
    throw error;
  }
};
