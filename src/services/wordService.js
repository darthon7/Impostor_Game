import { getRandomWord, getWordsByCategory } from '../data/words';

export const getWordForRound = (category) => {
  return getRandomWord(category || 'mixto');
};

export const getCategoryWords = (category) => {
  return getWordsByCategory(category);
};
