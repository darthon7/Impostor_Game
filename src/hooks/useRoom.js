import { useState, useEffect } from 'react';
import { listenToRoom, listenToPlayers } from '../services/roomService';

export function useRoom(roomId) {
  const [room, setRoom] = useState(null);
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!roomId) {
      setLoading(false);
      return;
    }

    const unsubRoom = listenToRoom(roomId, (data) => {
      setRoom(data);
      if (data) setLoading(false);
    });

    const unsubPlayers = listenToPlayers(roomId, (data) => {
      setPlayers(data);
    });

    return () => {
      unsubRoom();
      unsubPlayers();
    };
  }, [roomId]);

  return { room, players, loading };
}
