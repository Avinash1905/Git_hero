import assert from 'assert';
import { isValidBranchName } from '../../src/utils/branchNameValidator.js';
assert.strictEqual(isValidBranchName('feature/new-ui'), true); assert.strictEqual(isValidBranchName('random branch'), false);
console.log('branchNameValidator.test.js passed');
