import crypto from 'crypto'; export function createCodeChallenge(verifier) { return crypto.createHash('sha256').update(verifier).digest('base64url'); }
