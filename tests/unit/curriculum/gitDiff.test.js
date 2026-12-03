import assert from 'assert';
import { gitDiffScenarios, getGitDiffById } from '../../../src/curriculum/gitDiff.js';
assert.strictEqual(gitDiffScenarios.length, 200);
const first = getGitDiffById('gitDiff_scenario_001');
assert.ok(first && first.topic === 'gitDiff');
console.log('gitDiff.test.js passed');
