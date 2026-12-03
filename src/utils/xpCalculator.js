export function calculateXpReward(baseXp, streak = 0) {
  return Math.round(baseXp * (1 + Math.min(streak, 10) * 0.05));
}
