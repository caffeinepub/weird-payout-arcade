import { useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useActor } from '../hooks/useActor';
import type { MinimalRoom } from '../backend';

export function useRoom() {
  const { actor } = useActor();
  const [currentRoomCode, setCurrentRoomCode] = useState<string | null>(null);
  const [isReady, setIsReady] = useState(false);

  const room = useQuery<MinimalRoom | null>({
    queryKey: ['room', currentRoomCode],
    queryFn: async () => {
      if (!actor || !currentRoomCode) return null;
      try {
        return await actor.getRoomStatus(currentRoomCode);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !!currentRoomCode,
    refetchInterval: 2000,
  });

  const createRoom = useMutation({
    mutationFn: async (code: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.createRoom(code);
      setCurrentRoomCode(code);
    },
  });

  const joinRoom = useMutation({
    mutationFn: async (code: string) => {
      if (!actor) throw new Error('Actor not initialized');
      await actor.joinRoom(code);
      setCurrentRoomCode(code);
    },
  });

  const setReadyStatus = (ready: boolean) => {
    setIsReady(ready);
    if (actor && currentRoomCode) {
      actor.setReadyStatus(currentRoomCode, ready).catch(console.error);
    }
  };

  const startMatch = (seed: number) => {
    // In a full implementation, this would sync the seed with all players
    console.log('Starting match with seed:', seed);
  };

  return {
    room: room.data,
    createRoom,
    joinRoom,
    setReady: setReadyStatus,
    isReady,
    startMatch,
  };
}
