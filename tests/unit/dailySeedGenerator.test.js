import assert from 'assert';
import { getDailySeed } from '../../src/utils/dailySeedGenerator.js';
assert.strictEqual(getDailySeed('2026-12-03'), getDailySeed('2026-12-03'));
console.log('dailySeedGenerator.test.js passed');
