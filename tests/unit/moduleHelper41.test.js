import assert from 'assert';
import { computeMetric41 } from '../../server/utils/moduleHelper41.js';
assert.strictEqual(computeMetric41(5), 10); assert.strictEqual(computeMetric41('x'), 0);
console.log('moduleHelper41.test.js passed');
