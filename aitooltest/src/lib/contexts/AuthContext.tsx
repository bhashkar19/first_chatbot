"use client";

import React, { createContext, useEffect, useState } from "react";
import { signInWithPopup, GoogleAuthProvider, signOut as firebaseSignOut, Auth, User } from "firebase/auth";
import { auth, isFirebaseConfigured, db } from "../firebase/firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  signInLoading: boolean;
  signInWithGoogle: () => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
  signInLoading: false,
  signInWithGoogle: async () => {},
  signOut: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [signInLoading, setSignInLoading] = useState(false);

  // Helper to create user doc if not exists
  async function createUserIfNotExists(user: User) {
    if (!db) {
      console.error("Firestore is not configured");
      return;
    }
    const userRef = doc(db, "users", user.uid);
    const userSnap = await getDoc(userRef);
    if (!userSnap.exists()) {
      await setDoc(userRef, {
        email: user.email,
        displayName: user.displayName,
        photoURL: user.photoURL || null,
        credits: {
          imageGeneration: 5,
          chatMessages: 5,
          voiceTranscription: 5,
        },
        createdAt: new Date(),
      });
    }
  }

  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setLoading(false);
      return;
    }

    const unsubscribe = auth.onAuthStateChanged((user: User | null) => {
      setUser(user);
      setLoading(false);
      if (user) {
        createUserIfNotExists(user);
      }
    });

    return () => unsubscribe();
  }, []);

  const signInWithGoogle = async () => {
    console.log("signInWithGoogle called");
    console.log("isFirebaseConfigured:", isFirebaseConfigured);
    console.log("auth:", auth);
    
    if (!isFirebaseConfigured || !auth) {
      console.error("Firebase is not configured");
      alert("Firebase is not configured. Please check your environment variables.");
      return;
    }

    setSignInLoading(true);
    const provider = new GoogleAuthProvider();
    
    // Add additional scopes to ensure we get profile information
    provider.addScope('profile');
    provider.addScope('email');
    
    try {
      console.log("Attempting to sign in with Google...");
      const result = await signInWithPopup(auth, provider);
      console.log("Sign in successful:", result);
      console.log("User data after sign in:", {
        displayName: result.user.displayName,
        email: result.user.email,
        photoURL: result.user.photoURL,
        uid: result.user.uid
      });
      // Create user doc if not exists
      await createUserIfNotExists(result.user);
    } catch (error) {
      console.error("Error signing in with Google", error);
      alert(`Sign in failed: ${error instanceof Error ? error.message : 'Unknown error'}`);
    } finally {
      setSignInLoading(false);
    }
  };

  const signOutUser = async () => {
    if (!isFirebaseConfigured || !auth) {
      console.error("Firebase is not configured");
      return;
    }

    try {
      await firebaseSignOut(auth);
    } catch (error) {
      console.error("Error signing out", error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, signInLoading, signInWithGoogle, signOut: signOutUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export { AuthContext };
