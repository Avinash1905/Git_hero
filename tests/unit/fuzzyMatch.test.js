import assert from 'assert';
import { fuzzyMatch } from '../../src/utils/fuzzyMatch.js';
assert.strictEqual(fuzzyMatch('gco', 'git checkout'), true);
console.log('fuzzyMatch.test.js passed');
