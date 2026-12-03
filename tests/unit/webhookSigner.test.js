import assert from 'assert';
import { signWebhook } from '../../server/utils/webhookSigner.js';
assert.ok(signWebhook('{}', 'sec').startsWith('sha256='));
console.log('webhookSigner.test.js passed');
