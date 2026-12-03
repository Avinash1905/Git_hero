export function parseDurationMs(expr) {
  const m = String(expr || '').trim().match(/^(\d+)(ms|s|m|h|d)$/);
  if (!m) return null;
  const mult = { ms: 1, s: 1000, m: 60000, h: 3600000, d: 86400000 };
  return Number(m[1]) * mult[m[2]];
}
