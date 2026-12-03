export function buildCSP(directives = {}) {
  return Object.entries(directives).map(([k, v]) => `${k} ${Array.isArray(v) ? v.join(' ') : v}`).join('; ');
}
