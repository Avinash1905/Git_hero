import crypto from 'crypto'; export function sha256(data) { return crypto.createHash('sha256').update(String(data)).digest('hex'); }
