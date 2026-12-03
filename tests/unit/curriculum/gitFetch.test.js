import assert from 'assert';
import { gitFetchScenarios, getGitFetchById } from '../../../src/curriculum/gitFetch.js';
assert.strictEqual(gitFetchScenarios.length, 200);
const first = getGitFetchById('gitFetch_scenario_001');
assert.ok(first && first.topic === 'gitFetch');
console.log('gitFetch.test.js passed');
