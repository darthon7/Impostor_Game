import { motion } from 'framer-motion';

export default function Card({ children, variant = 'default', padding = 'lg', className = '' }) {
  const variants = {
    default: {
      background: 'var(--color-bg-card)',
      border: '1px solid var(--color-border)',
    },
    glass: {
      background: 'rgba(255,255,255,0.03)',
      backdropFilter: 'blur(10px)',
      border: '1px solid rgba(255,255,255,0.08)',
    },
    accent: {
      background: 'linear-gradient(135deg, rgba(255,193,7,0.1), rgba(255,152,0,0.05))',
      border: '1px solid rgba(255,193,7,0.2)',
    },
    impostor: {
      background: 'linear-gradient(135deg, rgba(255,48,64,0.1), rgba(255,0,0,0.05))',
      border: '1px solid rgba(255,48,64,0.2)',
    },
    friend: {
      background: 'linear-gradient(135deg, rgba(0,200,83,0.1), rgba(0,230,118,0.05))',
      border: '1px solid rgba(0,200,83,0.2)',
    },
  };

  const paddings = {
    sm: '1rem',
    md: '1.25rem',
    lg: '1.5rem',
    xl: '2rem',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        ...variants[variant],
        borderRadius: 'var(--radius-lg)',
        padding: paddings[padding],
        boxShadow: 'var(--shadow-sm)',
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
