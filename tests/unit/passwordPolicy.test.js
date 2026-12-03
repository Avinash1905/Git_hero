import assert from 'assert';
import { validatePasswordStrength } from '../../server/utils/passwordPolicy.js';
assert.strictEqual(validatePasswordStrength('Abcdef12').valid, true); assert.strictEqual(validatePasswordStrength('weak').valid, false);
console.log('passwordPolicy.test.js passed');
