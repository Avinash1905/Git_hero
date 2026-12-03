import assert from 'assert';
import { gitRemoteScenarios, getGitRemoteById } from '../../../src/curriculum/gitRemote.js';
assert.strictEqual(gitRemoteScenarios.length, 200);
const first = getGitRemoteById('gitRemote_scenario_001');
assert.ok(first && first.topic === 'gitRemote');
console.log('gitRemote.test.js passed');
