export const SCORE_RULES = {
  FRIEND_CORRECT_VOTE: 3,
  FRIEND_SURVIVE: 1,
  IMPOSTOR_SURVIVE_ROUND: 5,
  IMPOSTOR_SURVIVE_ALL: 10,
};

export const calculateRoundScore = (player, roundResult) => {
  let score = 0;

  if (player.isImpostor) {
    if (!player.isEliminated) score += SCORE_RULES.IMPOSTOR_SURVIVE_ROUND;
  } else {
    if (!player.isEliminated) score += SCORE_RULES.FRIEND_SURVIVE;
  }

  return score;
};

export const calculateBonus = (isImpostor, survivedAllRounds) => {
  if (isImpostor && survivedAllRounds) return SCORE_RULES.IMPOSTOR_SURVIVE_ALL;
  return 0;
};
