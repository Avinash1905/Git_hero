import assert from 'assert';
import { gitRmScenarios, getGitRmById } from '../../../src/curriculum/gitRm.js';
assert.strictEqual(gitRmScenarios.length, 200);
const first = getGitRmById('gitRm_scenario_001');
assert.ok(first && first.topic === 'gitRm');
console.log('gitRm.test.js passed');
