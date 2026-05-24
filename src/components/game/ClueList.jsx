import { motion } from 'framer-motion';
import { MessageSquare } from 'lucide-react';

export default function ClueList({ clues, players }) {
  const playerMap = {};
  players?.forEach((p) => { playerMap[p.id] = p; });

  const clueEntries = Object.entries(clues || {});

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', width: '100%' }}>
      {clueEntries.length === 0 ? (
        <p style={{
          textAlign: 'center', color: 'var(--color-text-muted)',
          padding: '2rem', fontSize: '0.875rem',
        }}>
          No hay pistas aún. La ronda comenzará pronto.
        </p>
      ) : (
        clueEntries.map(([playerId, clue], index) => {
          const player = playerMap[playerId];
          return (
            <motion.div
              key={playerId}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.75rem',
                padding: '0.75rem 1rem',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
              }}
            >
              <div
                style={{
                  width: 32, height: 32, borderRadius: '50%',
                  background: player?.avatarColor || '#555',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 600, fontSize: '0.75rem', color: '#fff',
                  flexShrink: 0,
                }}
              >
                {player?.name?.charAt(0) || '?'}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{
                  fontSize: '0.75rem',
                  color: 'var(--color-text-muted)',
                  marginBottom: '0.125rem',
                }}>
                  {player?.name || 'Desconocido'}
                </p>
                <p style={{
                  fontSize: '0.95rem',
                  color: 'var(--color-text-primary)',
                  wordBreak: 'break-word',
                }}>
                  {clue.text}
                </p>
              </div>
              <MessageSquare size={14} color="var(--color-text-muted)" />
            </motion.div>
          );
        })
      )}
    </div>
  );
}
