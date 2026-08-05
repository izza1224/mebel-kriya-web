import { collection, doc, onSnapshot, query, orderBy, where, getDocs, getDoc } from "firebase/firestore";
import { db } from "@/config/firebase";
import { Inspiration } from "@/types/firebase";

export const getInspirationsRealtime = (
  callback: (data: Inspiration[]) => void,
  onError?: (error: Error) => void
) => {
  if (!db) {
    if (onError) onError(new Error("Firebase is not initialized."));
    return () => {};
  }

  const q = query(
    collection(db, "inspirations"),
    where("isActive", "==", true),
    orderBy("order", "asc")
  );

  return onSnapshot(
    q,
    (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Inspiration[];
      callback(data);
    },
    (error) => {
      console.error("Error fetching inspirations:", error);
      if (onError) onError(error);
    }
  );
};
