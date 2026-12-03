import assert from 'assert';
import { computeMetric60 } from '../../src/utils/moduleHelper60.js';
assert.strictEqual(computeMetric60(5), 10); assert.strictEqual(computeMetric60('x'), 0);
console.log('moduleHelper60.test.js passed');
