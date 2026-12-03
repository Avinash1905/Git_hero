import assert from 'assert';
import { canUnlockLevel } from '../../src/utils/levelUnlockRules.js';
assert.strictEqual(canUnlockLevel(2, new Set([1])), true); assert.strictEqual(canUnlockLevel(3, new Set([1])), false);
console.log('levelUnlockRules.test.js passed');
