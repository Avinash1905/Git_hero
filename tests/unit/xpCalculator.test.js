import assert from 'assert';
import { calculateXpReward } from '../../src/utils/xpCalculator.js';
assert.strictEqual(calculateXpReward(100, 2), 110);
console.log('xpCalculator.test.js passed');
