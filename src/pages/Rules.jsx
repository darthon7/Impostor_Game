import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ChevronDown, ChevronUp, ArrowLeft } from 'lucide-react';
import Button from '../components/ui/Button';

function Section({ title, icon, children, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div style={{
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
    }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          width: '100%', padding: '1rem 1.25rem',
          display: 'flex', alignItems: 'center', gap: '0.75rem',
          fontWeight: 600, fontSize: '1rem',
          background: open ? 'rgba(255,255,255,0.03)' : 'transparent',
          transition: 'background 0.2s',
        }}
      >
        <span style={{ fontSize: '1.25rem' }}>{icon}</span>
        <span style={{ flex: 1, textAlign: 'left' }}>{title}</span>
        {open ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
      </button>
      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          style={{ padding: '0 1.25rem 1.25rem' }}
        >
          {children}
        </motion.div>
      )}
    </div>
  );
}

export default function Rules() {
  const navigate = useNavigate();

  return (
    <div style={{
      minHeight: '100vh', padding: '2rem', maxWidth: '700px', margin: '0 auto',
    }}>
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} style={{ marginBottom: '1rem' }}>
        <ArrowLeft size={18} /> Volver
      </Button>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <h1 style={{ fontSize: '2rem', fontWeight: 800, marginBottom: '0.5rem' }}>
          Reglas del Juego
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
          Todo lo que necesitas saber para convertirte en un maestro del engaño.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          <Section title="Objetivo del Juego" icon="🎯" defaultOpen>
            <p style={{ color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
              <strong>El Impostor</strong> es un juego de deducción social donde los jugadores reciben una palabra secreta,
              excepto el impostor. Los amigos deben dar pistas para demostrar que conocen la palabra sin revelarla,
              mientras el impostor intenta engañar a todos. Al final de cada ronda, se vota para eliminar al sospechoso.
            </p>
          </Section>

          <Section title="Roles" icon="🎭" defaultOpen>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', background: 'rgba(0,200,83,0.08)', border: '1px solid rgba(0,200,83,0.2)' }}>
                <h3 style={{ fontWeight: 600, color: 'var(--color-friend)', marginBottom: '0.25rem' }}>Amigos (Ciudadanos)</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                  Conocen la palabra secreta. Deben dar pistas que demuestren que la saben sin decirla directamente.
                  Trabajan juntos para descubrir al impostor.
                </p>
              </div>
              <div style={{ padding: '1rem', borderRadius: 'var(--radius-md)', background: 'rgba(255,48,64,0.08)', border: '1px solid rgba(255,48,64,0.2)' }}>
                <h3 style={{ fontWeight: 600, color: 'var(--color-impostor)', marginBottom: '0.25rem' }}>Impostor</h3>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                  No conoce la palabra secreta. Debe fingir que la sabe, dar pistas creíbles y evitar ser descubierto.
                  Su objetivo es sobrevivir a todas las rondas.
                </p>
              </div>
            </div>
          </Section>

          <Section title="Fases de Cada Ronda" icon="🔄" defaultOpen>
            <ol style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8, paddingLeft: '1.25rem' }}>
              <li><strong>Carta Secreta:</strong> Cada jugador ve su rol y la palabra (o "Eres el Impostor"). Memorízalo y no lo compartas.</li>
              <li><strong>Pistas (por turnos):</strong> Cada jugador da una pista verbal o escrita. Los amigos demuestran que conocen la palabra; el impostor improvisa.</li>
              <li><strong>Debate:</strong> Discusión libre donde se analizan las pistas. Todos pueden hablar y señalar sospechosos.</li>
              <li><strong>Votación:</strong> Votación secreta simultánea. Todos eligen a quién creen que es el impostor.</li>
              <li><strong>Resolución:</strong> Se revela el votado. Si era el impostor, los amigos ganan la ronda. Si no, o hay empate, el impostor sobrevive.</li>
            </ol>
          </Section>

          <Section title="Reglas Especiales" icon="⚠️">
            <ul style={{ color: 'var(--color-text-secondary)', lineHeight: 1.8, paddingLeft: '1.25rem' }}>
              <li><strong>Empate:</strong> Si hay empate en la votación, nadie es eliminado. El impostor sobrevive automáticamente.</li>
              <li><strong>No mostrar tu carta:</strong> Nunca enseñes tu pantalla a otros jugadores.</li>
              <li><strong>Pistas equilibradas:</strong> No des pistas demasiado obvias (revelan la palabra al impostor) ni demasiado vagas (te vuelves sospechoso).</li>
              <li><strong>Mínimo de jugadores:</strong> Se necesitan al menos 3 jugadores para iniciar una partida.</li>
            </ul>
          </Section>

          <Section title="Sistema de Puntuación" icon="🏆">
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <th style={{ padding: '0.5rem', textAlign: 'left' }}>Evento</th>
                    <th style={{ padding: '0.5rem', textAlign: 'right' }}>Puntos</th>
                  </tr>
                </thead>
                <tbody>
                  <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '0.5rem' }}>Amigo: Vota correctamente al impostor</td>
                    <td style={{ padding: '0.5rem', textAlign: 'right', fontWeight: 600, color: 'var(--color-friend)' }}>+3</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '0.5rem' }}>Amigo: Sobrevive la ronda</td>
                    <td style={{ padding: '0.5rem', textAlign: 'right', fontWeight: 600, color: 'var(--color-friend)' }}>+1</td>
                  </tr>
                  <tr style={{ borderBottom: '1px solid var(--color-border)' }}>
                    <td style={{ padding: '0.5rem' }}>Impostor: Sobrevive una ronda</td>
                    <td style={{ padding: '0.5rem', textAlign: 'right', fontWeight: 600, color: 'var(--color-impostor)' }}>+5</td>
                  </tr>
                  <tr>
                    <td style={{ padding: '0.5rem' }}>Impostor: Sobrevive todas las rondas</td>
                    <td style={{ padding: '0.5rem', textAlign: 'right', fontWeight: 600, color: 'var(--color-impostor)' }}>+10</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Section>

          <Section title="Consejos Rápidos" icon="💡">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', background: 'rgba(0,200,83,0.06)' }}>
                <p style={{ color: 'var(--color-friend)', fontWeight: 600, marginBottom: '0.25rem' }}>Para Amigos</p>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>Da pistas que el impostor no pueda adivinar fácilmente. Usa sinónimos, características o asociaciones indirectas.</p>
              </div>
              <div style={{ padding: '0.75rem', borderRadius: 'var(--radius-sm)', background: 'rgba(255,48,64,0.06)' }}>
                <p style={{ color: 'var(--color-impostor)', fontWeight: 600, marginBottom: '0.25rem' }}>Para Impostor</p>
                <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.875rem' }}>Escucha las pistas de los demás y busca patrones. Tu objetivo es sonar convincente, no perfecto.</p>
              </div>
            </div>
          </Section>
        </div>
      </motion.div>
    </div>
  );
}
