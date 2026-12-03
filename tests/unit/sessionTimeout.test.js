import assert from 'assert';
import { isSessionExpired } from '../../server/utils/sessionTimeout.js';
assert.strictEqual(isSessionExpired(1000, 500, 2000), true);
console.log('sessionTimeout.test.js passed');
