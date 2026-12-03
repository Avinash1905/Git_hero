import assert from 'assert';
import { maskSensitive } from '../../server/utils/maskSensitive.js';
assert.deepStrictEqual(maskSensitive({ user: 'a', token: 'xyz' }), { user: 'a', token: '***REDACTED***' });
console.log('maskSensitive.test.js passed');
