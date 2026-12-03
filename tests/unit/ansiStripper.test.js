import assert from 'assert';
import { stripAnsi } from '../../src/utils/ansiStripper.js';
assert.strictEqual(stripAnsi('\x1b[31merror\x1b[0m'), 'error');
console.log('ansiStripper.test.js passed');
