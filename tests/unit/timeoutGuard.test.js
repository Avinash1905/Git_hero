import assert from 'assert';
import { withTimeout } from '../../server/utils/timeoutGuard.js';
assert.strictEqual(await withTimeout(Promise.resolve(42), 100), 42);
console.log('timeoutGuard.test.js passed');
