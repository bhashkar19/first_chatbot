'use client';

import { useState } from 'react';
import { useAuth } from '../../lib/hooks/useAuth';
import { useCredits } from '../../lib/hooks/useCredits';
import Link from 'next/link';
import { deleteUser } from 'firebase/auth';
import { db } from '../../lib/firebase/firebase';
import { doc, deleteDoc, collection, getDocs, query, where } from 'firebase/firestore';

export default function ProfilePage() {
  const { user, signOut } = useAuth();
  const { credits, addCredits } = useCredits();
  const [isEditing, setIsEditing] = useState(false);
  const [displayName, setDisplayName] = useState(user?.displayName || '');
  const [isLoading, setIsLoading] = useState(false);

  // Show loading state while checking authentication
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">Please sign in to access your profile</h2>
          <Link 
            href="/login" 
            className="bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    );
  }

  const handleUpdateProfile = async () => {
    setIsLoading(true);
    try {
      // TODO: Update user profile in Firebase
      // For now, just simulate the update
      await new Promise(resolve => setTimeout(resolve, 1000));
      setIsEditing(false);
    } catch (error) {
      console.error('Error updating profile:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handlePurchaseCredits = (amount: number, price: number) => {
    // TODO: Integrate with payment gateway
    alert(`Redirecting to payment gateway for ${amount} credits ($${price})`);
  };

  const handleDeleteAccount = async () => {
    if (!user) return;
    if (!window.confirm('Are you sure you want to delete your account? This action cannot be undone.')) return;
    setIsLoading(true);
    try {
      // Delete user credits
      await deleteDoc(doc(db!, 'userCredits', user.uid));
      // Delete all user images
      const imagesQuery = query(collection(db!, 'userImages'), where('userId', '==', user.uid));
      const imagesSnapshot = await getDocs(imagesQuery);
      const deletePromises = imagesSnapshot.docs.map((imgDoc) => deleteDoc(imgDoc.ref));
      await Promise.all(deletePromises);
      // Delete user from Auth
      await deleteUser(user);
      // Sign out and redirect
      await signOut();
      window.location.href = '/';
    } catch (error: any) {
      if (error.code === 'auth/requires-recent-login') {
        alert('For security reasons, please sign in again to delete your account.');
        await signOut();
        window.location.href = '/login';
      } else {
        alert('Failed to delete account: ' + (error instanceof Error ? error.message : 'Unknown error'));
        await signOut();
        window.location.href = '/';
      }
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Link 
            href="/" 
            className="text-purple-600 hover:text-purple-700 inline-flex items-center"
          >
            <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Platform
          </Link>

        </div>

        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl font-bold text-gray-800 mb-8 text-center">Your Profile</h1>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Information */}
            <div className="lg:col-span-2 space-y-6">
              {/* Account Information */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">Account Information</h2>
                
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    {user.photoURL ? (
                      <img 
                        src={user.photoURL} 
                        alt="Profile" 
                        className="w-16 h-16 rounded-full"
                      />
                    ) : (
                      <span className="w-16 h-16 rounded-full bg-purple-200 flex items-center justify-center text-2xl font-bold text-purple-700">
                        {(user.displayName?.[0] || user.email?.[0] || 'U').toUpperCase()}
                      </span>
                    )}
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">{user.displayName}</h3>
                      <p className="text-gray-600">{user.email}</p>
                    </div>
                  </div>

                  <div className="border-t pt-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Display Name
                        </label>
                        {isEditing ? (
                          <input
                            type="text"
                            value={displayName}
                            onChange={(e) => setDisplayName(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        ) : (
                          <p className="text-gray-900">{user.displayName || 'Not set'}</p>
                        )}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email
                        </label>
                        <p className="text-gray-900">{user.email}</p>
                      </div>
                    </div>

                    <div className="mt-4 flex gap-3">
                      {isEditing ? (
                        <>
                          <button
                            onClick={handleUpdateProfile}
                            disabled={isLoading}
                            className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors disabled:opacity-50"
                          >
                            {isLoading ? 'Saving...' : 'Save Changes'}
                          </button>
                          <button
                            onClick={() => {
                              setIsEditing(false);
                              setDisplayName(user.displayName || '');
                            }}
                            className="text-gray-600 hover:text-gray-800 px-4 py-2 rounded-lg border transition-colors"
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => setIsEditing(true)}
                          className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg transition-colors"
                        >
                          Edit Profile
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Security Settings */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h2 className="text-2xl font-semibold text-gray-800 mb-6">Security</h2>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="font-medium text-gray-900">Password</h3>
                      <p className="text-sm text-gray-600">Last changed: Never</p>
                    </div>
                    <button className="text-purple-600 hover:text-purple-700 font-medium">
                      Reset Password
                    </button>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="font-medium text-gray-900">Two-Factor Authentication</h3>
                      <p className="text-sm text-gray-600">Add an extra layer of security</p>
                    </div>
                    <button className="text-purple-600 hover:text-purple-700 font-medium">
                      Enable 2FA
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Credits and Payment */}
            <div className="space-y-6">
              {/* Current Credits */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Your Credits</h2>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Image Generation</span>
                    <span className="font-semibold text-purple-600">{credits.imageGeneration}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Chat Messages</span>
                    <span className="font-semibold text-blue-600">{credits.chatMessages}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Voice Transcription</span>
                    <span className="font-semibold text-green-600">{credits.voiceTranscription}</span>
                  </div>
                </div>

                <button className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-colors">
                  Buy More Credits
                </button>
                <button
                  className="w-full mt-4 bg-red-500 hover:bg-red-600 text-white py-2 rounded-lg transition-colors"
                  onClick={handleDeleteAccount}
                  disabled={isLoading}
                >
                  {isLoading ? 'Deleting Account...' : 'Delete Account'}
                </button>
              </div>

              {/* Credit Packages */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Credit Packages</h2>
                
                <div className="space-y-3">
                  <div className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium">Starter Pack</h3>
                      <span className="text-lg font-bold text-purple-600">$9.99</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">50 image generations + 100 chat messages</p>
                    <button 
                      onClick={() => handlePurchaseCredits(50, 9.99)}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-colors text-sm"
                    >
                      Purchase
                    </button>
                  </div>

                  <div className="p-4 border border-gray-200 rounded-lg hover:border-purple-300 transition-colors">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium">Pro Pack</h3>
                      <span className="text-lg font-bold text-purple-600">$19.99</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">150 image generations + 300 chat messages</p>
                    <button 
                      onClick={() => handlePurchaseCredits(150, 19.99)}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-colors text-sm"
                    >
                      Purchase
                    </button>
                  </div>

                  <div className="p-4 border border-purple-300 rounded-lg bg-purple-50">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium">Unlimited</h3>
                      <span className="text-lg font-bold text-purple-600">$49.99</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">Unlimited access for 30 days</p>
                    <button 
                      onClick={() => handlePurchaseCredits(999999, 49.99)}
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white py-2 rounded-lg transition-colors text-sm"
                    >
                      Purchase
                    </button>
                  </div>
                </div>
              </div>

              {/* Usage Statistics */}
              <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
                <h2 className="text-2xl font-semibold text-gray-800 mb-4">Usage Statistics</h2>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Images Generated</span>
                    <span className="font-semibold">0</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Chat Sessions</span>
                    <span className="font-semibold">0</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">Voice Notes</span>
                    <span className="font-semibold">0</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 