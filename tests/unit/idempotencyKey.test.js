import assert from 'assert';
import { isValidIdempotencyKey } from '../../server/utils/idempotencyKey.js';
assert.strictEqual(isValidIdempotencyKey('req_12345678'), true); assert.strictEqual(isValidIdempotencyKey('bad'), false);
console.log('idempotencyKey.test.js passed');
