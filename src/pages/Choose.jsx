import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Plus, LogIn, User } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import { createRoom, joinRoom } from '../services/roomService';
import { useAuth } from '../hooks/useAuth';

export default function Choose() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [playerName, setPlayerName] = useState(() => localStorage.getItem('impostor_playerName') || '');
  const [roomCode, setRoomCode] = useState('');
  const [mode, setMode] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCreate = async () => {
    if (!playerName.trim()) { setError('Ingresa tu nombre'); return; }
    setLoading(true);
    setError('');
    try {
      localStorage.setItem('impostor_playerName', playerName.trim());
      const code = await createRoom(playerName.trim(), user.uid);
      navigate(`/lobby/${code}`, { state: { playerName: playerName.trim(), playerId: user.uid } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleJoin = async () => {
    if (!playerName.trim()) { setError('Ingresa tu nombre'); return; }
    if (!roomCode.trim()) { setError('Ingresa el código de sala'); return; }
    setLoading(true);
    setError('');
    try {
      localStorage.setItem('impostor_playerName', playerName.trim());
      await joinRoom(roomCode.trim().toUpperCase(), playerName.trim(), user.uid);
      navigate(`/lobby/${roomCode.trim().toUpperCase()}`, { state: { playerName: playerName.trim(), playerId: user.uid } });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '2rem',
    }}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ width: '100%', maxWidth: '500px' }}
      >
        <h1 style={{
          fontSize: '2rem', fontWeight: 800, textAlign: 'center',
          marginBottom: '0.5rem',
        }}>
          {mode === 'create' ? 'Crear Sala' : mode === 'join' ? 'Unirse a Sala' : 'Elegir Modo'}
        </h1>
        <p style={{ textAlign: 'center', color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
          {mode === null ? '¿Qué deseas hacer?' : 'Completa los datos para comenzar'}
        </p>

        {error && (
          <p style={{ color: 'var(--color-impostor)', fontSize: '0.875rem', marginBottom: '1rem', textAlign: 'center' }}>
            {error}
          </p>
        )}

        <div style={{
          background: 'var(--color-bg-secondary)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-lg)',
          padding: '2rem',
        }}>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.875rem', color: 'var(--color-text-secondary)', marginBottom: '0.5rem' }}>
              <User size={14} style={{ marginRight: '0.25rem', verticalAlign: 'middle' }} />
              Tu nombre
            </label>
            <input
              type="text"
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder="Ej: Carlos"
              maxLength={20}
              style={{ width: '100%' }}
              autoFocus
            />
          </div>

          {mode === null && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <Button variant="primary" size="lg" fullWidth onClick={() => setMode('create')}>
                <Plus size={20} />
                Crear Sala
              </Button>
              <Button variant="secondary" size="lg" fullWidth onClick={() => setMode('join')}>
                <LogIn size={20} />
                Unirse a Sala
              </Button>
            </div>
          )}

          {mode === 'create' && (
            <Button variant="primary" size="lg" fullWidth onClick={handleCreate} disabled={loading}>
              {loading ? 'Creando...' : 'Crear Sala'}
            </Button>
          )}

          {mode === 'join' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <input
                type="text"
                value={roomCode}
                onChange={(e) => setRoomCode(e.target.value.toUpperCase())}
                placeholder="Código de sala (ej: ABC123)"
                maxLength={6}
                style={{ width: '100%', textAlign: 'center', fontSize: '1.25rem', letterSpacing: '0.2em', textTransform: 'uppercase' }}
              />
              <Button variant="primary" size="lg" fullWidth onClick={handleJoin} disabled={loading}>
                {loading ? 'Uniendo...' : 'Unirse'}
              </Button>
            </div>
          )}

          {mode !== null && (
            <Button
              variant="ghost"
              size="sm"
              fullWidth
              onClick={() => { setMode(null); setError(''); }}
              style={{ marginTop: '1rem' }}
            >
              Volver
            </Button>
          )}
        </div>
      </motion.div>
    </div>
  );
}
