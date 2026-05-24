import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send } from 'lucide-react';
import Button from '../ui/Button';

export default function ClueInput({ onSubmit, disabled, isMyTurn }) {
  const [clue, setClue] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (clue.trim() && isMyTurn) {
      onSubmit(clue.trim());
      setClue('');
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      onSubmit={handleSubmit}
      style={{
        display: 'flex',
        gap: '0.75rem',
        alignItems: 'center',
        width: '100%',
      }}
    >
      <input
        type="text"
        value={clue}
        onChange={(e) => setClue(e.target.value)}
        placeholder={isMyTurn ? 'Escribe tu pista...' : 'Espera tu turno...'}
        disabled={disabled || !isMyTurn}
        maxLength={100}
        style={{
          flex: 1,
          padding: '0.75rem 1rem',
          fontSize: '1rem',
        }}
        autoFocus={isMyTurn}
      />
      <Button
        type="submit"
        variant="primary"
        disabled={disabled || !isMyTurn || !clue.trim()}
        size="md"
      >
        <Send size={18} />
        Enviar
      </Button>
    </motion.form>
  );
}
