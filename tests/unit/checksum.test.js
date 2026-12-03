import assert from 'assert';
import { sha256 } from '../../server/utils/checksum.js';
assert.strictEqual(sha256('abc').length, 64);
console.log('checksum.test.js passed');
