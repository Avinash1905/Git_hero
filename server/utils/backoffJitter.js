export function jitteredDelay(baseMs, rand = Math.random()) { return Math.floor(baseMs * rand); }
