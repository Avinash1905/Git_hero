import assert from 'assert';
import { gitSwitchScenarios, getGitSwitchById } from '../../../src/curriculum/gitSwitch.js';
assert.strictEqual(gitSwitchScenarios.length, 200);
const first = getGitSwitchById('gitSwitch_scenario_001');
assert.ok(first && first.topic === 'gitSwitch');
console.log('gitSwitch.test.js passed');
