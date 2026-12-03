import assert from 'assert';
import { gitUpdateRefScenarios, getGitUpdateRefById } from '../../../src/curriculum/gitUpdateRef.js';
assert.strictEqual(gitUpdateRefScenarios.length, 200);
const first = getGitUpdateRefById('gitUpdateRef_scenario_001');
assert.ok(first && first.topic === 'gitUpdateRef');
console.log('gitUpdateRef.test.js passed');
