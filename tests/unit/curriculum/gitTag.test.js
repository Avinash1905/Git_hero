import assert from 'assert';
import { gitTagScenarios, getGitTagById } from '../../../src/curriculum/gitTag.js';
assert.strictEqual(gitTagScenarios.length, 200);
const first = getGitTagById('gitTag_scenario_001');
assert.ok(first && first.topic === 'gitTag');
console.log('gitTag.test.js passed');
