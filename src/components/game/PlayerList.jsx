import { motion } from 'framer-motion';
import Avatar from '../ui/Avatar';

export default function PlayerList({ players, showRoles, currentPlayerId }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
      {players.map((player, index) => (
        <motion.div
          key={player.id}
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: index * 0.05 }}
          style={{
            display: 'flex', alignItems: 'center', gap: '0.75rem',
            padding: '0.6rem 0.75rem',
            background: player.id === currentPlayerId
              ? 'rgba(255,193,7,0.08)'
              : 'rgba(255,255,255,0.02)',
            borderRadius: 'var(--radius-md)',
            border: `1px solid ${player.id === currentPlayerId ? 'rgba(255,193,7,0.15)' : 'var(--color-border)'}`,
          }}
        >
          <Avatar
            name={player.name}
            color={player.avatarColor}
            size={34}
            isImpostor={showRoles && player.isImpostor}
            isHost={player.isHost}
            isEliminated={player.isEliminated}
            online={player.online}
          />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{
              fontWeight: 500,
              fontSize: '0.875rem',
              color: player.id === currentPlayerId
                ? 'var(--color-accent)'
                : 'var(--color-text-primary)',
              display: 'flex', alignItems: 'center', gap: '0.25rem',
            }}>
              {player.name}
              {player.id === currentPlayerId && (
                <span style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>(tú)</span>
              )}
              {player.isHost && (
                <span style={{ fontSize: '0.7rem', color: 'var(--color-accent-amber)' }}>👑</span>
              )}
            </p>
          </div>
          {showRoles && player.isImpostor && (
            <span style={{
              fontSize: '0.7rem', fontWeight: 600, color: 'var(--color-impostor)',
              padding: '0.15rem 0.5rem', borderRadius: 'var(--radius-sm)',
              background: 'rgba(255,48,64,0.15)',
            }}>
              Impostor
            </span>
          )}
          {player.isEliminated && (
            <span style={{
              fontSize: '0.7rem', fontWeight: 600, color: 'var(--color-text-muted)',
            }}>
              Eliminado
            </span>
          )}
        </motion.div>
      ))}
    </div>
  );
}
