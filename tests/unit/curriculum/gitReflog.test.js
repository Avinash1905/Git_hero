import assert from 'assert';
import { gitReflogScenarios, getGitReflogById } from '../../../src/curriculum/gitReflog.js';
assert.strictEqual(gitReflogScenarios.length, 200);
const first = getGitReflogById('gitReflog_scenario_001');
assert.ok(first && first.topic === 'gitReflog');
console.log('gitReflog.test.js passed');
