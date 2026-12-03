import assert from 'assert';
import { jitteredDelay } from '../../server/utils/backoffJitter.js';
assert.strictEqual(jitteredDelay(1000, 0.5), 500);
console.log('backoffJitter.test.js passed');
