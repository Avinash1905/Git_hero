import assert from 'assert';
import { isValidBranchName } from '../../src/utils/branchNameValidator.js';
assert.strictEqual(isValidBranchName('feature/new-ui'), true);
console.log('branchNameValidator.test.js passed');
