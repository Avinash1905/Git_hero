import assert from 'assert';
import { debounce } from '../../src/utils/debounceAsync.js';
assert.strictEqual(typeof debounce(() => {}), 'function');
console.log('debounceAsync.test.js passed');
