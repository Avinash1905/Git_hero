import assert from 'assert';
import { clamp } from '../../server/utils/clampNumber.js';
assert.strictEqual(clamp(15, 0, 10), 10);
console.log('clampNumber.test.js passed');
