import { useState, useEffect } from 'react';
import { useAuth } from './useAuth';
import { getUserImages } from '../firebase/imageUtils';
import { isFirebaseConfigured } from '../firebase/firebase';

interface UserStats {
  imagesGenerated: number;
  chatSessions: number;
  voiceNotes: number;
}

export function useUserStats() {
  const { user } = useAuth();
  const [stats, setStats] = useState<UserStats>({
    imagesGenerated: 0,
    chatSessions: 0,
    voiceNotes: 0,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    let didCancel = false;
    let timeoutId: NodeJS.Timeout;
    if (!user) {
      setStats({ imagesGenerated: 0, chatSessions: 0, voiceNotes: 0 });
      setLoading(false);
      return;
    }

    const loadStats = async () => {
      setLoading(true);
      try {
        if (isFirebaseConfigured) {
          const images = await getUserImages(user.uid);
          if (!didCancel) {
            setStats(prev => ({
              ...prev,
              imagesGenerated: images.length,
            }));
          }
        } else {
          const savedImages = localStorage.getItem('generatedImages');
          if (savedImages) {
            const images = JSON.parse(savedImages);
            if (!didCancel) {
              setStats(prev => ({
                ...prev,
                imagesGenerated: images.length,
              }));
            }
          }
        }
      } catch (error) {
        if (!didCancel) {
          console.error('Error loading user stats:', error);
        }
      } finally {
        if (!didCancel) {
          setLoading(false);
        }
      }
    };

    loadStats();
    // Fallback: ensure loading never hangs forever
    timeoutId = setTimeout(() => {
      if (!didCancel) setLoading(false);
    }, 5000);

    return () => {
      didCancel = true;
      clearTimeout(timeoutId);
    };
  }, [user]);

  return { stats, loading };
} 