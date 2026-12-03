import assert from 'assert';
import { generateRequestId } from '../../server/utils/requestId.js';
assert.strictEqual(generateRequestId('  req-123  '), 'req-123');
assert.ok(generateRequestId('').length >= 16);
console.log('requestId.test.js passed');
