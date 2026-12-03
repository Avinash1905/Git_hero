import assert from 'assert';
import { computeMetric71 } from '../../server/utils/moduleHelper71.js';
assert.strictEqual(computeMetric71(5), 10); assert.strictEqual(computeMetric71('x'), 0);
console.log('moduleHelper71.test.js passed');
