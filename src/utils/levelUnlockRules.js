export function canUnlockLevel(levelNum, completedSet) { return levelNum <= 1 || completedSet.has(levelNum - 1); }
