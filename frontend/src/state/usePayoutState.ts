import { useState, useEffect } from 'react';
import { useActor } from '../hooks/useActor';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export interface RewardEvent {
  amount: number;
  type: string;
  timestamp: number;
}

export function usePayoutState() {
  const { actor } = useActor();
  const { identity } = useInternetIdentity();
  const [balance, setBalance] = useState(0);
  const [rewardHistory, setRewardHistory] = useState<RewardEvent[]>([]);

  // Load from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem('payout-state');
    if (stored) {
      const data = JSON.parse(stored);
      setBalance(data.balance || 0);
      setRewardHistory(data.rewardHistory || []);
    }
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    localStorage.setItem('payout-state', JSON.stringify({ balance, rewardHistory }));
  }, [balance, rewardHistory]);

  const addReward = async (amount: number, type: string) => {
    const newReward: RewardEvent = {
      amount,
      type,
      timestamp: Date.now(),
    };

    setBalance((prev) => prev + amount);
    setRewardHistory((prev) => [newReward, ...prev].slice(0, 20));

    // Sync with backend if authenticated
    if (actor && identity && !identity.getPrincipal().isAnonymous()) {
      try {
        await actor.earnReward(amount, type);
      } catch (error) {
        console.error('Failed to sync reward with backend:', error);
      }
    }
  };

  return {
    balance,
    rewardHistory,
    addReward,
  };
}
