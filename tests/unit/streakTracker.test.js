import assert from 'assert';
import { updateStreak } from '../../src/utils/streakTracker.js';
assert.strictEqual(updateStreak(3, true), 4); assert.strictEqual(updateStreak(3, false), 1);
console.log('streakTracker.test.js passed');
