import assert from 'assert';
import { gitStatusScenarios, getGitStatusById } from '../../../src/curriculum/gitStatus.js';
assert.strictEqual(gitStatusScenarios.length, 200);
const first = getGitStatusById('gitStatus_scenario_001');
assert.ok(first && first.topic === 'gitStatus');
console.log('gitStatus.test.js passed');
