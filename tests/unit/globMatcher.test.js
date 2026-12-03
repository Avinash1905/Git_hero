import assert from 'assert';
import { matchGlob } from '../../src/utils/globMatcher.js';
assert.strictEqual(matchGlob('*.js', 'app.js'), true);
console.log('globMatcher.test.js passed');
