'use client';

import { isFirebaseConfigured } from '../lib/firebase/firebase';

export default function FirebaseStatus() {
  return (
    <div className="fixed bottom-4 right-4 bg-white p-4 rounded-lg shadow-lg border text-xs">
      <h3 className="font-semibold mb-2">Firebase Status</h3>
      <div className="space-y-1">
        <div>Configured: {isFirebaseConfigured ? '✅ Yes' : '❌ No'}</div>
        <div>API Key: {process.env.NEXT_PUBLIC_FIREBASE_API_KEY ? '✅ Set' : '❌ Missing'}</div>
        <div>Auth Domain: {process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN ? '✅ Set' : '❌ Missing'}</div>
        <div>Project ID: {process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID ? '✅ Set' : '❌ Missing'}</div>
      </div>
    </div>
  );
} 