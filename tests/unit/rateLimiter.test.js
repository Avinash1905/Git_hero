import assert from 'assert';
import { RateLimiter } from '../../server/utils/rateLimiter.js';
const rl = new RateLimiter(2, 1000);
assert.strictEqual(rl.allow('u1', 100), true);
assert.strictEqual(rl.allow('u1', 200), true);
assert.strictEqual(rl.allow('u1', 300), false);
assert.strictEqual(rl.allow('u1', 1200), true);
console.log('rateLimiter.test.js passed');
