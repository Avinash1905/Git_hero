import assert from 'assert';
import { gitRebaseScenarios, getGitRebaseById } from '../../../src/curriculum/gitRebase.js';
assert.strictEqual(gitRebaseScenarios.length, 200);
const first = getGitRebaseById('gitRebase_scenario_001');
assert.ok(first && first.topic === 'gitRebase');
console.log('gitRebase.test.js passed');
