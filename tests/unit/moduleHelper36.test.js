import assert from 'assert';
import { computeMetric36 } from '../../src/utils/moduleHelper36.js';
assert.strictEqual(computeMetric36(5), 10); assert.strictEqual(computeMetric36('x'), 0);
console.log('moduleHelper36.test.js passed');
