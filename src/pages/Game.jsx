import { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';
import Timer from '../components/ui/Timer';
import Card from '../components/ui/Card';
import PlayerCard from '../components/game/PlayerCard';
import ClueInput from '../components/game/ClueInput';
import ClueList from '../components/game/ClueList';
import VotePanel from '../components/game/VotePanel';
import PlayerList from '../components/game/PlayerList';
import RoundResult from '../components/game/RoundResult';
import Scoreboard from '../components/game/Scoreboard';
import { useRoom } from '../hooks/useRoom';
import { useGame } from '../hooks/useGame';
import { useTimer } from '../hooks/useTimer';
import { usePresence } from '../hooks/usePresence';
import { useAuth } from '../hooks/useAuth';
import { submitClue, submitVote, resolveVote, nextRound } from '../services/gameService';
import { updateRoom, leaveRoom } from '../services/roomService';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../services/firebase';
import Modal from '../components/ui/Modal';

export default function Game() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const playerId = user?.uid || location.state?.playerId || '';
  const [playerName] = useState(() => {
    return location.state?.playerName || localStorage.getItem('impostor_playerName') || '';
  });
  const { room, players } = useRoom(roomId);
  const { phase, round, secretWord, secretHint, clues, votes, turnIndex, isMyTurn } = useGame(roomId, players);
  usePresence(roomId, playerId);

  const [cardRevealed, setCardRevealed] = useState(false);
  const [hasVoted, setHasVoted] = useState(false);
  const [roundResult, setRoundResult] = useState(null);
  const [submittedClue, setSubmittedClue] = useState(false);
  const [voteTimer, setVoteTimer] = useState(null);
  const [showExitModal, setShowExitModal] = useState(false);

  const handleLeaveRoom = async () => {
    try {
      await leaveRoom(roomId, playerId);
    } catch (err) {
      console.error('Error leaving room:', err);
    }
    navigate('/');
  };

  const currentPlayer = players.find((p) => p.id === playerId);
  const isImpostor = currentPlayer?.isImpostor || false;
  const isHost = currentPlayer?.isHost || false;
  const activePlayers = players.filter((p) => !p.isEliminated);
  const currentTurnPlayer = activePlayers[turnIndex];
  const allImpostorsCaught = players.some((p) => p.isImpostor) && !players.some((p) => p.isImpostor && !p.isEliminated);

  const handleResolveVote = useCallback(async () => {
    try {
      const result = await resolveVote(roomId, round);
      setRoundResult(result);
      return result;
    } catch (err) {
      console.error('Error resolving vote:', err);
    }
  }, [roomId, round]);

  const timerExpire = useCallback(() => {
    if (!isHost) return;
    if (phase === 'clue') {
      updateRoom(roomId, { currentPhase: 'debate', currentTurnIndex: 0 });
    } else if (phase === 'debate') {
      updateRoom(roomId, { currentPhase: 'vote' });
    } else if (phase === 'vote') {
      handleResolveVote();
    }
  }, [phase, isHost, roomId, handleResolveVote]);

  const timer = useTimer(room?.settings?.clueTime || 60, timerExpire);

  useEffect(() => {
    setCardRevealed(false);
    setSubmittedClue(false);
    setHasVoted(false);
    setRoundResult(null);
    timer.reset(room?.settings?.clueTime || 60);

    if (phase === 'clue') timer.start(room?.settings?.clueTime || 60);
    else if (phase === 'debate') timer.start(room?.settings?.debateTime || 120);
    else if (phase === 'vote') timer.start(room?.settings?.voteTime || 60);
    else timer.pause();
  }, [phase, round]);

  useEffect(() => {
    if (phase === 'result' && !roundResult) {
      const checkResult = async () => {
        const roomRef = doc(db, `rooms/${roomId}/rounds/${round}`);
        const snap = await getDoc(roomRef);
        if (snap.exists()) {
          const data = snap.data();
          if (data.eliminatedPlayer !== undefined) {
            setRoundResult({
              eliminatedPlayer: data.eliminatedPlayer,
              impostorCaught: data.impostorCaught,
            });
          }
        }
      };
      checkResult();
    }
  }, [phase, round, roomId, roundResult]);

  useEffect(() => {
    if (phase === 'finished') {
      navigate(`/results/${roomId}`, {
        state: { playerName, playerId },
        replace: true,
      });
    }
  }, [phase, roomId, playerName, playerId, navigate]);

  const handleSubmitClue = async (clue) => {
    if (!isMyTurn(playerId)) return;
    try {
      await submitClue(roomId, round, playerId, clue);
      setSubmittedClue(true);

      const activePlayers = players.filter((p) => !p.isEliminated);
      const nextTurnIndex = turnIndex + 1;

      if (nextTurnIndex >= activePlayers.length) {
        // Transition to debate phase
        await updateRoom(roomId, {
          currentPhase: 'debate',
          currentTurnIndex: 0,
        });
      } else {
        // Move to the next player's turn
        await updateRoom(roomId, {
          currentTurnIndex: nextTurnIndex,
        });
      }
    } catch (err) {
      console.error('Error submitting clue:', err);
    }
  };

  const handleVote = async (votedFor) => {
    try {
      await submitVote(roomId, round, playerId, votedFor);
      setHasVoted(true);
    } catch (err) {
      console.error('Error submitting vote:', err);
    }
  };

  const handleNextRound = async () => {
    setRoundResult(null);
    setCardRevealed(false);
    setSubmittedClue(false);
    setHasVoted(false);
    const hasNext = await nextRound(roomId, round, room?.settings?.rounds || 2);
    if (!hasNext) {
      navigate(`/results/${roomId}`, {
        state: { playerName, playerId },
        replace: true,
      });
    }
  };

  const handleFinish = () => {
    navigate(`/results/${roomId}`, {
      state: { playerName, playerId },
      replace: true,
    });
  };

  const allVoted = players.length > 0 && Object.keys(votes).length >= players.filter(p => !p.isEliminated).length;
  const canResolve = phase === 'vote' && allVoted;

  return (
    <div style={{
      minHeight: '100vh', padding: '1rem',
      maxWidth: '700px', margin: '0 auto',
      display: 'flex', flexDirection: 'column',
    }}>
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginBottom: '1rem',
      }}>
        <Button variant="ghost" size="sm" onClick={() => setShowExitModal(true)}>
          <ArrowLeft size={18} /> Salir
        </Button>
        {phase !== 'lobby' && phase !== 'card' && (
          <Timer seconds={timer.seconds} isRunning={timer.isRunning} />
        )}
        <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
          Ronda {round}/{room?.settings?.rounds || 2}
        </div>
      </div>

      {/* Persistent Secret Word Card */}
      {phase !== 'lobby' && phase !== 'card' && phase !== 'finished' && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          style={{
            background: isImpostor ? 'rgba(255, 48, 64, 0.1)' : 'rgba(0, 200, 83, 0.08)',
            border: isImpostor ? '1px solid rgba(255, 48, 64, 0.3)' : '1px solid rgba(0, 200, 83, 0.3)',
            borderRadius: 'var(--radius-md)',
            padding: '0.75rem 1rem',
            textAlign: 'center',
            marginBottom: '1rem',
            boxShadow: isImpostor ? '0 0 15px rgba(255, 48, 64, 0.1)' : '0 0 15px rgba(0, 200, 83, 0.08)',
          }}
        >
          {isImpostor ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
              <span style={{ fontWeight: 700, color: 'var(--color-impostor)', fontSize: '0.95rem' }}>
                🕵️ Rol asignado: <span style={{ textTransform: 'uppercase', letterSpacing: '0.05em' }}>Eres el Impostor</span>
              </span>
              {room?.settings?.letterHint !== false && secretWord && (
                <span style={{ fontSize: '0.85rem', color: 'var(--color-text-secondary)', fontWeight: 600 }}>
                  Pista: la palabra empieza con la letra <span style={{ color: 'var(--color-accent)', textTransform: 'uppercase' }}>"{secretWord.charAt(0)}"</span>
                </span>
              )}
            </div>
          ) : (
            <span style={{ fontWeight: 700, color: 'var(--color-friend)', fontSize: '0.95rem' }}>
              🔑 Tu palabra secreta: <span style={{ textTransform: 'uppercase', textDecoration: 'underline', letterSpacing: '0.05em', background: 'rgba(0, 200, 83, 0.15)', padding: '0.2rem 0.5rem', borderRadius: 'var(--radius-sm)' }}>{secretWord}</span>
            </span>
          )}
        </motion.div>
      )}

      <AnimatePresence mode="wait">
        <motion.div
          key={phase}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: '1rem' }}
        >
          {phase === 'card' && (
            <div style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <PlayerCard
                word={secretWord}
                isImpostor={isImpostor}
                onReveal={() => setCardRevealed(true)}
                revealed={cardRevealed}
                hint={secretHint}
                letterHint={room?.settings?.letterHint !== false}
              />
              {cardRevealed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 1 }}
                  style={{ position: 'fixed', bottom: '3rem', left: 0, right: 0, textAlign: 'center' }}
                >
                  {isHost ? (
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={async () => {
                        await updateRoom(roomId, { currentPhase: 'clue', currentTurnIndex: 0 });
                      }}
                    >
                      Listo - Comenzar Pistas
                    </Button>
                  ) : (
                    <p style={{
                      display: 'inline-block',
                      padding: '0.75rem 1.5rem',
                      background: 'rgba(255, 255, 255, 0.05)',
                      borderRadius: 'var(--radius-md)',
                      color: 'var(--color-text-secondary)',
                      fontSize: '0.9rem'
                    }}>
                      Esperando a que el anfitrión inicie la ronda...
                    </p>
                  )}
                </motion.div>
              )}
            </div>
          )}

          {phase === 'clue' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
              {/* Banner de Turno Muy Visible */}
              <motion.div
                animate={isMyTurn(playerId) ? { scale: [1, 1.02, 1] } : {}}
                transition={{ repeat: Infinity, duration: 2 }}
                style={{
                  background: isMyTurn(playerId) ? 'rgba(255, 193, 7, 0.15)' : 'rgba(255, 255, 255, 0.03)',
                  border: isMyTurn(playerId) ? '2px solid var(--color-accent)' : '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  padding: '1rem',
                  textAlign: 'center',
                  boxShadow: isMyTurn(playerId) ? '0 0 15px rgba(255, 193, 7, 0.2)' : 'none',
                }}
              >
                {isMyTurn(playerId) ? (
                  <h2 style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--color-accent)', margin: 0, letterSpacing: '0.05em' }}>
                    🚨 ¡ES TU TURNO DE DAR UNA PISTA! 🚨
                  </h2>
                ) : (
                  <h2 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--color-text-secondary)', margin: 0 }}>
                    ⏳ TURNO DE: <span style={{ color: 'var(--color-text-primary)' }}>{currentTurnPlayer?.name?.toUpperCase()}</span> (Escribiendo pista...)
                  </h2>
                )}
              </motion.div>

              <Card variant="default" padding="md">
                <ClueList clues={clues} players={players} />
              </Card>
              {currentPlayer?.isEliminated ? (
                <Card variant="glass" padding="md">
                  <p style={{ textAlign: 'center', color: 'var(--color-impostor)', fontWeight: 600, margin: 0 }}>
                    💀 Has sido eliminado. Eres espectador de esta ronda.
                  </p>
                </Card>
              ) : (
                <Card variant="glass" padding="md">
                  <ClueInput
                    onSubmit={handleSubmitClue}
                    disabled={submittedClue}
                    isMyTurn={isMyTurn(playerId)}
                  />
                </Card>
              )}
              {isMyTurn(playerId) && !submittedClue && (
                <p style={{ textAlign: 'center', color: 'var(--color-accent)', fontSize: '0.8rem', fontWeight: 600 }}>
                  Es tu turno. Da una pista que demuestre que conoces la palabra.
                </p>
              )}
            </div>
          )}

          {phase === 'debate' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
              <Card variant="default" padding="md">
                <h3 style={{ fontWeight: 600, marginBottom: '0.75rem', fontSize: '0.95rem' }}>Pistas de esta ronda</h3>
                <ClueList clues={clues} players={players} />
              </Card>
              <Card variant="glass" padding="md">
                <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                  Debate sobre las pistas. ¿Quién crees que es el impostor?
                </p>
              </Card>
              <div style={{ textAlign: 'center', marginTop: 'auto' }}>
                {isHost ? (
                  <Button
                    variant="primary"
                    size="lg"
                    onClick={async () => {
                      await updateRoom(roomId, { currentPhase: 'vote' });
                    }}
                  >
                    Listo para Votar
                  </Button>
                ) : (
                  <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                    Esperando a que el anfitrión inicie la votación...
                  </p>
                )}
              </div>
            </div>
          )}

          {phase === 'vote' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', flex: 1 }}>
              <Card variant="default" padding="md">
                {currentPlayer?.isEliminated ? (
                  <div style={{ textAlign: 'center', padding: '1.5rem 1rem', color: 'var(--color-text-secondary)' }}>
                    <p style={{ fontWeight: 600, color: 'var(--color-impostor)', marginBottom: '0.5rem', fontSize: '1.1rem' }}>
                      💀 Has sido eliminado
                    </p>
                    <p style={{ margin: 0 }}>No puedes votar en esta ronda. Eres espectador.</p>
                  </div>
                ) : (
                  <VotePanel
                    players={players}
                    onVote={handleVote}
                    hasVoted={hasVoted}
                    currentPlayerId={playerId}
                  />
                )}

                {/* Real-time Voting Status */}
                <div style={{
                  marginTop: '1.5rem',
                  borderTop: '1px solid var(--color-border)',
                  paddingTop: '1rem'
                }}>
                  <h4 style={{ 
                    fontSize: '0.85rem', 
                    fontWeight: 700, 
                    color: 'var(--color-text-secondary)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    marginBottom: '0.75rem', 
                    textAlign: 'center' 
                  }}>
                    ¿Quién está votando?
                  </h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', justifyContent: 'center' }}>
                    {players.filter(p => !p.isEliminated).map(p => {
                      const hasSubmittedVote = !!votes[p.id];
                      return (
                        <div key={p.id} style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '0.4rem',
                          padding: '0.4rem 0.8rem',
                          background: hasSubmittedVote ? 'rgba(0, 200, 83, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                          border: hasSubmittedVote ? '1px solid rgba(0, 200, 83, 0.2)' : '1px solid var(--color-border)',
                          borderRadius: 'var(--radius-full)',
                          fontSize: '0.8rem',
                          transition: 'all 0.2s',
                        }}>
                          <div style={{
                            width: 6, height: 6, borderRadius: '50%',
                            background: p.avatarColor || '#fff',
                          }} />
                          <span style={{ fontWeight: 600, color: hasSubmittedVote ? 'var(--color-text-primary)' : 'var(--color-text-secondary)' }}>
                            {p.name}
                          </span>
                          <span>{hasSubmittedVote ? '✅' : '⏳'}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </Card>
              {canResolve ? (
                isHost ? (
                  <Button
                    variant="primary"
                    size="lg"
                    fullWidth
                    onClick={handleResolveVote}
                  >
                    Revelar Resultado
                  </Button>
                ) : (
                  <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                    Todos han votado. Esperando a que el anfitrión revele el resultado...
                  </p>
                )
              ) : (
                hasVoted && (
                  <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                    Esperando a que voten los demás jugadores...
                  </p>
                )
              )}
            </div>
          )}

          {phase === 'result' && (
            <div style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <RoundResult
                result={roundResult}
                players={players}
                onNextRound={handleNextRound}
                isLastRound={allImpostorsCaught || round >= (room?.settings?.rounds || 2)}
                onFinish={handleNextRound}
                isHost={isHost}
              />
            </div>
          )}

          {phase === 'finished' && (
            <div style={{
              flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <div style={{ textAlign: 'center' }}>
                <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '1rem' }}>Partida Finalizada</h1>
                <Scoreboard players={players} currentPlayerId={playerId} />
                <div style={{ marginTop: '2rem', display: 'flex', gap: '1rem', justifyContent: 'center' }}>
                  <Button variant="primary" size="lg" onClick={() => navigate(`/lobby/${roomId}`, { state: { playerName, playerId } })}>
                    Jugar de Nuevo
                  </Button>
                  <Button variant="secondary" size="lg" onClick={() => navigate('/')}>
                    Volver al Inicio
                  </Button>
                </div>
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      <Modal
        isOpen={showExitModal}
        onClose={() => setShowExitModal(false)}
        title="¿Abandonar sala?"
      >
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
          ¿Estás seguro de que deseas salir? Si eres el anfitrión, la partida podría interrumpirse para los demás.
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={() => setShowExitModal(false)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={handleLeaveRoom}>
            Salir de la Sala
          </Button>
        </div>
      </Modal>
    </div>
  );
}
