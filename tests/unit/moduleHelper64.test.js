import assert from 'assert';
import { computeMetric64 } from '../../src/utils/moduleHelper64.js';
assert.strictEqual(computeMetric64(5), 10); assert.strictEqual(computeMetric64('x'), 0);
console.log('moduleHelper64.test.js passed');
