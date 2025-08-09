import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import { isFirebaseConfigured } from '../firebase/firebase';
import { db } from '../firebase/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

interface UserCredits {
  imageGeneration: number;
  chatMessages: number;
  voiceTranscription: number;
}

export function useCredits() {
  const { user } = useAuth();
  const [credits, setCredits] = useState<UserCredits>({
    imageGeneration: 0,
    chatMessages: 0,
    voiceTranscription: 0,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      setCredits({ imageGeneration: 0, chatMessages: 0, voiceTranscription: 0 });
      return;
    }

    const loadCredits = async () => {
      setLoading(true);
      try {
        if (isFirebaseConfigured && db && user) {
          const creditsRef = doc(db, 'userCredits', user.uid);
          const creditsSnap = await getDoc(creditsRef);
          if (creditsSnap.exists()) {
            setCredits(creditsSnap.data() as UserCredits);
          } else {
            // Default credits for new users
            const defaultCredits = {
              imageGeneration: 5, // 5 free credits for new users
              chatMessages: 50,
              voiceTranscription: 30,
            };
            await setDoc(creditsRef, defaultCredits);
            setCredits(defaultCredits);
          }
        }
      } catch (error) {
        console.error('Error loading credits:', error);
      } finally {
        setLoading(false);
      }
    };

    loadCredits();
  }, [user]);

  const useCredits = (type: keyof UserCredits, amount: number = 1) => {
    if (!user || !isFirebaseConfigured || !db) return false;

    setCredits(prev => {
      const newCredits = { ...prev };
      if (newCredits[type] >= amount) {
        newCredits[type] -= amount;
        // Save to Firestore
        if (!db) return prev;
        const creditsRef = doc(db, 'userCredits', user.uid);
        setDoc(creditsRef, newCredits, { merge: true });
        return newCredits;
      }
      return prev; // Not enough credits
    });
    return credits[type] >= amount;
  };

  const addCredits = (type: keyof UserCredits, amount: number) => {
    if (!user || !isFirebaseConfigured || !db) return;
    setCredits(prev => {
      const newCredits = { ...prev };
      newCredits[type] += amount;
      // Save to Firestore
      if (!db) return prev;
      const creditsRef = doc(db, 'userCredits', user.uid);
      setDoc(creditsRef, newCredits, { merge: true });
      return newCredits;
    });
  };

  return { credits, loading, useCredits, addCredits };
} 