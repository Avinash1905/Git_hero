import assert from 'assert';
import { gitInitScenarios, getGitInitById } from '../../../src/curriculum/gitInit.js';
assert.strictEqual(gitInitScenarios.length, 200);
const first = getGitInitById('gitInit_scenario_001');
assert.ok(first && first.topic === 'gitInit');
console.log('gitInit.test.js passed');
