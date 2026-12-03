import assert from 'assert';
import { gitMergeScenarios, getGitMergeById } from '../../../src/curriculum/gitMerge.js';
assert.strictEqual(gitMergeScenarios.length, 200);
const first = getGitMergeById('gitMerge_scenario_001');
assert.ok(first && first.topic === 'gitMerge');
console.log('gitMerge.test.js passed');
