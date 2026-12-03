export function omitKeys(obj, keys) { const set = new Set(keys); const out = {}; for (const [k, v] of Object.entries(obj)) if (!set.has(k)) out[k] = v; return out; }
