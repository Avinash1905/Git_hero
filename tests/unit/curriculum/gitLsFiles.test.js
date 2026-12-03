import assert from 'assert';
import { gitLsFilesScenarios, getGitLsFilesById } from '../../../src/curriculum/gitLsFiles.js';
assert.strictEqual(gitLsFilesScenarios.length, 200);
const first = getGitLsFilesById('gitLsFiles_scenario_001');
assert.ok(first && first.topic === 'gitLsFiles');
console.log('gitLsFiles.test.js passed');
