import assert from 'assert';
import { gitAddScenarios, getGitAddById } from '../../../src/curriculum/gitAdd.js';
assert.strictEqual(gitAddScenarios.length, 200);
const first = getGitAddById('gitAdd_scenario_001');
assert.ok(first && first.topic === 'gitAdd');
console.log('gitAdd.test.js passed');
