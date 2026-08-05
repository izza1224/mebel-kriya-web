import { ref, uploadBytes, getDownloadURL, deleteObject } from "firebase/storage";
import { storage } from "@/config/firebase";

export const uploadImage = async (file: File, path: string): Promise<string> => {
  if (!storage) throw new Error("Firebase not initialized");
  const storageRef = ref(storage, path);
  await uploadBytes(storageRef, file);
  return await getDownloadURL(storageRef);
};

export const deleteImage = async (path: string): Promise<void> => {
  if (!storage) throw new Error("Firebase not initialized");
  const storageRef = ref(storage, path);
  await deleteObject(storageRef);
};
