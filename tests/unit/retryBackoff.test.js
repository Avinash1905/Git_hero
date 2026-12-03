import assert from 'assert';
import { computeBackoffDelay } from '../../server/utils/retryBackoff.js';
assert.strictEqual(computeBackoffDelay(3, 100), 800);
console.log('retryBackoff.test.js passed');
