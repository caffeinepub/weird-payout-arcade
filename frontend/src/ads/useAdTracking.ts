import { useState, useEffect } from 'react';
import { useActor } from '../hooks/useActor';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export interface AdImpression {
  timestamp: number;
  placement: string;
  adId: string;
}

export function useAdTracking() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const [impressions, setImpressions] = useState<AdImpression[]>([]);
  const [totalRevenue, setTotalRevenue] = useState(0);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('ad-tracking');
    if (stored) {
      const data = JSON.parse(stored);
      setImpressions(data.impressions || []);
      setTotalRevenue(data.totalRevenue || 0);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('ad-tracking', JSON.stringify({ impressions, totalRevenue }));
  }, [impressions, totalRevenue]);

  const recordImpression = async (placement: string, adId: string) => {
    const impression: AdImpression = {
      timestamp: Date.now(),
      placement,
      adId,
    };

    setImpressions((prev) => [...prev, impression]);
    const revenueIncrement = 0.05; // $0.05 per impression (simulated)
    setTotalRevenue((prev) => prev + revenueIncrement);

    // Sync with backend if authenticated
    if (actor && identity && !identity.getPrincipal().isAnonymous()) {
      try {
        await actor.recordAdImpression(Math.floor(revenueIncrement * 100));
      } catch (error) {
        console.error('Failed to sync ad impression with backend:', error);
      }
    }
  };

  return {
    impressions,
    totalRevenue,
    recordImpression,
  };
}
