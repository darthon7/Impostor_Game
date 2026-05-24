import { motion } from 'framer-motion';

export default function Button({ children, variant = 'primary', size = 'md', fullWidth, disabled, onClick, type = 'button', className = '' }) {
  const baseStyles = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '0.5rem',
    fontWeight: 600,
    borderRadius: 'var(--radius-md)',
    border: 'none',
    cursor: disabled ? 'not-allowed' : 'pointer',
    transition: 'all 0.25s ease',
    textDecoration: 'none',
    opacity: disabled ? 0.5 : 1,
  };

  const variants = {
    primary: {
      background: 'linear-gradient(135deg, #f0500e, #ff7300)',
      color: '#ffffff',
      boxShadow: '0 4px 15px rgba(240, 80, 14, 0.3)',
    },
    secondary: {
      background: 'var(--color-surface)',
      color: 'var(--color-text-primary)',
      border: '1px solid var(--color-border)',
    },
    ghost: {
      background: 'transparent',
      color: 'var(--color-text-secondary)',
    },
    danger: {
      background: 'linear-gradient(135deg, #ff3040, #d50000)',
      color: '#ffffff',
      boxShadow: '0 4px 15px rgba(255, 48, 64, 0.3)',
    },
    success: {
      background: 'linear-gradient(135deg, #00c853, #00e676)',
      color: '#0a0a0a',
      boxShadow: '0 4px 15px rgba(0, 200, 83, 0.3)',
    },
  };

  const sizes = {
    sm: { padding: '0.4rem 1rem', fontSize: '0.875rem' },
    md: { padding: '0.75rem 1.5rem', fontSize: '1rem' },
    lg: { padding: '1rem 2rem', fontSize: '1.125rem' },
    xl: { padding: '1.25rem 2.5rem', fontSize: '1.25rem' },
  };

  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.03 }}
      whileTap={disabled ? {} : { scale: 0.97 }}
      type={type}
      onClick={onClick}
      disabled={disabled}
      style={{
        ...baseStyles,
        ...variants[variant],
        ...sizes[size],
        width: fullWidth ? '100%' : 'auto',
      }}
      className={className}
    >
      {children}
    </motion.button>
  );
}
