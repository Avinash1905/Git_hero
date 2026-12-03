import assert from 'assert';
import { computeMetric72 } from '../../src/utils/moduleHelper72.js';
assert.strictEqual(computeMetric72(5), 10); assert.strictEqual(computeMetric72('x'), 0);
console.log('moduleHelper72.test.js passed');
