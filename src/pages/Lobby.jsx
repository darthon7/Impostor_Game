import { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Copy, Check, Settings, Play, Users, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';
import Card from '../components/ui/Card';
import PlayerList from '../components/game/PlayerList';
import { useRoom } from '../hooks/useRoom';
import { usePresence } from '../hooks/usePresence';
import { useAuth } from '../hooks/useAuth';
import { updateSettings, updateRoom, leaveRoom } from '../services/roomService';
import { startGame } from '../services/gameService';
import { copyToClipboard } from '../utils/helpers';
import Modal from '../components/ui/Modal';

export default function Lobby() {
  const { roomId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();
  const playerId = user?.uid || location.state?.playerId || '';
  const [playerName] = useState(() => {
    return location.state?.playerName || localStorage.getItem('impostor_playerName') || '';
  });
  const { room, players } = useRoom(roomId);
  usePresence(roomId, playerId);

  const [copied, setCopied] = useState(false);
  const [starting, setStarting] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showExitModal, setShowExitModal] = useState(false);

  const handleLeaveRoom = async () => {
    try {
      await leaveRoom(roomId, playerId);
    } catch (err) {
      console.error('Error leaving room:', err);
    }
    navigate('/');
  };

  const isHost = players.some((p) => p.id === playerId && p.isHost);
  const canStart = players.length >= 3 && isHost && room?.status === 'waiting';

  const handleCopyCode = async () => {
    const success = await copyToClipboard(roomId || '');
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleStartGame = async () => {
    if (!canStart) return;
    setStarting(true);
    try {
      await startGame(roomId, room?.settings?.category);
      navigate(`/game/${roomId}`, {
        state: { playerName, playerId },
        replace: true,
      });
    } catch (err) {
      console.error('Failed to start game:', err);
    } finally {
      setStarting(false);
    }
  };

  const handleUpdateSettings = async (newSettings) => {
    await updateSettings(roomId, newSettings);
    setShowSettings(false);
  };

  if (room?.status === 'playing') {
    navigate(`/game/${roomId}`, { state: { playerName, playerId }, replace: true });
    return null;
  }

  return (
    <div style={{
      minHeight: '100vh', padding: '2rem',
      display: 'flex', flexDirection: 'column',
      maxWidth: '600px', margin: '0 auto',
    }}>
      <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}>
        <Button variant="ghost" size="sm" onClick={() => setShowExitModal(true)} style={{ marginBottom: '1rem' }}>
          <ArrowLeft size={18} /> Salir
        </Button>

        <div style={{
          display: 'flex', justifyContent: 'space-between', alignItems: 'center',
          marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem',
        }}>
          <div>
            <h1 style={{ fontSize: '1.5rem', fontWeight: 700 }}>Sala de Espera</h1>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.25rem',
              color: 'var(--color-text-secondary)', fontSize: '0.875rem',
            }}>
              <Users size={16} />
              <span>{players.length} / {room?.settings?.maxPlayers || 10} jugadores</span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.5rem 1rem', background: 'rgba(255,255,255,0.05)',
              borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)',
            }}>
              <span style={{ fontWeight: 600, letterSpacing: '0.2em', fontSize: '1.125rem' }}>
                {roomId}
              </span>
              <button
                onClick={handleCopyCode}
                style={{ color: copied ? 'var(--color-friend)' : 'var(--color-text-muted)' }}
              >
                {copied ? <Check size={18} /> : <Copy size={18} />}
              </button>
            </div>
          </div>
        </div>

        {isHost && (
          <div style={{ marginBottom: '1rem' }}>
            <Button variant="ghost" size="sm" onClick={() => setShowSettings(!showSettings)}>
              <Settings size={16} /> Configuración
            </Button>
          </div>
        )}

        {showSettings && isHost && (
          <Card variant="glass" padding="md" className="animate-slide-up">
            <h3 style={{ fontWeight: 600, marginBottom: '1rem' }}>Configuración de Partida</h3>
            <SettingsPanel settings={room?.settings} onSave={handleUpdateSettings} onCancel={() => setShowSettings(false)} />
          </Card>
        )}

        <Card variant="default" padding="md">
          <PlayerList players={players} currentPlayerId={playerId} />
        </Card>

        <div style={{ marginTop: '1.5rem', textAlign: 'center' }}>
          {!canStart && !isHost && (
            <p style={{ color: 'var(--color-text-muted)', marginBottom: '1rem' }}>
              Esperando a que el anfitrión inicie la partida...
            </p>
          )}
          {isHost && players.length < 3 && (
            <p style={{ color: 'var(--color-accent-amber)', marginBottom: '1rem', fontSize: '0.875rem' }}>
              Se necesitan al menos 3 jugadores para iniciar
            </p>
          )}
          {canStart && (
            <Button
              variant="primary"
              size="lg"
              onClick={handleStartGame}
              disabled={starting}
            >
              <Play size={20} />
              {starting ? 'Iniciando...' : 'Iniciar Partida'}
            </Button>
          )}
        </div>
      </motion.div>

      <Modal
        isOpen={showExitModal}
        onClose={() => setShowExitModal(false)}
        title="¿Abandonar sala?"
      >
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '1.5rem' }}>
          ¿Estás seguro de que deseas salir de la sala de espera?
        </p>
        <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
          <Button variant="secondary" onClick={() => setShowExitModal(false)}>
            Cancelar
          </Button>
          <Button variant="danger" onClick={handleLeaveRoom}>
            Salir
          </Button>
        </div>
      </Modal>
    </div>
  );
}

