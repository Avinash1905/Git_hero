import assert from 'assert';
import { gitShortlogScenarios, getGitShortlogById } from '../../../src/curriculum/gitShortlog.js';
assert.strictEqual(gitShortlogScenarios.length, 200);
const first = getGitShortlogById('gitShortlog_scenario_001');
assert.ok(first && first.topic === 'gitShortlog');
console.log('gitShortlog.test.js passed');
