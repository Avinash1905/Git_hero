export function normalizeShortcut(e) { const parts = []; if (e.ctrlKey) parts.push('Ctrl'); if (e.shiftKey) parts.push('Shift'); if (e.key) parts.push(e.key.toUpperCase()); return parts.join('+'); }
