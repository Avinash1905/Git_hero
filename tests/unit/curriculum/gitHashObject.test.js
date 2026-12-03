import assert from 'assert';
import { gitHashObjectScenarios, getGitHashObjectById } from '../../../src/curriculum/gitHashObject.js';
assert.strictEqual(gitHashObjectScenarios.length, 200);
const first = getGitHashObjectById('gitHashObject_scenario_001');
assert.ok(first && first.topic === 'gitHashObject');
console.log('gitHashObject.test.js passed');
