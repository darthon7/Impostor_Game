import { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, UserX } from 'lucide-react';
import Button from '../ui/Button';

export default function VotePanel({ players, onVote, hasVoted, currentPlayerId }) {
  const [selected, setSelected] = useState(null);

  const activePlayers = players.filter((p) =>
    p.id !== currentPlayerId && !p.isEliminated
  );

  const handleVote = () => {
    if (selected) {
      onVote(selected);
    }
  };

  return (
    <div style={{ width: '100%' }}>
      {hasVoted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          style={{
            textAlign: 'center', padding: '2rem',
            color: 'var(--color-text-muted)',
          }}
        >
          <Check size={40} style={{ margin: '0 auto 1rem', color: 'var(--color-friend)' }} />
          <p>Voto registrado. Espera a los demás jugadores.</p>
        </motion.div>
      ) : (
        <>
          <p style={{
            marginBottom: '1rem', fontWeight: 600,
            color: 'var(--color-text-secondary)',
          }}>
            ¿Quién crees que es el Impostor?
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {activePlayers.map((player) => (
              <motion.button
                key={player.id}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => setSelected(player.id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '0.75rem 1rem',
                  background: selected === player.id
                    ? 'rgba(255,48,64,0.15)'
                    : 'rgba(255,255,255,0.03)',
                  border: selected === player.id
                    ? '2px solid var(--color-impostor)'
                    : '2px solid var(--color-border)',
                  borderRadius: 'var(--radius-md)',
                  cursor: 'pointer',
                  textAlign: 'left',
                  width: '100%',
                }}
              >
                <div style={{
                  width: 36, height: 36, borderRadius: '50%',
                  background: player.avatarColor || '#555',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontWeight: 600, color: '#fff',
                  fontSize: '0.875rem',
                }}>
                  {player.name?.charAt(0) || '?'}
                </div>
                <span style={{ flex: 1, fontWeight: 500 }}>{player.name}</span>
                {selected === player.id && (
                  <UserX size={18} color="var(--color-impostor)" />
                )}
              </motion.button>
            ))}
          </div>
          <Button
            variant="danger"
            size="lg"
            fullWidth
            disabled={!selected}
            onClick={handleVote}
            style={{ marginTop: '1rem' }}
          >
            Votar {selected ? players.find(p => p.id === selected)?.name : ''}
          </Button>
        </>
      )}
    </div>
  );
}
