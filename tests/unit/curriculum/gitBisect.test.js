import assert from 'assert';
import { gitBisectScenarios, getGitBisectById } from '../../../src/curriculum/gitBisect.js';
assert.strictEqual(gitBisectScenarios.length, 200);
const first = getGitBisectById('gitBisect_scenario_001');
assert.ok(first && first.topic === 'gitBisect');
console.log('gitBisect.test.js passed');
