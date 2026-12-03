export function parseHeaderList(val) { return String(val || '').split(',').map(s => s.trim()).filter(Boolean); }
