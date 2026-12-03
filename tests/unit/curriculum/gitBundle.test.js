import assert from 'assert';
import { gitBundleScenarios, getGitBundleById } from '../../../src/curriculum/gitBundle.js';
assert.strictEqual(gitBundleScenarios.length, 200);
const first = getGitBundleById('gitBundle_scenario_001');
assert.ok(first && first.topic === 'gitBundle');
console.log('gitBundle.test.js passed');
