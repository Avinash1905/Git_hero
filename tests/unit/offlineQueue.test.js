import assert from 'assert';
import { enqueueAction } from '../../src/utils/offlineQueue.js';
assert.deepStrictEqual(enqueueAction([1, 2], 3, 2), [2, 3]);
console.log('offlineQueue.test.js passed');
