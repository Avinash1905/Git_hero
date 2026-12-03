import assert from 'assert';
import { gitRevertScenarios, getGitRevertById } from '../../../src/curriculum/gitRevert.js';
assert.strictEqual(gitRevertScenarios.length, 200);
const first = getGitRevertById('gitRevert_scenario_001');
assert.ok(first && first.topic === 'gitRevert');
console.log('gitRevert.test.js passed');
