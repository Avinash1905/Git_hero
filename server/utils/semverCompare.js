export function compareSemver(a, b) { const pa = a.split('.').map(Number), pb = b.split('.').map(Number); for (let i=0;i<3;i++) { if (pa[i] !== pb[i]) return pa[i] > pb[i] ? 1 : -1; } return 0; }
