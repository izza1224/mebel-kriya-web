import { doc, getDoc, setDoc, updateDoc, deleteDoc, collection, addDoc } from "firebase/firestore";
import { db } from "@/config/firebase";

export const getDocument = async (collectionName: string, id: string) => {
  if (!db) throw new Error("Firebase not initialized");
  const docRef = doc(db, collectionName, id);
  const docSnap = await getDoc(docRef);
  return docSnap.exists() ? { id: docSnap.id, ...docSnap.data() } : null;
};

export const createDocument = async (collectionName: string, data: any) => {
  if (!db) throw new Error("Firebase not initialized");
  const docRef = await addDoc(collection(db, collectionName), data);
  return docRef.id;
};

export const updateDocument = async (collectionName: string, id: string, data: any) => {
  if (!db) throw new Error("Firebase not initialized");
  const docRef = doc(db, collectionName, id);
  await updateDoc(docRef, data);
};

export const deleteDocument = async (collectionName: string, id: string) => {
  if (!db) throw new Error("Firebase not initialized");
  const docRef = doc(db, collectionName, id);
  await deleteDoc(docRef);
};
