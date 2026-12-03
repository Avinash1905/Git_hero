import assert from 'assert';
import { verifyHmac } from '../../server/utils/hmacVerifier.js';
assert.strictEqual(verifyHmac('a', 's', 'bad'), false);
console.log('hmacVerifier.test.js passed');
