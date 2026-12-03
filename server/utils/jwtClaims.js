export function isJwtExpired(claims, nowSec = Math.floor(Date.now() / 1000)) { return typeof claims?.exp === 'number' && claims.exp <= nowSec; }
