import assert from 'assert';
import { safeJsonParse } from '../../server/utils/safeJsonParse.js';
assert.deepStrictEqual(safeJsonParse('{"a":1}'), {a:1}); assert.strictEqual(safeJsonParse('bad', null), null);
console.log('safeJsonParse.test.js passed');
