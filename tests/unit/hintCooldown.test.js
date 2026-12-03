import assert from 'assert';
import { isHintReady } from '../../src/utils/hintCooldown.js';
assert.strictEqual(isHintReady(1000, 500, 1600), true);
console.log('hintCooldown.test.js passed');
