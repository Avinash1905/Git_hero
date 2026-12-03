import assert from 'assert';
import { serializeError } from '../../server/utils/errorSerializer.js';
const e = serializeError(new TypeError('bad input'));
assert.strictEqual(e.name, 'TypeError');
assert.strictEqual(e.stack, undefined);
console.log('errorSerializer.test.js passed');
