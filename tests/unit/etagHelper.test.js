import assert from 'assert';
import { generateETag } from '../../server/utils/etagHelper.js';
const e1 = generateETag({ a: 1 });
const e2 = generateETag({ a: 1 });
assert.strictEqual(e1, e2);
assert.ok(e1.startsWith('"') && e1.endsWith('"'));
console.log('etagHelper.test.js passed');
