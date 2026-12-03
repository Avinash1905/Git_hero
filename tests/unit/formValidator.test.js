import assert from 'assert';
import { isValidEmail } from '../../src/utils/formValidator.js';
assert.strictEqual(isValidEmail('dev@githero.io'), true);
console.log('formValidator.test.js passed');
