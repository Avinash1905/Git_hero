import assert from 'assert';
import { gitCloneScenarios, getGitCloneById } from '../../../src/curriculum/gitClone.js';
assert.strictEqual(gitCloneScenarios.length, 200);
const first = getGitCloneById('gitClone_scenario_001');
assert.ok(first && first.topic === 'gitClone');
console.log('gitClone.test.js passed');
