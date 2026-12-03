export function parseIntParam(val, fallback = 0) { const n = Number.parseInt(val, 10); return Number.isNaN(n) ? fallback : n; }
