import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';

export default function Scoreboard({ players, currentPlayerId }) {
  const sorted = [...(players || [])].sort((a, b) => (b.score || 0) - (a.score || 0));

  const getMedal = (index) => {
    if (index === 0) return '🥇';
    if (index === 1) return '🥈';
    if (index === 2) return '🥉';
    return null;
  };

  return (
    <div style={{ width: '100%' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: '0.5rem',
        marginBottom: '1rem',
      }}>
        <Trophy size={20} color="var(--color-accent)" />
        <h3 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Puntuación</h3>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
        {sorted.map((player, index) => (
          <motion.div
            key={player.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.05 }}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.5rem',
              padding: '0.5rem 0.75rem',
              background: player.id === currentPlayerId
                ? 'rgba(255,193,7,0.08)'
                : 'transparent',
              borderRadius: 'var(--radius-sm)',
            }}
          >
            <span style={{ width: '1.5rem', textAlign: 'center', fontSize: '1rem' }}>
              {getMedal(index) || `#${index + 1}`}
            </span>
            <div style={{
              width: 28, height: 28, borderRadius: '50%',
              background: player.avatarColor || '#555',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontWeight: 600, fontSize: '0.7rem', color: '#fff',
              flexShrink: 0,
            }}>
              {player.name?.charAt(0) || '?'}
            </div>
            <span style={{
              flex: 1, fontSize: '0.875rem',
              fontWeight: player.id === currentPlayerId ? 600 : 400,
              color: player.id === currentPlayerId ? 'var(--color-accent)' : 'var(--color-text-primary)',
            }}>
              {player.name}
              {player.id === currentPlayerId && ' (tú)'}
            </span>
            <span style={{
              fontWeight: 700, fontSize: '1rem',
              color: 'var(--color-accent)',
            }}>
              {player.score || 0} pts
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
