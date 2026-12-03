import assert from 'assert';
import { gitCatFileScenarios, getGitCatFileById } from '../../../src/curriculum/gitCatFile.js';
assert.strictEqual(gitCatFileScenarios.length, 200);
const first = getGitCatFileById('gitCatFile_scenario_001');
assert.ok(first && first.topic === 'gitCatFile');
console.log('gitCatFile.test.js passed');
