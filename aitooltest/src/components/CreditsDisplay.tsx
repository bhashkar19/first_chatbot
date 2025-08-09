'use client';

import { useCredits } from '../lib/hooks/useCredits';

export default function CreditsDisplay() {
  const { credits, loading } = useCredits();

  if (loading) {
    return (
      <div className="bg-white rounded-lg p-4 border border-gray-200">
        <div className="animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-24 mb-2"></div>
          <div className="h-6 bg-gray-200 rounded w-16"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg p-4 border border-gray-200">
      <h3 className="text-sm font-medium text-gray-700 mb-2">Your Credits</h3>
      <div className="space-y-2">
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-600">Image Generation</span>
          <span className="text-sm font-semibold text-purple-600">{credits.imageGeneration}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-600">Chat Messages</span>
          <span className="text-sm font-semibold text-blue-600">{credits.chatMessages}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="text-xs text-gray-600">Voice Transcription</span>
          <span className="text-sm font-semibold text-green-600">{credits.voiceTranscription}</span>
        </div>
      </div>
    </div>
  );
} 