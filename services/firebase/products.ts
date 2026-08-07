import {
  collection,
  doc,
  getDocs,
  getDoc,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  where,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/config/firebase";
import { Product } from "@/types/firebase";

const COLLECTION_NAME = "products";

export const getProducts = async (): Promise<Product[]> => {
  try {
    const q = query(collection(db, COLLECTION_NAME), orderBy("order", "asc"));
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Product[];
  } catch (error) {
    console.error("Error fetching products:", error);
    throw error;
  }
};

export const getProductById = async (id: string): Promise<Product | null> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    const snapshot = await getDoc(docRef);
    if (snapshot.exists()) {
      return {
        id: snapshot.id,
        ...snapshot.data(),
      } as Product;
    }
    return null;
  } catch (error) {
    console.error(`Error fetching product ${id}:`, error);
    throw error;
  }
};

export const getFeaturedProducts = async (): Promise<Product[]> => {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      where("isFeatured", "==", true),
      where("isPublished", "==", true)
    );
    const snapshot = await getDocs(q);
    const products = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    })) as Product[];
    
    // Sort manually in client to avoid requiring Firebase Composite Index
    return products.sort((a, b) => (a.order || 0) - (b.order || 0));
  } catch (error) {
    console.error("Error fetching featured products:", error);
    throw error;
  }
};

export const getRelatedProducts = async (category: string, currentId: string, limitCount = 3): Promise<Product[]> => {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      where("category", "==", category),
      where("isPublished", "==", true)
    );
    const snapshot = await getDocs(q);
    const products = snapshot.docs
      .map((doc) => ({ id: doc.id, ...doc.data() }) as Product)
      .filter((p) => p.id !== currentId); // exclude current product
      
    // Return a random selection or just the first few
    return products.slice(0, limitCount);
  } catch (error) {
    console.error("Error fetching related products:", error);
    return []; // Return empty array on error so UI doesn't break
  }
};

export const addProduct = async (productData: Omit<Product, "id" | "createdAt" | "updatedAt"> & { id: string }) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, productData.id);
    const newProduct = {
      ...productData,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    await setDoc(docRef, newProduct);
    return newProduct;
  } catch (error) {
    console.error("Error adding product:", error);
    throw error;
  }
};

export const updateProduct = async (id: string, updates: Partial<Product>) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(docRef, {
      ...updates,
      updatedAt: Date.now(),
    });
  } catch (error) {
    console.error("Error updating product:", error);
    throw error;
  }
};

export const deleteProduct = async (id: string) => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error("Error deleting product:", error);
    throw error;
  }
};
