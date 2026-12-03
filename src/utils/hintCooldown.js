export function isHintReady(lastUsedMs, cooldownMs = 30000, now = Date.now()) { return now - lastUsedMs >= cooldownMs; }
