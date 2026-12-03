import assert from 'assert';
import { gitStashScenarios, getGitStashById } from '../../../src/curriculum/gitStash.js';
assert.strictEqual(gitStashScenarios.length, 200);
const first = getGitStashById('gitStash_scenario_001');
assert.ok(first && first.topic === 'gitStash');
console.log('gitStash.test.js passed');
