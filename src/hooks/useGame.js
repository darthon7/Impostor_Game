import { useState, useEffect, useCallback } from 'react';
import { listenToRoom } from '../services/roomService';
import { listenToClues, listenToVotes } from '../services/gameService';

export function useGame(roomId, players = []) {
  const [phase, setPhase] = useState('lobby');
  const [round, setRound] = useState(0);
  const [secretWord, setSecretWord] = useState('');
  const [secretHint, setSecretHint] = useState('');
  const [clues, setClues] = useState({});
  const [votes, setVotes] = useState({});
  const [turnIndex, setTurnIndex] = useState(0);
  const [roomData, setRoomData] = useState(null);

  useEffect(() => {
    if (!roomId) return;
    const unsub = listenToRoom(roomId, (data) => {
      if (!data) return;
      setRoomData(data);
      setPhase(data.currentPhase);
      setRound(data.currentRound);
      setSecretWord(data.secretWord);
      setSecretHint(data.secretHint || '');
      setTurnIndex(data.currentTurnIndex);
    });
    return unsub;
  }, [roomId]);

  useEffect(() => {
    if (!roomId || !round) return;
    const unsubClues = listenToClues(roomId, round, setClues);
    const unsubVotes = listenToVotes(roomId, round, setVotes);
    return () => {
      unsubClues();
      unsubVotes();
    };
  }, [roomId, round]);

  const isMyTurn = useCallback((playerId) => {
    const activePlayers = players.filter((p) => !p.isEliminated);
    return activePlayers[turnIndex]?.id === playerId;
  }, [turnIndex, players]);

  return { phase, round, secretWord, secretHint, clues, votes, turnIndex, roomData, isMyTurn };
}
