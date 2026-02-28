import { useState, useEffect } from 'react';
import { useActor } from '../hooks/useActor';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import type { ACoinPackage } from '../shop/aCoinPackages';

export function useBoostState() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const [aCoinBalance, setACoinBalance] = useState(0);
  const [activeBoost, setActiveBoost] = useState<ACoinPackage | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('boost-state');
    if (stored) {
      const data = JSON.parse(stored);
      setACoinBalance(data.aCoinBalance || 0);
      setActiveBoost(data.activeBoost || null);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('boost-state', JSON.stringify({ aCoinBalance, activeBoost }));
  }, [aCoinBalance, activeBoost]);

  const purchasePackage = async (pkg: ACoinPackage) => {
    setACoinBalance((prev) => prev + pkg.aCoins);
    setActiveBoost(pkg);

    // Sync with backend if authenticated
    if (actor && identity && !identity.getPrincipal().isAnonymous()) {
      try {
        await actor.purchaseBoost();
      } catch (error) {
        console.error('Failed to sync boost with backend:', error);
      }
    }
  };

  return {
    aCoinBalance,
    activeBoost,
    purchasePackage,
  };
}
