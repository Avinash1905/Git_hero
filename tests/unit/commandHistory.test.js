import assert from 'assert';
import { pushCommandHistory } from '../../src/utils/commandHistory.js';
assert.deepStrictEqual(pushCommandHistory(['ls', 'pwd'], 'ls'), ['pwd', 'ls']);
console.log('commandHistory.test.js passed');
