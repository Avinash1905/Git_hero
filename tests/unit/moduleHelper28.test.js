import assert from 'assert';
import { computeMetric28 } from '../../src/utils/moduleHelper28.js';
assert.strictEqual(computeMetric28(5), 10); assert.strictEqual(computeMetric28('x'), 0);
console.log('moduleHelper28.test.js passed');
