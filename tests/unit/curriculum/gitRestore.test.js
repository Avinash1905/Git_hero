import assert from 'assert';
import { gitRestoreScenarios, getGitRestoreById } from '../../../src/curriculum/gitRestore.js';
assert.strictEqual(gitRestoreScenarios.length, 200);
const first = getGitRestoreById('gitRestore_scenario_001');
assert.ok(first && first.topic === 'gitRestore');
console.log('gitRestore.test.js passed');
