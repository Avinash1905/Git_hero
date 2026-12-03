import assert from 'assert';
import { gitHookPreCommitScenarios, getGitHookPreCommitById } from '../../../src/curriculum/gitHookPreCommit.js';
assert.strictEqual(gitHookPreCommitScenarios.length, 200);
const first = getGitHookPreCommitById('gitHookPreCommit_scenario_001');
assert.ok(first && first.topic === 'gitHookPreCommit');
console.log('gitHookPreCommit.test.js passed');
