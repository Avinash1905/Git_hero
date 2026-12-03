import assert from 'assert';
import { computeMetric27 } from '../../server/utils/moduleHelper27.js';
assert.strictEqual(computeMetric27(5), 10); assert.strictEqual(computeMetric27('x'), 0);
console.log('moduleHelper27.test.js passed');
