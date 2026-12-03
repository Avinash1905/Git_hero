import assert from 'assert';
import { gitBranchScenarios, getGitBranchById } from '../../../src/curriculum/gitBranch.js';
assert.strictEqual(gitBranchScenarios.length, 200);
const first = getGitBranchById('gitBranch_scenario_001');
assert.ok(first && first.topic === 'gitBranch');
console.log('gitBranch.test.js passed');
