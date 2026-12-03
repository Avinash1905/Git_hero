import assert from 'assert';
import { parseDurationMs } from '../../server/utils/durationParser.js';
assert.strictEqual(parseDurationMs('5s'), 5000);
console.log('durationParser.test.js passed');
