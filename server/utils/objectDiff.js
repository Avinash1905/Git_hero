export function diffObjects(a, b) { const diff = {}; for (const k of new Set([...Object.keys(a), ...Object.keys(b)])) if (a[k] !== b[k]) diff[k] = { from: a[k], to: b[k] }; return diff; }
