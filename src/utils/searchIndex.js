export function matchesKeywords(text, keywords = []) { const lower = String(text).toLowerCase(); return keywords.every(k => lower.includes(k.toLowerCase())); }
