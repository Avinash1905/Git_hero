import assert from 'assert';
import { gitFsckScenarios, getGitFsckById } from '../../../src/curriculum/gitFsck.js';
assert.strictEqual(gitFsckScenarios.length, 200);
const first = getGitFsckById('gitFsck_scenario_001');
assert.ok(first && first.topic === 'gitFsck');
console.log('gitFsck.test.js passed');
