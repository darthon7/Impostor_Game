import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Play } from 'lucide-react';
import Button from '../components/ui/Button';
import { cleanupExpiredRooms } from '../services/roomService';
import impostorImg from '../assets/impostor.png';

export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    cleanupExpiredRooms();
  }, []);

  return (
    <div style={{ 
      minHeight: '100vh', 
      display: 'flex', 
      flexDirection: 'column',
      position: 'relative',
      overflow: 'hidden',
      background: '#000000'
    }}>

      <div style={{
        flex: 1, 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center',
        padding: '3rem 2rem', 
        position: 'relative',
        zIndex: 1
      }}>
        <div className="home-hero">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="home-left"
          >
            <h1 style={{
              fontSize: 'clamp(2.5rem, 8vw, 4.5rem)',
              fontWeight: 900,
              background: 'linear-gradient(135deg, #ffffff 0%, #ffc1a0 50%, #f0500e 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              letterSpacing: '-0.02em',
              lineHeight: 1.1,
              marginBottom: '1rem',
              filter: 'drop-shadow(0 4px 12px rgba(0, 0, 0, 0.5))',
            }}>
              El Impostor
            </h1>

            <p style={{
              fontSize: '1.15rem', 
              color: 'var(--color-text-secondary)',
              margin: '0 0 2.5rem 0',
              lineHeight: 1.6,
              fontWeight: 400,
            }}>
              Un emocionante juego multijugador de palabras y deducción social. Encuentra al mentiroso antes de que se infiltre por completo.
            </p>

            <motion.div
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.96 }}
              style={{ 
                marginBottom: '2.5rem',
                display: 'inline-block',
              }}
            >
              <Button
                variant="primary"
                size="xl"
                onClick={() => navigate('/choose')}
                style={{
                  boxShadow: '0 0 35px rgba(240, 80, 14, 0.3), inset 0 1px 0 rgba(255,255,255,0.3)',
                  fontWeight: 800,
                  letterSpacing: '0.05em',
                  padding: '1rem 3rem',
                }}
              >
                <Play size={20} style={{ marginRight: '0.5rem', fill: 'currentColor' }} />
                JUGAR AHORA
              </Button>
            </motion.div>

            <div style={{
              display: 'flex', 
              gap: '1.25rem', 
              justifyContent: 'center', 
              flexWrap: 'wrap',
              position: 'relative',
              zIndex: 2
            }}>
              <Button 
                variant="ghost" 
                size="md" 
                onClick={() => navigate('/rules')}
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 'var(--radius-full)',
                  padding: '0.6rem 1.5rem',
                  backdropFilter: 'blur(5px)',
                  transition: 'all 0.2s',
                }}
              >
                📖 Reglas del Juego
              </Button>
              <Button 
                variant="ghost" 
                size="md" 
                onClick={() => navigate('/tips')}
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  border: '1px solid rgba(255, 255, 255, 0.08)',
                  borderRadius: 'var(--radius-full)',
                  padding: '0.6rem 1.5rem',
                  backdropFilter: 'blur(5px)',
                  transition: 'all 0.2s',
                }}
              >
                💡 Consejos tácticos
              </Button>
            </div>
          </motion.div>

          {/* Right Column */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
            className="home-right"
          >
            <div
              style={{
                position: 'relative',
                zIndex: 2
              }}
            >
              <img 
                src={impostorImg} 
                alt="El Impostor" 
                className="home-logo-img"
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom badge */}
      <div style={{ display: 'flex', justifyContent: 'center', width: '100%', paddingBottom: '3rem' }}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          style={{
            display: 'inline-flex', 
            alignItems: 'center', 
            gap: '0.75rem',
            color: 'var(--color-accent)', 
            fontSize: '0.875rem',
            fontWeight: 600,
            background: 'rgba(240, 80, 14, 0.08)',
            border: '1px solid rgba(240, 80, 14, 0.2)',
            padding: '0.6rem 1.5rem',
            borderRadius: '9999px',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
            zIndex: 1,
          }}
        >
          <span style={{
            width: 8, 
            height: 8, 
            borderRadius: '50%',
            background: 'var(--color-accent)',
            display: 'inline-block',
            animation: 'pulse 1.5s infinite alternate'
          }} />
          <span>3-10 Jugadores · Partidas Rápidas · 100% Gratis</span>
        </motion.div>
      </div>
    </div>
  );
}
