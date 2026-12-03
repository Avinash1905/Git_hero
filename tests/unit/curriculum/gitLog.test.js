import assert from 'assert';
import { gitLogScenarios, getGitLogById } from '../../../src/curriculum/gitLog.js';
assert.strictEqual(gitLogScenarios.length, 200);
const first = getGitLogById('gitLog_scenario_001');
assert.ok(first && first.topic === 'gitLog');
console.log('gitLog.test.js passed');
