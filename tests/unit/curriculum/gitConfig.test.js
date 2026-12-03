import assert from 'assert';
import { gitConfigScenarios, getGitConfigById } from '../../../src/curriculum/gitConfig.js';
assert.strictEqual(gitConfigScenarios.length, 200);
const first = getGitConfigById('gitConfig_scenario_001');
assert.ok(first && first.topic === 'gitConfig');
console.log('gitConfig.test.js passed');
