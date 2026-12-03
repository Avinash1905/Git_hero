import assert from 'assert';
import { gitCherryPickScenarios, getGitCherryPickById } from '../../../src/curriculum/gitCherryPick.js';
assert.strictEqual(gitCherryPickScenarios.length, 200);
const first = getGitCherryPickById('gitCherryPick_scenario_001');
assert.ok(first && first.topic === 'gitCherryPick');
console.log('gitCherryPick.test.js passed');
