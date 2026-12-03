import assert from 'assert';
import { isWithinFrameBudget } from '../../src/utils/frameBudget.js';
assert.strictEqual(isWithinFrameBudget(10), true);
console.log('frameBudget.test.js passed');
