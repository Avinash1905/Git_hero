import assert from 'assert';
import { encodeBase64Url } from '../../server/utils/base64Url.js';
assert.strictEqual(encodeBase64Url('hello'), 'aGVsbG8');
console.log('base64Url.test.js passed');
