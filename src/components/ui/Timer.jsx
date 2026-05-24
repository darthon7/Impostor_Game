import { motion } from 'framer-motion';
import { Clock } from 'lucide-react';

export default function Timer({ seconds, isRunning, size = 'md' }) {
  const sizes = {
    sm: { fontSize: '1rem', padding: '0.25rem 0.75rem' },
    md: { fontSize: '1.5rem', padding: '0.5rem 1rem' },
    lg: { fontSize: '2rem', padding: '0.75rem 1.5rem' },
  };

  const isLow = seconds <= 10;

  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const display = `${minutes}:${secs.toString().padStart(2, '0')}`;

  return (
    <motion.div
      animate={isLow ? { scale: [1, 1.05, 1] } : {}}
      transition={{ repeat: Infinity, duration: 1 }}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: '0.5rem',
        ...sizes[size],
        background: isLow ? 'rgba(255,48,64,0.15)' : 'rgba(255,255,255,0.05)',
        border: `1px solid ${isLow ? 'rgba(255,48,64,0.3)' : 'var(--color-border)'}`,
        borderRadius: 'var(--radius-md)',
        color: isLow ? 'var(--color-impostor)' : 'var(--color-text-primary)',
        fontWeight: 700,
        fontVariantNumeric: 'tabular-nums',
      }}
    >
      <Clock size={size === 'sm' ? 14 : size === 'lg' ? 22 : 18} />
      {display}
    </motion.div>
  );
}
