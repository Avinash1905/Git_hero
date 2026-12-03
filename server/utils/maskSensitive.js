export function maskSensitive(obj, keys = ['password', 'token', 'secret', 'apiKey']) {
  if (!obj || typeof obj !== 'object') return obj;
  const out = Array.isArray(obj) ? [] : {};
  for (const [k, v] of Object.entries(obj)) {
    out[k] = keys.includes(k) ? '***REDACTED***' : (typeof v === 'object' ? maskSensitive(v, keys) : v);
  }
  return out;
}
