import assert from 'assert';
import { serializeError } from '../../server/utils/errorSerializer.js';
assert.strictEqual(serializeError(new TypeError('bad')).name, 'TypeError');
console.log('errorSerializer.test.js passed');
