'use client';

import { useAuth } from '../../lib/hooks/useAuth';
import { isFirebaseConfigured } from '../../lib/firebase/firebase';
import LoginPrompt from '../../components/LoginPrompt';
import FirebaseStatus from '../../components/FirebaseStatus';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';

export default function LoginPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  // If user is already logged in, redirect to last page or home
  if (user) {
    // Get redirect param or fallback to '/'
    const redirectTo = searchParams.get('redirect') || '/';
    if (typeof window !== 'undefined') {
      router.replace(redirectTo);
    }
    return null;
  }

  // If Firebase is not configured, show fallback
  if (!isFirebaseConfigured) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center max-w-md mx-auto p-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Sign In</h1>
          <p className="text-gray-600 mb-6">
            Firebase is not configured. You can still use the platform as a guest, but your data won't be saved.
          </p>
          <Link 
            href="/" 
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Continue as Guest
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
      <div className="w-full max-w-xl flex flex-col items-center justify-center">
        <div className="bg-white rounded-2xl shadow-2xl p-12 w-full flex flex-col items-center border border-gray-100">
          <LoginPrompt />
        </div>
      </div>
      <FirebaseStatus />
    </div>
  );
} 