import assert from 'assert';
import { isJwtExpired } from '../../server/utils/jwtClaims.js';
assert.strictEqual(isJwtExpired({ exp: 100 }, 200), true);
console.log('jwtClaims.test.js passed');
