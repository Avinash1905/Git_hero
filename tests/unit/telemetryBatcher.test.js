import assert from 'assert';
import { batchEvents } from '../../src/utils/telemetryBatcher.js';
assert.strictEqual(batchEvents([1,2,3,4], 2).length, 2);
console.log('telemetryBatcher.test.js passed');
