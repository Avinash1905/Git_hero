import assert from 'assert';
import { isValidGitRef } from '../../src/utils/gitRefValidator.js';
assert.strictEqual(isValidGitRef('feature/test-1'), true); assert.strictEqual(isValidGitRef('bad..ref'), false);
console.log('gitRefValidator.test.js passed');
