import assert from 'assert';
import { gitPruneScenarios, getGitPruneById } from '../../../src/curriculum/gitPrune.js';
assert.strictEqual(gitPruneScenarios.length, 200);
const first = getGitPruneById('gitPrune_scenario_001');
assert.ok(first && first.topic === 'gitPrune');
console.log('gitPrune.test.js passed');
