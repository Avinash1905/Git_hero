import assert from 'assert';
import { parseDurationMs } from '../../server/utils/durationParser.js';
assert.strictEqual(parseDurationMs('5s'), 5000);
assert.strictEqual(parseDurationMs('2m'), 120000);
assert.strictEqual(parseDurationMs('bad'), null);
console.log('durationParser.test.js passed');
