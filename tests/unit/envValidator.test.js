import assert from 'assert';
import { validateEnv } from '../../server/utils/envValidator.js';
assert.deepStrictEqual(validateEnv({ PORT: '3000' }, ['PORT', 'JWT_SECRET']), { valid: false, missing: ['JWT_SECRET'] });
console.log('envValidator.test.js passed');
