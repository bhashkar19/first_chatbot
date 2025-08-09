'use client';

import { useAuth } from '../lib/hooks/useAuth';
import { isFirebaseConfigured } from '../lib/firebase/firebase';
import { useState } from 'react';
import { Sparkles } from 'lucide-react';

export default function LoginPrompt() {
  const { signInWithGoogle, signInLoading } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [manualMode, setManualMode] = useState<'login' | 'register'>('login');
  const [manualLoading, setManualLoading] = useState(false);
  const [manualError, setManualError] = useState<string | null>(null);
  const [manualSuccess, setManualSuccess] = useState<string | null>(null);

  async function handleManualSubmit(e: React.FormEvent) {
    e.preventDefault();
    setManualError(null);
    setManualSuccess(null);
    setManualLoading(true);
    try {
      if (isFirebaseConfigured) {
        const { getAuth, createUserWithEmailAndPassword, signInWithEmailAndPassword } = await import('firebase/auth');
        const auth = getAuth();
        if (manualMode === 'register') {
          await createUserWithEmailAndPassword(auth, email, password);
          setManualSuccess('Registration successful! You are now signed in.');
        } else {
          await signInWithEmailAndPassword(auth, email, password);
          setManualSuccess('Login successful!');
        }
      } else {
        // Fallback: store credentials in localStorage (for demo only, not secure)
        const key = `manualUser_${email}`;
        if (manualMode === 'register') {
          if (localStorage.getItem(key)) throw new Error('User already exists');
          localStorage.setItem(key, JSON.stringify({ email, password }));
          setManualSuccess('Registration successful! You can now log in.');
        } else {
          const user = localStorage.getItem(key);
          if (!user) throw new Error('User not found');
          const { password: storedPassword } = JSON.parse(user);
          if (storedPassword !== password) throw new Error('Incorrect password');
          setManualSuccess('Login successful!');
        }
      }
    } catch (err: any) {
      setManualError(err.message || 'An error occurred');
    } finally {
      setManualLoading(false);
    }
  }

  if (!isFirebaseConfigured) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md w-full text-center">
          <div className="mb-6">
            <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-2">
              Elara
            </h1>
            <p className="text-gray-600">
              Firebase configuration required for authentication
            </p>
          </div>

          <div className="space-y-4">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <h3 className="font-semibold text-yellow-800 mb-2">Setup Required</h3>
              <p className="text-sm text-yellow-700 mb-3">
                To enable user authentication and cloud storage, you need to configure Firebase.
              </p>
              <a 
                href="/FIREBASE_SETUP.md" 
                className="text-sm text-blue-600 hover:text-blue-700 underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                View Setup Guide
              </a>
            </div>

            <div className="text-sm text-gray-500">
              <p>For now, you can use the app without authentication</p>
              <p>Images will be saved locally in your browser</p>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <h3 className="font-semibold text-gray-800 mb-3">Features available:</h3>
            <ul className="text-sm text-gray-600 space-y-2">
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Generate AI images with high quality
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Download images locally
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Advanced generation options
              </li>
              <li className="flex items-center gap-2">
                <svg className="w-4 h-4 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
                Cloud storage (requires Firebase setup)
              </li>
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-md w-full flex flex-col items-center border border-gray-100">
        {/* Logo/Icon */}
        <div className="flex items-center justify-center mb-4">
          <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-full p-3">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-1 tracking-tight">Elara</h1>
        <p className="text-gray-500 mb-6 text-base">Sign in or register to access all features</p>
        {/* Login/Register Toggle */}
        <div className="flex justify-center gap-2 text-base font-medium mb-4 w-full">
          <button
            className={`flex-1 py-2 rounded-lg transition-colors ${manualMode === 'login' ? 'bg-purple-600 text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            onClick={() => setManualMode('login')}
            disabled={manualMode === 'login'}
          >
            <span className="inline-flex items-center gap-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
              Login
            </span>
          </button>
          <button
            className={`flex-1 py-2 rounded-lg transition-colors ${manualMode === 'register' ? 'bg-purple-600 text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            onClick={() => setManualMode('register')}
            disabled={manualMode === 'register'}
          >
            <span className="inline-flex items-center gap-1">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg>
              Register
            </span>
          </button>
        </div>
        {/* Manual Form */}
        <form onSubmit={handleManualSubmit} className="space-y-4 w-full">
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base transition-all"
            required
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={e => setPassword(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 text-base transition-all"
            required
          />
          <button
            type="submit"
            className="w-full bg-purple-600 hover:bg-purple-700 text-white text-lg font-semibold px-4 py-3 rounded-lg transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            disabled={manualLoading}
          >
            {manualLoading ? (
              <span className="flex items-center gap-2"><div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div> {manualMode === 'login' ? 'Logging in...' : 'Registering...'}</span>
            ) : (
              <span className="flex items-center gap-2">{manualMode === 'login' ? 'Login' : 'Register'}</span>
            )}
          </button>
          {manualError && <div className="text-red-600 text-sm mt-1 text-center">{manualError}</div>}
          {manualSuccess && <div className="text-green-600 text-sm mt-1 text-center">{manualSuccess}</div>}
        </form>
        {/* Divider */}
        <div className="flex items-center my-6 w-full">
          <div className="flex-grow border-t border-gray-200"></div>
          <span className="mx-4 text-gray-400 text-sm font-medium">or</span>
          <div className="flex-grow border-t border-gray-200"></div>
        </div>
        {/* Google Sign In */}
        <div className="w-full">
          <button
            onClick={signInWithGoogle}
            disabled={signInLoading}
            className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 flex items-center justify-center gap-3 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-sm"
          >
            {signInLoading ? (
              <span className="flex items-center gap-2"><div className="animate-spin rounded-full h-5 w-5 border-b-2 border-gray-600"></div> Signing in...</span>
            ) : (
              <span className="flex items-center gap-2">
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Sign in with Google
              </span>
            )}
          </button>
        </div>
        {/* Info */}
        <div className="text-sm text-gray-400 mt-6 text-center">
          Your account is secure. We never share your data.
        </div>
      </div>
    </div>
  );
} 