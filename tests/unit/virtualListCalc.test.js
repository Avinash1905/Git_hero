import assert from 'assert';
import { getVisibleRange } from '../../src/utils/virtualListCalc.js';
assert.deepStrictEqual(getVisibleRange(100, 50, 200, 20), { start: 2, end: 7 });
console.log('virtualListCalc.test.js passed');
