import assert from 'assert';
import { consumeToken } from '../../server/utils/tokenBucket.js';
assert.deepStrictEqual(consumeToken(5, 2), { allowed: true, remaining: 3 });
console.log('tokenBucket.test.js passed');
