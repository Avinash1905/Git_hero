export function isValidIdempotencyKey(key) { return typeof key === 'string' && /^[a-zA-Z0-9_-]{8,64}$/.test(key); }
