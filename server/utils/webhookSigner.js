import crypto from 'crypto'; export function signWebhook(body, secret) { return 'sha256=' + crypto.createHmac('sha256', secret).update(body).digest('hex'); }
