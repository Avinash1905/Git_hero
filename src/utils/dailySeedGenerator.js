export function getDailySeed(dateStr) { let h = 2166136261; for (const c of String(dateStr)) { h ^= c.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
