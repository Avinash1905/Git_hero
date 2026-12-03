import assert from 'assert';
import { computeMetric50 } from '../../src/utils/moduleHelper50.js';
assert.strictEqual(computeMetric50(5), 10); assert.strictEqual(computeMetric50('x'), 0);
console.log('moduleHelper50.test.js passed');
