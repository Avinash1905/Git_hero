'use strict';

const assert = require('assert');
const { generateRequestId } = require('../../server/utils/requestId');

assert.strictEqual(generateRequestId('  req-123  '), 'req-123', 'Should trim and preserve valid existing request ID');
const generated = generateRequestId('');
assert.strictEqual(typeof generated, 'string', 'Should generate a string ID when input is empty');
assert.ok(generated.length >= 16, 'Generated ID should be at least 16 characters');

console.log('requestId.test.js passed');
