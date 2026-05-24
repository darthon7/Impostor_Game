import { doc, setDoc, getDoc, updateDoc, deleteDoc, collection, getDocs, serverTimestamp, onSnapshot } from 'firebase/firestore';
import { db } from './firebase';
import { getRandomWord } from '../data/words';

export const startGame = async (roomId, category) => {
  const playersRef = collection(db, `rooms/${roomId}/players`);
  const playersSnap = await getDocs(playersRef);
  const players = [];
  playersSnap.forEach((p) => players.push({ id: p.id, ...p.data() }));

  if (players.length < 3) throw new Error('Se necesitan al menos 3 jugadores');

  const roomRef = doc(db, `rooms/${roomId}`);
  const roomSnap = await getDoc(roomRef);
  const roomData = roomSnap.data();
  const settings = roomData?.settings || {};

  const multiImpostor = settings.multiImpostor || false;
  const impostorCount = (multiImpostor && players.length >= 6) ? 2 : 1;
  const shuffled = [...players].sort(() => Math.random() - 0.5);
  const impostorIds = new Set(shuffled.slice(0, impostorCount).map((p) => p.id));

  const { word: secretWord, hint } = getRandomWord(category || 'mixto');

  for (const player of players) {
    const isImpostor = impostorIds.has(player.id);
    await updateDoc(doc(db, `rooms/${roomId}/players/${player.id}`), {
      isImpostor,
      isEliminated: false,
      score: (player.score || 0),
    });
  }

  let totalRounds = 2;
  if (settings.difficulty === 'facil') totalRounds = 1;
  else if (settings.difficulty === 'dificil') totalRounds = 3;

  const roundData = {
    word: secretWord,
    hint,
    impostorIds: Array.from(impostorIds),
    clues: {},
    votes: {},
    eliminatedPlayer: null,
    impostorCaught: false,
    phase: 'card',
    turnIndex: 0,
    startedAt: serverTimestamp(),
  };

  await setDoc(doc(db, `rooms/${roomId}/rounds`, '1'), roundData);

  await updateDoc(roomRef, {
    status: 'playing',
    currentRound: 1,
    currentPhase: 'card',
    secretWord,
    secretHint: hint,
    currentTurnIndex: 0,
    impostorIds: Array.from(impostorIds),
    "settings.rounds": totalRounds,
  });

  return { word: secretWord, hint, impostorIds, players };
};

export const submitClue = async (roomId, round, playerId, clue) => {
  const clueRef = doc(db, `rooms/${roomId}/rounds/${round}/clues/${playerId}`);
  await setDoc(clueRef, {
    text: clue,
    timestamp: serverTimestamp(),
  });
};

export const listenToClues = (roomId, round, callback) => {
  return onSnapshot(collection(db, `rooms/${roomId}/rounds/${round}/clues`), (snapshot) => {
    const clues = {};
    snapshot.forEach((doc) => { clues[doc.id] = doc.data(); });
    callback(clues);
  });
};

export const submitVote = async (roomId, round, playerId, votedFor) => {
  const voteRef = doc(db, `rooms/${roomId}/rounds/${round}/votes/${playerId}`);
  await setDoc(voteRef, {
    votedFor,
    timestamp: serverTimestamp(),
  });
};

export const listenToVotes = (roomId, round, callback) => {
  return onSnapshot(collection(db, `rooms/${roomId}/rounds/${round}/votes`), (snapshot) => {
    const votes = {};
    snapshot.forEach((doc) => { votes[doc.id] = doc.data(); });
    callback(votes);
  });
};

export const resolveVote = async (roomId, round) => {
  const votesRef = collection(db, `rooms/${roomId}/rounds/${round}/votes`);
  const votesSnap = await getDocs(votesRef);
  const votes = {};
  votesSnap.forEach((doc) => { votes[doc.id] = doc.data(); });

  const totalVotes = Object.keys(votes).length;

  if (totalVotes === 0) {
    await updateRoomRound(roomId, round, { eliminatedPlayer: null, impostorCaught: false, phase: 'result' });
    await updateDoc(doc(db, `rooms/${roomId}`), { currentPhase: 'result' });
    return { eliminatedPlayer: null, impostorCaught: false };
  }

  const voteCount = {};
  Object.values(votes).forEach((v) => {
    voteCount[v.votedFor] = (voteCount[v.votedFor] || 0) + 1;
  });

  let maxVotes = 0;
  let maxPlayer = null;
  let tie = false;

  for (const [playerId, count] of Object.entries(voteCount)) {
    if (count > maxVotes) {
      maxVotes = count;
      maxPlayer = playerId;
      tie = false;
    } else if (count === maxVotes) {
      tie = true;
    }
  }

  if (tie || maxVotes <= totalVotes / 2) {
    await updateRoomRound(roomId, round, { eliminatedPlayer: null, impostorCaught: false, phase: 'result' });
    await updateDoc(doc(db, `rooms/${roomId}`), { currentPhase: 'result' });
    return { eliminatedPlayer: null, impostorCaught: false, tie: true };
  }

  const roundSnap = await getDoc(doc(db, `rooms/${roomId}/rounds/${round}`));
  const roundData = roundSnap.data();
  const caught = roundData.impostorIds.includes(maxPlayer);

  if (maxPlayer) {
    await updateDoc(doc(db, `rooms/${roomId}/players/${maxPlayer}`), { isEliminated: true });
  }

  await updateRoomRound(roomId, round, {
    eliminatedPlayer: maxPlayer,
    impostorCaught: caught,
    phase: 'result',
  });

  await updateDoc(doc(db, `rooms/${roomId}`), { currentPhase: 'result' });

  return { eliminatedPlayer: maxPlayer, impostorCaught: caught };
};

