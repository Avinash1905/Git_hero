export function estimateUsageRatio(usedBytes, maxBytes = 5242880) { return Math.min(1, usedBytes / maxBytes); }
