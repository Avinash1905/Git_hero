export function buildUrl(base, params = {}) { const qs = new URLSearchParams(params).toString(); return qs ? `${base}?${qs}` : base; }
