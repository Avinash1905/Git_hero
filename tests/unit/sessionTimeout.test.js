import assert from 'assert';
import { isSessionExpired } from '../../server/utils/sessionTimeout.js';
assert.strictEqual(isSessionExpired(1000, 500, 2000), true); assert.strictEqual(isSessionExpired(1800, 500, 2000), false);
console.log('sessionTimeout.test.js passed');
