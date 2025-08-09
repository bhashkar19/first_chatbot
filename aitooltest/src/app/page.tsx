'use client';

import Link from "next/link";
import { useAuth } from "../lib/hooks/useAuth";
import { useUserStats } from "../lib/hooks/useUserStats";
import { isFirebaseConfigured } from "../lib/firebase/firebase";
import LoginPrompt from "../components/LoginPrompt";

export default function Home() {
  const { user, loading } = useAuth();
  const { stats, loading: statsLoading } = useUserStats();

  // Show loading state while checking authentication
  if (loading) {
  return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  // Show login prompt if Firebase is configured but user is not authenticated
  // REMOVED: No longer forcing login for the entire website

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header with User Info */}
        <div className="flex items-center justify-between mb-12">
          {/* Removed Elara branding and subtitle */}
        </div>

        {/* Welcome Message */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-semibold text-gray-800 mb-2">
            {user ? `Welcome back, ${user.displayName?.split(' ')[0]}! 👋` : 'Welcome to Elara! ✨'}
          </h2>
          <p className="text-lg text-gray-600">
            {user ? 'Choose an Elara app to get started' : 'Explore our creative tools - sign in to start creating'}
          </p>
        </div>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-gray-100">
            <div className="text-center mb-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Elara Chat</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              An intelligent conversational app powered by AI models, featuring real-time responses
              and seamless integration with Next.js and various AI providers.
            </p>
            <div className="text-xs text-gray-500">
              <span className="bg-gray-100 px-2 py-1 rounded">Coming Soon</span>
            </div>
          </div>

          <Link href="/image-generation" className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-gray-100 group">
            <div className="text-center mb-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3 group-hover:bg-purple-200 transition-colors">
                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800 group-hover:text-purple-600 transition-colors">
                Elara Image Generator
              </h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Create stunning images from text prompts using AI, powered by the Replicate API and Next.js.
            </p>
            <div className="text-xs text-green-600 font-medium">
              <span className="bg-green-100 px-2 py-1 rounded">Available</span>
            </div>
            {!user && (
              <div className="mt-3 p-2 bg-blue-50 border border-blue-200 rounded text-xs text-blue-700">
                🔐 Sign in required to use
              </div>
            )}
          </Link>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-gray-100">
            <div className="text-center mb-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Social Media App</h3>
            </div>
            <p className="text-sm text-gray-600 mb-4">
            A feature-rich social platform with user profiles, posts, and interactions using
            Firebase and Next.js.
          </p>
            <div className="text-xs text-gray-500">
              <span className="bg-gray-100 px-2 py-1 rounded">Coming Soon</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow border border-gray-100">
            <div className="text-center mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              </div>
              <h3 className="text-xl font-semibold text-gray-800">Voice Notes App</h3>
        </div>
            <p className="text-sm text-gray-600 mb-4">
            A voice-based note-taking app with real-time transcription using Deepgram API, 
            Firebase integration for storage, and a clean, simple interface built with Next.js.
          </p>
            <div className="text-xs text-gray-500">
              <span className="bg-gray-100 px-2 py-1 rounded">Coming Soon</span>
            </div>
          </div>
        </div>

        {/* User Stats */}
        {user && (
          <div className="mt-16 bg-white rounded-xl shadow-lg p-6 border border-gray-100">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Your Activity</h3>
            {statsLoading ? (
              <div className="flex justify-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{stats.imagesGenerated}</div>
                  <div className="text-sm text-gray-600">Images Generated</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{stats.chatSessions}</div>
                  <div className="text-sm text-gray-600">Chat Sessions</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">{stats.voiceNotes}</div>
                  <div className="text-sm text-gray-600">Voice Notes</div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* Guest User Info */}
        {!user && (
          <div className="mt-16 bg-gradient-to-r from-purple-50 to-blue-50 rounded-xl p-6 border border-purple-200">
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">Ready to start creating?</h3>
              <p className="text-gray-600 mb-4">
                Sign in to access your credits and start generating images, chatting with AI, and more
              </p>
              <button
                onClick={() => window.location.href = '/login'}
                className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors font-medium"
              >
                Sign In to Start Creating
              </button>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
