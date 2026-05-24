import { useEffect, useRef } from 'react';
import { ref, onDisconnect, set, serverTimestamp } from 'firebase/database';
import { rtdb } from '../services/firebase';

export function usePresence(roomId, playerId) {
  const presenceRef = useRef(null);

  useEffect(() => {
    if (!roomId || !playerId) return;

    const userStatusRef = ref(rtdb, `status/${roomId}/${playerId}`);
    presenceRef.current = userStatusRef;

    set(userStatusRef, { online: true, lastSeen: serverTimestamp() });
    onDisconnect(userStatusRef).set({ online: false, lastSeen: serverTimestamp() });

    return () => {
      set(userStatusRef, { online: false });
    };
  }, [roomId, playerId]);
}
