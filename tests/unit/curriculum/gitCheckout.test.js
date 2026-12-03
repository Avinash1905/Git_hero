import assert from 'assert';
import { gitCheckoutScenarios, getGitCheckoutById } from '../../../src/curriculum/gitCheckout.js';
assert.strictEqual(gitCheckoutScenarios.length, 200);
const first = getGitCheckoutById('gitCheckout_scenario_001');
assert.ok(first && first.topic === 'gitCheckout');
console.log('gitCheckout.test.js passed');
