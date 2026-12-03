import assert from 'assert';
import { gitCommitScenarios, getGitCommitById } from '../../../src/curriculum/gitCommit.js';
assert.strictEqual(gitCommitScenarios.length, 200);
const first = getGitCommitById('gitCommit_scenario_001');
assert.ok(first && first.topic === 'gitCommit');
console.log('gitCommit.test.js passed');
