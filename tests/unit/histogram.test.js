import assert from 'assert';
import { computeStats } from '../../server/utils/histogram.js';
assert.deepStrictEqual(computeStats([10, 20]), { min: 10, max: 20, avg: 15 });
console.log('histogram.test.js passed');