async function updateRoomRound(roomId, round, data) {
  await updateDoc(doc(db, `rooms/${roomId}/rounds/${round}`), data);
}

export const nextRound = async (roomId, currentRound, totalRounds) => {
  const playersRef = collection(db, `rooms/${roomId}/players`);
  const playersSnap = await getDocs(playersRef);
  const players = [];
  playersSnap.forEach((p) => players.push({ id: p.id, ...p.data() }));

  const activeImpostors = players.filter((p) => p.isImpostor && !p.isEliminated);
  const allImpostorsCaught = activeImpostors.length === 0;

  if (currentRound >= totalRounds || allImpostorsCaught) {
    await calculateScores(roomId);
    await updateDoc(doc(db, `rooms/${roomId}`), {
      status: 'finished',
      currentPhase: 'finished',
    });
    return false;
  }

  const nextRoundNum = currentRound + 1;

  const roomSnap = await getDoc(doc(db, `rooms/${roomId}`));
  const roomData = roomSnap.data();
  const secretWord = roomData?.secretWord || '';
  const hint = roomData?.secretHint || '';
  const impostorIds = roomData?.impostorIds || [];

  const roundData = {
    word: secretWord,
    hint,
    impostorIds,
    clues: {},
    votes: {},
    eliminatedPlayer: null,
    impostorCaught: false,
    phase: 'clue',
    turnIndex: 0,
    startedAt: serverTimestamp(),
  };

  await setDoc(doc(db, `rooms/${roomId}/rounds/${nextRoundNum}`), roundData);

  await updateDoc(doc(db, `rooms/${roomId}`), {
    currentRound: nextRoundNum,
    currentPhase: 'clue',
    currentTurnIndex: 0,
  });

  return true;
};

export const calculateScores = async (roomId) => {
  const playersRef = collection(db, `rooms/${roomId}/players`);
  const playersSnap = await getDocs(playersRef);
  const players = [];
  playersSnap.forEach((p) => players.push({ id: p.id, ...p.data() }));

  const roomsSnap = await getDoc(doc(db, `rooms/${roomId}`));
  const roomData = roomsSnap.data();
  const currentRound = roomData?.currentRound || 1;

  // Cache rounds data to avoid repeated reads
  const roundsData = {};
  for (let r = 1; r <= currentRound; r++) {
    const roundSnap = await getDoc(doc(db, `rooms/${roomId}/rounds/${r}`));
    if (roundSnap.exists()) {
      roundsData[r] = roundSnap.data();
    }
  }

  for (const player of players) {
    let totalScore = 0;

    for (let r = 1; r <= currentRound; r++) {
      const round = roundsData[r];
      if (!round) continue;

      // Check if player was already eliminated in a previous round of this game session
      let eliminatedInPrevRound = false;
      for (let prevR = 1; prevR < r; prevR++) {
        if (roundsData[prevR]?.eliminatedPlayer === player.id) {
          eliminatedInPrevRound = true;
          break;
        }
      }

      if (eliminatedInPrevRound) {
        continue;
      }

      const isImpostor = round.impostorIds.includes(player.id);
      const isEliminatedThisRound = round.eliminatedPlayer === player.id;

      if (isImpostor) {
        if (!isEliminatedThisRound) {
          totalScore += 5;
        }
        if (r === currentRound && !round.impostorCaught && !isEliminatedThisRound) {
          totalScore += 10;
        }
      } else {
        if (round.impostorCaught && round.eliminatedPlayer) {
          const votesRef = collection(db, `rooms/${roomId}/rounds/${r}/votes`);
          const votesSnap = await getDocs(votesRef);
          const voted = Object.values(votesSnap.docs).some(
            (d) => d.data().votedFor === round.eliminatedPlayer && d.id === player.id
          );
          if (voted) totalScore += 3;
        }
        if (!isEliminatedThisRound) {
          totalScore += 1;
        }
      }
    }

    await updateDoc(doc(db, `rooms/${roomId}/players/${player.id}`), {
      score: totalScore,
    });
  }
};

export const resetRoom = async (roomId) => {
  const playersRef = collection(db, `rooms/${roomId}/players`);
  const playersSnap = await getDocs(playersRef);
  
  for (const playerDoc of playersSnap.docs) {
    await updateDoc(doc(db, `rooms/${roomId}/players/${playerDoc.id}`), {
      isEliminated: false,
      isImpostor: false,
      score: 0,
    });
  }

  // Deleting old round documents and subcollections
  const roundsRef = collection(db, `rooms/${roomId}/rounds`);
  const roundsSnap = await getDocs(roundsRef);
  for (const roundDoc of roundsSnap.docs) {
    const roundId = roundDoc.id;
    const cluesSnap = await getDocs(collection(db, `rooms/${roomId}/rounds/${roundId}/clues`));
    for (const clueDoc of cluesSnap.docs) {
      await deleteDoc(clueDoc.ref);
    }
    const votesSnap = await getDocs(collection(db, `rooms/${roomId}/rounds/${roundId}/votes`));
    for (const voteDoc of votesSnap.docs) {
      await deleteDoc(voteDoc.ref);
    }
    await deleteDoc(roundDoc.ref);
  }

  await updateDoc(doc(db, `rooms/${roomId}`), {
    status: 'waiting',
    currentRound: 0,
    currentPhase: 'lobby',
    currentTurnIndex: 0,
    secretWord: '',
    secretHint: '',
  });
};
