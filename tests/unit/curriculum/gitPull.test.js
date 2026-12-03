import assert from 'assert';
import { gitPullScenarios, getGitPullById } from '../../../src/curriculum/gitPull.js';
assert.strictEqual(gitPullScenarios.length, 200);
const first = getGitPullById('gitPull_scenario_001');
assert.ok(first && first.topic === 'gitPull');
console.log('gitPull.test.js passed');
