import assert from 'assert';
import { gitMvScenarios, getGitMvById } from '../../../src/curriculum/gitMv.js';
assert.strictEqual(gitMvScenarios.length, 200);
const first = getGitMvById('gitMv_scenario_001');
assert.ok(first && first.topic === 'gitMv');
console.log('gitMv.test.js passed');
