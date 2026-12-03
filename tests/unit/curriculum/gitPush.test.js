import assert from 'assert';
import { gitPushScenarios, getGitPushById } from '../../../src/curriculum/gitPush.js';
assert.strictEqual(gitPushScenarios.length, 200);
const first = getGitPushById('gitPush_scenario_001');
assert.ok(first && first.topic === 'gitPush');
console.log('gitPush.test.js passed');
