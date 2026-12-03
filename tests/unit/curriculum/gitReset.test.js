import assert from 'assert';
import { gitResetScenarios, getGitResetById } from '../../../src/curriculum/gitReset.js';
assert.strictEqual(gitResetScenarios.length, 200);
const first = getGitResetById('gitReset_scenario_001');
assert.ok(first && first.topic === 'gitReset');
console.log('gitReset.test.js passed');
