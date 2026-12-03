import assert from 'assert';
import { isValidUuidV4 } from '../../server/utils/uuidValidator.js';
assert.strictEqual(isValidUuidV4('550e8400-e29b-41d4-a716-446655440000'), true);
console.log('uuidValidator.test.js passed');
