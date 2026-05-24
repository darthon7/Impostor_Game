import { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, Home, RotateCcw } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import Scoreboard from '../components/game/Scoreboard';
import { useRoom } from '../hooks/useRoom';
import { useAuth } from '../hooks/useAuth';
import { resetRoom } from '../services/gameService';

export default function Results() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const playerId = user?.uid || location.state?.playerId || '';
  const [playerName] = useState(() => {
    return location.state?.playerName || localStorage.getItem('impostor_playerName') || '';
  });
  const { room, players } = useRoom(roomId);
  const [resetting, setResetting] = useState(false);

  const sorted = [...(players || [])].sort((a, b) => (b.score || 0) - (a.score || 0));
  const top3 = sorted.slice(0, 3);

  const isHost = players.some((p) => p.id === playerId && p.isHost);

  const handlePlayAgain = async () => {
    setResetting(true);
    try {
      if (isHost) {
        await resetRoom(roomId);
      }
      navigate(`/lobby/${roomId}`, { state: { playerName, playerId } });
    } catch (err) {
      console.error('Failed to reset room:', err);
    } finally {
      setResetting(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', padding: '2rem',
      maxWidth: '600px', margin: '0 auto',
      display: 'flex', flexDirection: 'column',
    }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ flex: 1 }}
      >
        <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', damping: 10, stiffness: 200 }}
          >
            <Trophy size={64} color="var(--color-accent)" style={{ margin: '0 auto 1rem' }} />
          </motion.div>
          <h1 style={{
            fontSize: '2rem', fontWeight: 800,
            background: 'linear-gradient(135deg, #ffc107, #ff9800)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>
            Resultados Finales
          </h1>
        </div>

        {top3.length > 0 && (
          <div style={{
            display: 'flex', justifyContent: 'center', alignItems: 'flex-end',
            gap: '1rem', marginBottom: '2rem', minHeight: '200px',
          }}>
            {top3[1] && (
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                style={{ textAlign: 'center' }}
              >
                <div style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: top3[1].avatarColor || '#555',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.5rem', fontWeight: 700, color: '#fff',
                  margin: '0 auto 0.5rem', border: '3px solid #c0c0c0',
                }}>
                  {top3[1].name?.charAt(0) || '?'}
                </div>
                <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>{top3[1].name}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>🥈 {top3[1].score} pts</p>
              </motion.div>
            )}
            {top3[0] && (
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.1 }}
                style={{ textAlign: 'center', transform: 'translateY(-20px)' }}
              >
                <div style={{
                  width: 80, height: 80, borderRadius: '50%',
                  background: top3[0].avatarColor || '#555',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '2rem', fontWeight: 700, color: '#fff',
                  margin: '0 auto 0.5rem',
                  border: '3px solid var(--color-accent)',
                  boxShadow: '0 0 20px var(--color-accent-glow)',
                }}>
                  {top3[0].name?.charAt(0) || '?'}
                </div>
                <p style={{ fontWeight: 700 }}>{top3[0].name}</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--color-accent)' }}>🥇 {top3[0].score} pts</p>
              </motion.div>
            )}
            {top3[2] && (
              <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{ textAlign: 'center' }}
              >
                <div style={{
                  width: 56, height: 56, borderRadius: '50%',
                  background: top3[2].avatarColor || '#555',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '1.25rem', fontWeight: 700, color: '#fff',
                  margin: '0 auto 0.5rem', border: '3px solid #cd7f32',
                }}>
                  {top3[2].name?.charAt(0) || '?'}
                </div>
                <p style={{ fontWeight: 600, fontSize: '0.875rem' }}>{top3[2].name}</p>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>🥉 {top3[2].score} pts</p>
              </motion.div>
            )}
          </div>
        )}

        <Card variant="default" padding="md">
          <Scoreboard players={players} currentPlayerId={playerId} />
        </Card>

        <div style={{
          display: 'flex', gap: '1rem', justifyContent: 'center',
          marginTop: '2rem', flexWrap: 'wrap',
        }}>
          <Button
            variant="primary"
            size="lg"
            onClick={handlePlayAgain}
            disabled={resetting}
          >
            <RotateCcw size={20} /> {resetting ? 'Reiniciando...' : 'Jugar de Nuevo'}
          </Button>
          <Button
            variant="secondary"
            size="lg"
            onClick={() => navigate('/')}
          >
            <Home size={20} /> Volver al Inicio
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
