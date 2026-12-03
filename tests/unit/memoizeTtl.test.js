import assert from 'assert';
import { memoizeWithTtl } from '../../server/utils/memoizeTtl.js';
let c = 0; const f = memoizeWithTtl(x => { c++; return x * 2; }, 100); assert.strictEqual(f(5, 10), 10); assert.strictEqual(f(5, 20), 10); assert.strictEqual(c, 1);
console.log('memoizeTtl.test.js passed');
