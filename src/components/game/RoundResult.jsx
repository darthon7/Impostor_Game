import { motion } from 'framer-motion';
import { CheckCircle, XCircle, UserX } from 'lucide-react';
import Button from '../ui/Button';

export default function RoundResult({ result, players, onNextRound, isLastRound, onFinish, isHost }) {
  const eliminatedPlayer = players?.find((p) => p.id === result?.eliminatedPlayer);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      style={{
        textAlign: 'center', width: '100%',
      }}
    >
      {result?.impostorCaught ? (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 10, stiffness: 200 }}
        >
          <CheckCircle size={64} color="var(--color-friend)" style={{ margin: '0 auto 1rem' }} />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-friend)', marginBottom: '0.5rem' }}>
            ¡Impostor Descubierto!
          </h2>
        </motion.div>
      ) : (
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', damping: 10, stiffness: 200 }}
        >
          {result?.eliminatedPlayer ? (
            <>
              <XCircle size={64} color="var(--color-impostor)" style={{ margin: '0 auto 1rem' }} />
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-impostor)', marginBottom: '0.5rem' }}>
                ¡Inocente Eliminado!
              </h2>
            </>
          ) : (
            <>
              <UserX size={64} color="var(--color-accent-amber)" style={{ margin: '0 auto 1rem' }} />
              <h2 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--color-accent-amber)', marginBottom: '0.5rem' }}>
                Empate - Nadie fue eliminado
              </h2>
            </>
          )}
        </motion.div>
      )}

      {eliminatedPlayer && (
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.75rem',
          padding: '0.75rem 1.5rem',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 'var(--radius-md)',
          marginTop: '1rem',
        }}>
          <div style={{
            width: 40, height: 40, borderRadius: '50%',
            background: eliminatedPlayer.avatarColor || '#555',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontWeight: 600, color: '#fff',
          }}>
            {eliminatedPlayer.name?.charAt(0) || '?'}
          </div>
          <div style={{ textAlign: 'left' }}>
            <p style={{ fontWeight: 600 }}>{eliminatedPlayer.name}</p>
            <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
              {result?.impostorCaught ? 'Era el Impostor' : 'Era inocente'}
            </p>
          </div>
        </div>
      )}

      <div style={{ marginTop: '2rem' }}>
        {isHost ? (
          <Button
            variant="primary"
            size="lg"
            onClick={isLastRound ? onFinish : onNextRound}
          >
            {isLastRound ? 'Ver Resultados Finales' : 'Siguiente Ronda'}
          </Button>
        ) : (
          <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.9rem' }}>
            {isLastRound
              ? 'Esperando a que el anfitrión finalice la partida...'
              : 'Esperando a que el anfitrión inicie la siguiente ronda...'}
          </p>
        )}
      </div>
    </motion.div>
  );
}
