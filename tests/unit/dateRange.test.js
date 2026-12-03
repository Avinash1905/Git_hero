import assert from 'assert';
import { rangesOverlap } from '../../server/utils/dateRange.js';
assert.strictEqual(rangesOverlap(1, 5, 4, 8), true);
console.log('dateRange.test.js passed');
