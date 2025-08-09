'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useAuth } from '../../lib/hooks/useAuth';
import { useCredits } from '../../lib/hooks/useCredits';
import ImageGenerationForm from '../../components/ImageGenerationForm';
import ImageDisplay from '../../components/ImageDisplay';
import ImageGallery from '../../components/ImageGallery';
import CreditsDisplay from '../../components/CreditsDisplay';
import { GeneratedImage } from '../../lib/types';
import { saveUserImage, getUserImages, deleteUserImage, UserImage } from '../../lib/firebase/imageUtils';
import { isFirebaseConfigured } from '../../lib/firebase/firebase';

export default function ImageGenerationPage() {
  const { user, loading } = useAuth();
  const { credits, useCredits: consumeCredits } = useCredits();
  const [generatedImages, setGeneratedImages] = useState<(UserImage | GeneratedImage)[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoadingImages, setIsLoadingImages] = useState(false);

  // Load user images from Firebase on mount and when user changes
  useEffect(() => {
    let didCancel = false;
    async function fetchImages() {
      setIsLoadingImages(true);
      setError(null);
      try {
        if (user && isFirebaseConfigured) {
          const images = await getUserImages(user.uid);
          if (!didCancel) setGeneratedImages(images);
        } else {
          setGeneratedImages([]);
        }
      } catch (err) {
        if (!didCancel) setError('Failed to load your images');
      } finally {
        if (!didCancel) setIsLoadingImages(false);
      }
    }
    fetchImages();
    return () => { didCancel = true; };
  }, [user]);

  const handleImageGeneration = async (prompt: string, options: any) => {
    // Check if user has enough credits
    if (credits.imageGeneration < 1) {
      setError('You need at least 1 credit to generate an image. Please purchase more credits.');
      return;
    }

    setIsLoading(true);
    setError(null);
    let newImage: GeneratedImage | null = null;
    try {
      const response = await fetch('/api/replicate/generate-image', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          prompt,
          ...options,
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to generate image');
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      if (!data.output || !data.output[0]) {
        throw new Error("No image URL received from API");
      }

      newImage = {
        id: Date.now().toString(),
        prompt,
        imageUrl: data.output[0],
        timestamp: new Date().toISOString(),
        options,
      };

      // Optimistically update UI
      setGeneratedImages(prev => [newImage!, ...prev]);

      // Use 1 credit for image generation
      try {
        consumeCredits('imageGeneration', 1);
      } catch (creditError) {
        setError('Failed to update credits.');
      }

      // Save to Firebase (user is guaranteed to be logged in at this point)
      if (user && isFirebaseConfigured) {
        try {
          const savedImageId = await saveUserImage(user.uid, newImage);
          // Update image with Firebase ID
          setGeneratedImages(prev => [{ ...newImage!, id: savedImageId }, ...prev.slice(1)]);
        } catch (saveError) {
          setError('Error saving to Firebase.');
        }
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteImage = async (imageId: string) => {
    try {
      if (isFirebaseConfigured) {
        await deleteUserImage(imageId);
      }
      setGeneratedImages(prev => prev.filter(img => img.id !== imageId));
    } catch (err) {
      console.error('Error deleting image:', err);
      setError('Failed to delete image');
    }
  };

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  // Show login prompt if user is not authenticated
  if (!user) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md text-center">
          <div className="bg-white rounded-xl shadow-lg p-8 border border-gray-100">
            <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-4">Sign In Required</h1>
            <p className="text-gray-600 mb-6">
              You need to sign in to access your credits and generate images. This helps us manage usage and provide you with the best experience.
            </p>
            <div className="space-y-3">
              <Link 
                href="/login"
                className="w-full bg-purple-600 hover:bg-purple-700 text-white px-6 py-3 rounded-lg transition-colors font-medium block"
              >
                Sign In to Continue
              </Link>
              <Link 
                href="/"
                className="w-full text-gray-600 hover:text-gray-800 px-6 py-3 rounded-lg transition-colors block"
              >
                Back to Elara
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header with Back Button and User Info */}
        <div className="flex items-center justify-between mb-8">
          <Link 
            href="/" 
            className="flex items-center text-purple-600 hover:text-purple-700 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Elara
          </Link>
          

        </div>

        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent mb-4">
            Elara Image Generator
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Transform your imagination into stunning visuals with AI-powered image generation
          </p>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Left Column - Form and Credits */}
          <div className="space-y-6">
            <CreditsDisplay />
            <ImageGenerationForm 
              onGenerate={handleImageGeneration}
              isLoading={isLoading}
            />
            
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                <p className="text-red-700">{error}</p>
              </div>
            )}
          </div>

          {/* Right Column - Current Image Display */}
          <div>
            <ImageDisplay 
              isLoading={isLoading}
              latestImage={generatedImages[0]}
            />
          </div>
        </div>

        {/* Image Gallery */}
        {isLoadingImages ? (
          <div className="mt-16 text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading your images...</p>
          </div>
        ) : error ? (
          <div className="mt-16 text-center text-red-600">{error}</div>
        ) : generatedImages.length > 0 ? (
          <div className="mt-16">
            <h2 className="text-3xl font-bold text-center mb-8">Your Generated Images</h2>
            <ImageGallery 
              images={generatedImages}
              onDelete={handleDeleteImage}
            />
          </div>
        ) : (
          <div className="mt-16 text-center">
            <p className="text-gray-600">No images generated yet. Create your first image above!</p>
          </div>
        )}
      </div>
    </main>
  );
} 