import crypto from 'crypto';
export function generateRequestId(existingId) {
  if (typeof existingId === 'string' && existingId.trim().length > 0 && existingId.trim().length <= 128) {
    return existingId.trim();
  }
  return crypto.randomUUID ? crypto.randomUUID() : crypto.randomBytes(16).toString('hex');
}
