import assert from 'assert';
import { measureElapsedMs } from '../../src/utils/perfMark.js';
assert.strictEqual(measureElapsedMs(100, 250), 150);
console.log('perfMark.test.js passed');
