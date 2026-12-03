import assert from 'assert';
import { gitSymbolicRefScenarios, getGitSymbolicRefById } from '../../../src/curriculum/gitSymbolicRef.js';
assert.strictEqual(gitSymbolicRefScenarios.length, 200);
const first = getGitSymbolicRefById('gitSymbolicRef_scenario_001');
assert.ok(first && first.topic === 'gitSymbolicRef');
console.log('gitSymbolicRef.test.js passed');
