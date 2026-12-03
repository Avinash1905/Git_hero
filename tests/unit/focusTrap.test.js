import assert from 'assert';
import { nextFocusIndex } from '../../src/utils/focusTrap.js';
assert.strictEqual(nextFocusIndex(2, 3, false), 0);
console.log('focusTrap.test.js passed');
