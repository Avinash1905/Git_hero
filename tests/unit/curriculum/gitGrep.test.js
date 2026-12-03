import assert from 'assert';
import { gitGrepScenarios, getGitGrepById } from '../../../src/curriculum/gitGrep.js';
assert.strictEqual(gitGrepScenarios.length, 200);
const first = getGitGrepById('gitGrep_scenario_001');
assert.ok(first && first.topic === 'gitGrep');
console.log('gitGrep.test.js passed');
