import { doc, onSnapshot, getDoc } from "firebase/firestore";
import { db } from "@/config/firebase";
import { SiteInformation } from "@/types/firebase";

const SITE_INFO_DOC_ID = "contact";

export const getSiteInfoRealtime = (
  callback: (data: SiteInformation | null) => void,
  onError?: (error: Error) => void
) => {
  if (!db) {
    if (onError) onError(new Error("Firebase is not initialized."));
    return () => {};
  }

  const docRef = doc(db, "site_information", SITE_INFO_DOC_ID);

  return onSnapshot(
    docRef,
    (snapshot) => {
      if (snapshot.exists()) {
        callback(snapshot.data() as SiteInformation);
      } else {
        callback(null);
      }
    },
    (error) => {
      console.error("Error fetching site info:", error);
      if (onError) onError(error);
    }
  );
};
