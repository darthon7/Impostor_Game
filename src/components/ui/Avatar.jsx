import { motion } from 'framer-motion';

export default function Avatar({ name, color, size = 40, isImpostor, isHost, isEliminated, online }) {
  const initial = name ? name.charAt(0).toUpperCase() : '?';

  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      style={{
        position: 'relative',
        width: size,
        height: size,
        borderRadius: '50%',
        background: color || '#555',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontWeight: 700,
        fontSize: size * 0.4,
        color: '#fff',
        border: isImpostor ? '2px solid var(--color-impostor)' : '2px solid transparent',
        opacity: isEliminated ? 0.4 : 1,
        flexShrink: 0,
        boxShadow: isImpostor ? '0 0 10px rgba(255,48,64,0.4)' : 'none',
      }}
    >
      {initial}
      {online !== false && !isEliminated && (
        <span
          style={{
            position: 'absolute', bottom: 0, right: 0,
            width: size * 0.25, height: size * 0.25,
            borderRadius: '50%', background: '#00c853',
            border: '2px solid var(--color-bg-primary)',
          }}
        />
      )}
      {isHost && (
        <span
          style={{
            position: 'absolute', top: -2, right: -2,
            fontSize: size * 0.25,
          }}
        >
          👑
        </span>
      )}
    </motion.div>
  );
}
