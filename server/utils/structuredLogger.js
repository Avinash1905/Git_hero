export function formatLogEntry(level, message, meta = {}) {
  return JSON.stringify({ timestamp: new Date().toISOString(), level: level.toUpperCase(), message, ...meta });
}
