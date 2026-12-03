export function computeBackoffDelay(attempt, baseMs = 100, maxMs = 10000) {
  return Math.min(maxMs, baseMs * Math.pow(2, Math.max(0, attempt)));
}
