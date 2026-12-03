import assert from 'assert';
import { computeMetric30 } from '../../src/utils/moduleHelper30.js';
assert.strictEqual(computeMetric30(5), 10); assert.strictEqual(computeMetric30('x'), 0);
console.log('moduleHelper30.test.js passed');
