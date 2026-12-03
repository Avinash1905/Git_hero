import assert from 'assert';
import { computeBackoffDelay } from '../../server/utils/retryBackoff.js';
assert.strictEqual(computeBackoffDelay(0, 100), 100);
assert.strictEqual(computeBackoffDelay(3, 100), 800);
assert.strictEqual(computeBackoffDelay(10, 100, 5000), 5000);
console.log('retryBackoff.test.js passed');
