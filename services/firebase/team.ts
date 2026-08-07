import {
  collection,
  doc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore";
import { db } from "@/config/firebase";
import { TeamMember } from "@/types/firebase";

const COLLECTION_NAME = "team";

export const getTeamMembers = async (): Promise<TeamMember[]> => {
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      orderBy("order", "asc")
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map((doc) => ({
      ...doc.data(),
      id: doc.id,
    })) as TeamMember[];
  } catch (error) {
    console.error("Error fetching team members: ", error);
    return [];
  }
};

export const addTeamMember = async (teamMember: Omit<TeamMember, "createdAt" | "updatedAt">): Promise<string> => {
  try {
    const newDocRef = doc(collection(db, COLLECTION_NAME), teamMember.id);
    const newTeamMember = {
      ...teamMember,
      createdAt: Date.now(),
      updatedAt: Date.now(),
    };
    await setDoc(newDocRef, newTeamMember);
    return newDocRef.id;
  } catch (error) {
    console.error("Error adding team member: ", error);
    throw error;
  }
};

export const updateTeamMember = async (id: string, data: Partial<Omit<TeamMember, "id" | "createdAt" | "updatedAt">>): Promise<void> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    await updateDoc(docRef, {
      ...data,
      updatedAt: Date.now(),
    });
  } catch (error) {
    console.error("Error updating team member: ", error);
    throw error;
  }
};

export const deleteTeamMember = async (id: string): Promise<void> => {
  try {
    const docRef = doc(db, COLLECTION_NAME, id);
    await deleteDoc(docRef);
  } catch (error) {
    console.error("Error deleting team member: ", error);
    throw error;
  }
};
