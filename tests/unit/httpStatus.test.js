import assert from 'assert';
import { HTTP_STATUS, isSuccessStatus } from '../../server/utils/httpStatus.js';
assert.strictEqual(HTTP_STATUS.OK, 200);
assert.strictEqual(isSuccessStatus(201), true);
assert.strictEqual(isSuccessStatus(404), false);
console.log('httpStatus.test.js passed');
