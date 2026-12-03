export function isSessionExpired(lastActiveMs, ttlMs = 3600000, now = Date.now()) { return now - lastActiveMs > ttlMs; }
