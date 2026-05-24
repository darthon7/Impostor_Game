export const generateId = () => {
  return crypto.randomUUID ? crypto.randomUUID() : 
    'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
};

export const copyToClipboard = async (text) => {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    return false;
  }
};

export const getPhaseName = (phase) => {
  const names = {
    lobby: 'Sala de Espera',
    card: 'Carta Secreta',
    clue: 'Ronda de Pistas',
    debate: 'Debate',
    vote: 'Votación',
    result: 'Resultado',
    finished: 'Partida Finalizada',
  };
  return names[phase] || phase;
};

export const getOrdinalSuffix = (n) => {
  if (n === 1) return '1er';
  if (n === 2) return '2do';
  if (n === 3) return '3er';
  return `${n}to`;
};
