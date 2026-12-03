import assert from 'assert';
import { gitGcScenarios, getGitGcById } from '../../../src/curriculum/gitGc.js';
assert.strictEqual(gitGcScenarios.length, 200);
const first = getGitGcById('gitGc_scenario_001');
assert.ok(first && first.topic === 'gitGc');
console.log('gitGc.test.js passed');
