import assert from 'assert';
import { gitHookCommitMsgScenarios, getGitHookCommitMsgById } from '../../../src/curriculum/gitHookCommitMsg.js';
assert.strictEqual(gitHookCommitMsgScenarios.length, 200);
const first = getGitHookCommitMsgById('gitHookCommitMsg_scenario_001');
assert.ok(first && first.topic === 'gitHookCommitMsg');
console.log('gitHookCommitMsg.test.js passed');
