import assert from 'assert';
import { gitShowScenarios, getGitShowById } from '../../../src/curriculum/gitShow.js';
assert.strictEqual(gitShowScenarios.length, 200);
const first = getGitShowById('gitShow_scenario_001');
assert.ok(first && first.topic === 'gitShow');
console.log('gitShow.test.js passed');
