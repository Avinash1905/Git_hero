import assert from 'assert';
import { generateETag } from '../../server/utils/etagHelper.js';
assert.strictEqual(generateETag({ a: 1 }), generateETag({ a: 1 }));
console.log('etagHelper.test.js passed');
