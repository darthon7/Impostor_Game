import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Lightbulb, Shield, Swords, AlertTriangle, Star } from 'lucide-react';
import Button from '../components/ui/Button';

function TipCard({ icon, title, tips, color }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      style={{
        padding: '1.5rem',
        borderRadius: 'var(--radius-lg)',
        background: `linear-gradient(135deg, ${color}15, ${color}08)`,
        border: `1px solid ${color}30`,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
        <div style={{ color }}>{icon}</div>
        <h2 style={{ fontSize: '1.25rem', fontWeight: 700, color }}>{title}</h2>
      </div>
      <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', paddingLeft: '1.25rem' }}>
        {tips.map((tip, i) => (
          <li key={i} style={{ color: 'var(--color-text-secondary)', lineHeight: 1.5, fontSize: '0.9rem' }}>
            {tip}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function Tips() {
  const navigate = useNavigate();

  const friendTips = [
    'Da pistas que sean ciertas pero no obvias. Piensa en características, usos o asociaciones.',
    'Observa las reacciones de los demás cuando dan sus pistas. ¿Dudan? ¿Son muy genéricas?',
    'No repitas la misma pista que otro jugador. El impostor podría copiarte.',
    'Usa pistas que requieran conocimiento específico que solo alguien que conoce la palabra tendría.',
    'Durante el debate, señala inconsistencias en las pistas de los demás.',
    'No acuses sin fundamento. Construye tu caso con evidencia de las pistas.',
    'Si notas que alguien dio una pista muy genérica, podría ser el impostor intentando no delatarse.',
  ];

  const impostorTips = [
    'Escucha atentamente todas las pistas antes de dar la tuya. Busca patrones.',
    'Tu pista debe ser creíble pero no idéntica a las demás. Sé sutil.',
    'Si te acusan, mantén la calma. Defiéndete con argumentos lógicos, no con agresividad.',
    'Señala a otros jugadores durante el debate para desviar la atención.',
    'No votes de manera obvia. A veces votar por alguien que no es sospechoso te hace parecer inocente.',
    'Adapta tu estrategia. Si los demás son muy específicos, sé específico pero con algo relacionado.',
    'Aprovecha los empates. Si logras que la votación sea un empate, nadie es eliminado y tú ganas.',
  ];

  const commonMistakes = [
    'Dar pistas demasiado obvias: "Empieza con L" o "Tiene 4 patas" revela la palabra al impostor.',
    'Dar pistas demasiado vagas: "Es algo bonito" o "Me gusta" te hace parecer impostor.',
    'Acusar sin fundamento en el debate. Siempre ten una razón basada en las pistas.',
    'Mostrar tu carta o decir la palabra directamente. ¡Eso es trampa!',
    'Votar al azar sin analizar las pistas. Piensa antes de votar.',
    'Ser un impostor demasiado perfecto. Comete pequeños errores para parecer más humano.',
  ];

  return (
    <div style={{
      minHeight: '100vh', padding: '2rem', maxWidth: '700px', margin: '0 auto',
    }}>
      <Button variant="ghost" size="sm" onClick={() => navigate(-1)} style={{ marginBottom: '1rem' }}>
        <ArrowLeft size={18} /> Volver
      </Button>

      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <Lightbulb size={28} color="var(--color-accent)" />
          <h1 style={{ fontSize: '2rem', fontWeight: 800 }}>Consejos y Estrategias</h1>
        </div>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2rem' }}>
          Domina el arte del engaño y la deducción con estos consejos.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <TipCard
            icon={<Shield size={24} />}
            title="Estrategias para Amigos"
            color="var(--color-friend)"
            tips={friendTips}
          />
          <TipCard
            icon={<Swords size={24} />}
            title="Estrategias para Impostor"
            color="var(--color-impostor)"
            tips={impostorTips}
          />
          <TipCard
            icon={<AlertTriangle size={24} />}
            title="Errores Comunes"
            color="var(--color-accent-amber)"
            tips={commonMistakes}
          />
        </div>

        <div style={{ marginTop: '2rem', textAlign: 'center' }}>
          <Button variant="primary" size="lg" onClick={() => navigate('/')}>
            <Star size={20} /> ¡Jugar Ahora!
          </Button>
        </div>
      </motion.div>
    </div>
  );
}
