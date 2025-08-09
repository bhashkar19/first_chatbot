import { db } from './firebase';
import { 
  collection, 
  addDoc, 
  query, 
  where, 
  getDocs, 
  deleteDoc, 
  doc, 
  orderBy, 
  limit 
} from 'firebase/firestore';
import { GeneratedImage } from '../types';

const IMAGES_COLLECTION = 'userImages';

export interface UserImage extends GeneratedImage {
  userId: string;
  createdAt: Date;
}

export const saveUserImage = async (userId: string, image: GeneratedImage): Promise<string> => {
  if (!db) throw new Error('Firestore is not initialized');
  try {
    const userImage: Omit<UserImage, 'id'> = {
      ...image,
      userId,
      createdAt: new Date(),
    };

    const docRef = await addDoc(collection(db, IMAGES_COLLECTION), userImage);
    return docRef.id;
  } catch (error) {
    console.error('Error saving user image:', error);
    throw new Error('Failed to save image');
  }
};

export const getUserImages = async (userId: string, limitCount: number = 50): Promise<UserImage[]> => {
  if (!db) throw new Error('Firestore is not initialized');
  try {
    const q = query(
      collection(db, IMAGES_COLLECTION),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc'),
      limit(limitCount)
    );

    const querySnapshot = await getDocs(q);
    const images: UserImage[] = [];

    querySnapshot.forEach((doc) => {
      const data = doc.data();
      let createdAtDate = new Date(0);
      let timestamp = "";
      if (data.createdAt && typeof data.createdAt.toDate === "function") {
        createdAtDate = data.createdAt.toDate();
        timestamp = createdAtDate.toISOString();
      } else {
        console.warn(`Image doc ${doc.id} missing or invalid createdAt, using fallback.`);
      }
      if (!data.imageUrl || !data.prompt) {
        console.warn(`Image doc ${doc.id} missing required fields, skipping.`);
        return;
      }
      images.push({
        id: doc.id,
        ...data,
        createdAt: createdAtDate,
        timestamp,
      } as UserImage);
    });

    return images;
  } catch (error) {
    console.error('Error fetching user images:', error);
    throw new Error('Failed to fetch images');
  }
};

export const deleteUserImage = async (imageId: string): Promise<void> => {
  if (!db) throw new Error('Firestore is not initialized');
  try {
    await deleteDoc(doc(db, IMAGES_COLLECTION, imageId));
  } catch (error) {
    console.error('Error deleting user image:', error);
    throw new Error('Failed to delete image');
  }
};

export const getUserImageCount = async (userId: string): Promise<number> => {
  if (!db) throw new Error('Firestore is not initialized');
  try {
    const q = query(
      collection(db, IMAGES_COLLECTION),
      where('userId', '==', userId)
    );

    const querySnapshot = await getDocs(q);
    return querySnapshot.size;
  } catch (error) {
    console.error('Error getting user image count:', error);
    return 0;
  }
}; 