import assert from 'assert';
import { compareSemver } from '../../server/utils/semverCompare.js';
assert.strictEqual(compareSemver('1.2.0', '1.1.9'), 1); assert.strictEqual(compareSemver('1.0.0', '1.0.0'), 0);
console.log('semverCompare.test.js passed');
