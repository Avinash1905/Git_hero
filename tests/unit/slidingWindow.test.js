import assert from 'assert';
import { countInWindow } from '../../server/utils/slidingWindow.js';
assert.strictEqual(countInWindow([100, 500, 900], 500, 1000), 1);
console.log('slidingWindow.test.js passed');