function SettingsPanel({ settings, onSave, onCancel }) {
  const [local, setLocal] = useState(() => ({
    difficulty: 'medio',
    letterHint: true,
    multiImpostor: false,
    category: 'mixto',
    ...settings
  }));

  if (!settings) return null;

  const categories = [
    { value: 'animales', label: 'Animales' },
    { value: 'comida', label: 'Comida' },
    { value: 'paises', label: 'Países' },
    { value: 'peliculas', label: 'Películas' },
    { value: 'lugares', label: 'Lugares' },
    { value: 'deportes', label: 'Deportes' },
    { value: 'musica', label: 'Música' },
    { value: 'tecnologia', label: 'Tecnología' },
    { value: 'mixto', label: 'Mixto' },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div>
        <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '0.25rem' }}>
          Categoría
        </label>
        <select
          value={local.category || 'mixto'}
          onChange={(e) => setLocal({ ...local, category: e.target.value })}
          style={{ width: '100%', padding: '0.5rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--color-border)', background: 'var(--color-surface)', color: 'var(--color-text-primary)' }}
        >
          {categories.map((c) => (
            <option key={c.value} value={c.value}>{c.label}</option>
          ))}
        </select>
      </div>

      {/* Nivel de Dificultad */}
      <div>
        <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '0.5rem' }}>
          Nivel de Dificultad
        </label>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {[
            { value: 'facil', label: 'Fácil', desc: 'El impostor debe sobrevivir a una sola ronda de votos para ganar' },
            { value: 'medio', label: 'Medio', desc: 'El impostor debe sobrevivir a dos rondas de votos para ganar', recommended: true },
            { value: 'dificil', label: 'Difícil', desc: 'El impostor debe sobrevivir a tres rondas de votos para ganar' }
          ].map((opt) => (
            <label
              key={opt.value}
              style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                background: local.difficulty === opt.value ? 'rgba(255, 152, 0, 0.1)' : 'rgba(255, 255, 255, 0.03)',
                border: local.difficulty === opt.value ? '2px solid var(--color-accent)' : '2px solid var(--color-border)',
                borderRadius: 'var(--radius-md)',
                cursor: 'pointer',
                transition: 'all 0.2s',
              }}
            >
              <input
                type="radio"
                name="difficulty"
                value={opt.value}
                checked={local.difficulty === opt.value}
                onChange={() => setLocal({ ...local, difficulty: opt.value })}
                style={{ marginTop: '0.2rem', accentColor: 'var(--color-accent)' }}
              />
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontWeight: 600, fontSize: '0.9rem', color: local.difficulty === opt.value ? 'var(--color-accent)' : 'var(--color-text-primary)' }}>
                    {opt.label}
                  </span>
                  {opt.recommended && (
                    <span style={{
                      fontSize: '0.65rem',
                      background: '#4caf50',
                      color: '#fff',
                      padding: '0.1rem 0.4rem',
                      borderRadius: 'var(--radius-sm)',
                      fontWeight: 700,
                      textTransform: 'uppercase'
                    }}>
                      Recomendada
                    </span>
                  )}
                </div>
                <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0.1rem 0 0 0', lineHeight: '1.25' }}>
                  {opt.desc}
                </p>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Opciones switches */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-secondary)', display: 'block', marginBottom: '0.25rem' }}>
          Opciones Especiales
        </label>
        
        {/* Pista de letra */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0.75rem 1rem',
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)'
        }}>
          <div style={{ flex: 1, marginRight: '1rem' }}>
            <p style={{ fontWeight: 600, fontSize: '0.875rem', margin: 0 }}>Pista de letra al impostor</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0.1rem 0 0 0', lineHeight: '1.2' }}>
              El impostor verá la primera letra de la palabra secreta
            </p>
          </div>
          <label style={{
            position: 'relative',
            display: 'inline-block',
            width: '44px',
            height: '24px',
            cursor: 'pointer',
            flexShrink: 0
          }}>
            <input
              type="checkbox"
              checked={local.letterHint !== false}
              onChange={(e) => setLocal({ ...local, letterHint: e.target.checked })}
              style={{ opacity: 0, width: 0, height: 0 }}
            />
            <span style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: local.letterHint !== false ? '#4caf50' : '#333',
              transition: '0.3s',
              borderRadius: '24px'
            }} />
            <span style={{
              position: 'absolute',
              height: '18px', width: '18px',
              left: local.letterHint !== false ? '22px' : '4px',
              bottom: '3px',
              backgroundColor: 'white',
              transition: '0.3s',
              borderRadius: '50%'
            }} />
          </label>
        </div>

        {/* Múltiples impostores */}
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          padding: '0.75rem 1rem',
          background: 'rgba(255, 255, 255, 0.03)',
          border: '1px solid var(--color-border)',
          borderRadius: 'var(--radius-md)'
        }}>
          <div style={{ flex: 1, marginRight: '1rem' }}>
            <p style={{ fontWeight: 600, fontSize: '0.875rem', margin: 0 }}>Múltiples impostores</p>
            <p style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', margin: '0.1rem 0 0 0', lineHeight: '1.2' }}>
              Si hay 6+ jugadores, puede haber 2 impostores
            </p>
          </div>
          <label style={{
            position: 'relative',
            display: 'inline-block',
            width: '44px',
            height: '24px',
            cursor: 'pointer',
            flexShrink: 0
          }}>
            <input
              type="checkbox"
              checked={!!local.multiImpostor}
              onChange={(e) => setLocal({ ...local, multiImpostor: e.target.checked })}
              style={{ opacity: 0, width: 0, height: 0 }}
            />
            <span style={{
              position: 'absolute',
              top: 0, left: 0, right: 0, bottom: 0,
              backgroundColor: local.multiImpostor ? '#4caf50' : '#333',
              transition: '0.3s',
              borderRadius: '24px'
            }} />
            <span style={{
              position: 'absolute',
              height: '18px', width: '18px',
              left: local.multiImpostor ? '22px' : '4px',
              bottom: '3px',
              backgroundColor: 'white',
              transition: '0.3s',
              borderRadius: '50%'
            }} />
          </label>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.5rem' }}>
        <Button variant="secondary" size="sm" fullWidth onClick={onCancel}>Cancelar</Button>
        <Button variant="primary" size="sm" fullWidth onClick={() => onSave(local)}>Guardar</Button>
      </div>
    </div>
  );
}
