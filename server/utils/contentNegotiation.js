export function prefersJson(acceptHeader = '') { return String(acceptHeader).includes('application/json') || String(acceptHeader).includes('*/*'); }
