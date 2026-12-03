import assert from 'assert';
import { gitCleanScenarios, getGitCleanById } from '../../../src/curriculum/gitClean.js';
assert.strictEqual(gitCleanScenarios.length, 200);
const first = getGitCleanById('gitClean_scenario_001');
assert.ok(first && first.topic === 'gitClean');
console.log('gitClean.test.js passed');
