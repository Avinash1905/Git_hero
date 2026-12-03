import crypto from 'crypto';
export function generateETag(payload) {
  const str = typeof payload === 'string' ? payload : JSON.stringify(payload);
  return '"' + crypto.createHash('sha1').update(str).digest('hex') + '"';
}
