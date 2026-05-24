import { motion } from 'framer-motion';
import { Eye, EyeOff } from 'lucide-react';

export default function PlayerCard({ word, isImpostor, onReveal, revealed, hint, letterHint }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5, rotateY: 180 }}
      animate={revealed ? {
        opacity: 1, scale: 1, rotateY: 0,
      } : {
        opacity: 1, scale: 1,
      }}
      transition={{ type: 'spring', damping: 15, stiffness: 200 }}
      style={{
        perspective: '1000px',
        width: '100%', maxWidth: '320px',
        margin: '0 auto',
      }}
    >
      <motion.div
        style={{
          padding: '2.5rem 2rem',
          borderRadius: 'var(--radius-lg)',
          background: isImpostor
            ? 'linear-gradient(135deg, rgba(255,48,64,0.15), rgba(255,0,0,0.08))'
            : 'linear-gradient(135deg, rgba(0,200,83,0.15), rgba(0,230,118,0.08))',
          border: isImpostor
            ? '2px solid rgba(255,48,64,0.3)'
            : '2px solid rgba(0,200,83,0.3)',
          textAlign: 'center',
          boxShadow: isImpostor
            ? '0 0 30px rgba(255,48,64,0.2)'
            : '0 0 30px rgba(0,200,83,0.2)',
        }}
      >
        {!revealed ? (
          <div
            style={{
              display: 'flex', flexDirection: 'column',
              alignItems: 'center', gap: '1rem', cursor: 'pointer',
            }}
            onClick={onReveal}
          >
            <EyeOff size={32} color="var(--color-text-muted)" />
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.875rem' }}>
              Toca para revelar tu carta
            </p>
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
            <Eye size={24} color={isImpostor ? 'var(--color-impostor)' : 'var(--color-friend)'} />
            {isImpostor ? (
              <>
                <h2 style={{
                  fontSize: '1.75rem', fontWeight: 800,
                  color: 'var(--color-impostor)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.05em',
                  marginBottom: '0.5rem',
                }}>
                  Eres el Impostor
                </h2>
                
                {letterHint && word && (
                  <div style={{
                    padding: '0.75rem 1rem',
                    background: 'rgba(255,48,64,0.1)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(255,48,64,0.2)',
                    width: '100%',
                    marginBottom: '0.5rem',
                  }}>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.7rem', marginBottom: '0.25rem' }}>
                      Pista de letra:
                    </p>
                    <p style={{ color: 'var(--color-accent)', fontWeight: 700, fontSize: '1.15rem' }}>
                      La palabra empieza con: "{word.charAt(0).toUpperCase()}"
                    </p>
                  </div>
                )}

                {hint && (
                  <div style={{
                    padding: '0.75rem 1rem',
                    background: 'rgba(255,48,64,0.1)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid rgba(255,48,64,0.2)',
                    width: '100%',
                    marginBottom: '0.5rem',
                  }}>
                    <p style={{ color: 'var(--color-text-muted)', fontSize: '0.7rem', marginBottom: '0.25rem' }}>
                      Pista recibida:
                    </p>
                    <p style={{ color: 'var(--color-accent)', fontWeight: 600, fontSize: '1rem', fontStyle: 'italic' }}>
                      "{hint}"
                    </p>
                  </div>
                )}
                
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                  No conoces la palabra secreta. ¡Disimula!
                </p>
              </>
            ) : (
              <>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                  Tu palabra secreta es:
                </p>
                <h2 style={{
                  fontSize: '2rem', fontWeight: 800,
                  color: 'var(--color-friend)',
                  textTransform: 'uppercase',
                  letterSpacing: '0.1em',
                }}>
                  {word}
                </h2>
                <p style={{ color: 'var(--color-text-muted)', fontSize: '0.75rem' }}>
                  No compartas esta palabra con nadie
                </p>
              </>
            )}
          </div>
        )}
      </motion.div>

      <p style={{
        textAlign: 'center', marginTop: '1rem',
        color: 'var(--color-text-muted)', fontSize: '0.75rem',
      }}>
        {revealed
          ? 'Memoriza tu rol. Cierra esta carta cuando estés listo.'
          : 'Tu carta está sellada. Nadie más puede verla.'}
      </p>
    </motion.div>
  );
}
