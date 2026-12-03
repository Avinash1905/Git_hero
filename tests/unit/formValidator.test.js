import assert from 'assert';
import { isValidEmail } from '../../src/utils/formValidator.js';
assert.strictEqual(isValidEmail('dev@githero.io'), true); assert.strictEqual(isValidEmail('bad'), false);
console.log('formValidator.test.js passed');
