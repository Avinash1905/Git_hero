import assert from 'assert';
import { formatBytes } from '../../server/utils/byteFormatter.js';
assert.strictEqual(formatBytes(0), '0 B');
assert.strictEqual(formatBytes(1024), '1 KB');
console.log('byteFormatter.test.js passed');
