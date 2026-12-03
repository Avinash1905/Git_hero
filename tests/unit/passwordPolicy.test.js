import assert from 'assert';
import { validatePasswordStrength } from '../../server/utils/passwordPolicy.js';
assert.strictEqual(validatePasswordStrength('Abcdef12').valid, true);
console.log('passwordPolicy.test.js passed');
