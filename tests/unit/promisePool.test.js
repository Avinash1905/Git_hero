import assert from 'assert';
import { runWithConcurrency } from '../../server/utils/promisePool.js';
assert.deepStrictEqual(await runWithConcurrency([async () => 1, async () => 2], 2), [1, 2]);
console.log('promisePool.test.js passed');
