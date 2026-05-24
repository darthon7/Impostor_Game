import {
  doc, setDoc, getDoc, updateDoc, deleteDoc,
  collection, addDoc, onSnapshot, query, where, getDocs,
  serverTimestamp, increment,
} from 'firebase/firestore';
import { db } from './firebase';

const ROOMS_COLLECTION = 'rooms';
const CODES_COLLECTION = 'roomCodes';

function generateCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

export const createRoom = async (hostName, playerId) => {
  let code = '';
  let tries = 0;

  while (tries < 10) {
    code = generateCode();
    const codeRef = doc(db, CODES_COLLECTION, code);
    const codeSnap = await getDoc(codeRef);
    if (!codeSnap.exists()) break;
    tries++;
  }

  if (tries >= 10) throw new Error('Could not generate unique code');

  const roomData = {
    code,
    hostId: playerId,
    status: 'waiting',
    isPublic: false,
    settings: {
      maxPlayers: 10,
      rounds: 2,
      difficulty: 'medio',
      letterHint: true,
      multiImpostor: false,
      impostorCount: 1,
      category: 'mixto',
      clueTime: 60,
      debateTime: 120,
      voteTime: 60,
    },
    currentRound: 0,
    currentPhase: 'lobby',
    currentTurnIndex: 0,
    secretWord: '',
    createdAt: serverTimestamp(),
  };

  const roomRef = doc(db, ROOMS_COLLECTION, code);
  await setDoc(roomRef, roomData);

  await setDoc(doc(db, CODES_COLLECTION, code), { roomId: code });

  const playerRef = doc(db, `${ROOMS_COLLECTION}/${code}/players/${playerId}`);
  await setDoc(playerRef, {
    name: hostName,
    avatarColor: getRandomColor(),
    isHost: true,
    isImpostor: false,
    isEliminated: false,
    score: 0,
    turnOrder: 0,
    online: true,
  });

  return code;
};

export const joinRoom = async (code, playerName, playerId) => {
  const roomRef = doc(db, ROOMS_COLLECTION, code);
  const roomSnap = await getDoc(roomRef);

  if (!roomSnap.exists()) throw new Error('Sala no encontrada');
  const room = roomSnap.data();

  if (room.status !== 'waiting') throw new Error('La partida ya comenzó');
  if (room.players && Object.keys(room.players).length >= room.settings.maxPlayers) {
    throw new Error('Sala llena');
  }

  const playersRef = collection(db, `${ROOMS_COLLECTION}/${code}/players`);
  const playersSnap = await getDocs(playersRef);
  const turnOrder = playersSnap.size;

  const playerRef = doc(db, `${ROOMS_COLLECTION}/${code}/players/${playerId}`);
  await setDoc(playerRef, {
    name: playerName,
    avatarColor: getRandomColor(),
    isHost: false,
    isImpostor: false,
    isEliminated: false,
    score: 0,
    turnOrder,
    online: true,
  });

  return { room, code };
};

export const leaveRoom = async (roomId, playerId) => {
  await deleteDoc(doc(db, `${ROOMS_COLLECTION}/${roomId}/players/${playerId}`));
};

export const listenToRoom = (roomId, callback) => {
  return onSnapshot(doc(db, ROOMS_COLLECTION, roomId), (snapshot) => {
    if (snapshot.exists()) callback(snapshot.data());
  });
};

export const listenToPlayers = (roomId, callback) => {
  return onSnapshot(collection(db, `${ROOMS_COLLECTION}/${roomId}/players`), (snapshot) => {
    const players = [];
    snapshot.forEach((doc) => {
      players.push({ id: doc.id, ...doc.data() });
    });
    players.sort((a, b) => a.turnOrder - b.turnOrder);
    callback(players);
  });
};

export const updateSettings = async (roomId, settings) => {
  await updateDoc(doc(db, ROOMS_COLLECTION, roomId), {
    settings,
  });
};

export const updateRoom = async (roomId, data) => {
  await updateDoc(doc(db, ROOMS_COLLECTION, roomId), data);
};

function getRandomColor() {
  const colors = [
    '#FF6B35', '#FF3040', '#C850C0', '#6C63FF',
    '#00C853', '#00BCD4', '#FFC107', '#FF9800',
    '#E040FB', '#536DFE', '#69F0AE', '#FF4081',
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

export const cleanupExpiredRooms = async () => {
  try {
    const oneDayAgo = new Date(Date.now() - 24 * 60 * 60 * 1000);
    const q = query(
      collection(db, ROOMS_COLLECTION),
      where('createdAt', '<', oneDayAgo)
    );
    const snap = await getDocs(q);
    
    for (const docSnap of snap.docs) {
      const roomId = docSnap.id;
      
      const playersSnap = await getDocs(collection(db, `${ROOMS_COLLECTION}/${roomId}/players`));
      for (const playerDoc of playersSnap.docs) {
        await deleteDoc(playerDoc.ref);
      }
      
      const roundsSnap = await getDocs(collection(db, `${ROOMS_COLLECTION}/${roomId}/rounds`));
      for (const roundDoc of roundsSnap.docs) {
        const roundNum = roundDoc.id;
        const cluesSnap = await getDocs(collection(db, `${ROOMS_COLLECTION}/${roomId}/rounds/${roundNum}/clues`));
        for (const clueDoc of cluesSnap.docs) {
          await deleteDoc(clueDoc.ref);
        }
        const votesSnap = await getDocs(collection(db, `${ROOMS_COLLECTION}/${roomId}/rounds/${roundNum}/votes`));
        for (const voteDoc of votesSnap.docs) {
          await deleteDoc(voteDoc.ref);
        }
        await deleteDoc(roundDoc.ref);
      }

      await deleteDoc(doc(db, CODES_COLLECTION, roomId));
      await deleteDoc(docSnap.ref);
    }
  } catch (err) {
    console.error('Error cleaning up expired rooms:', err);
  }
};
