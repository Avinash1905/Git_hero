import assert from 'assert';
import { gitArchiveScenarios, getGitArchiveById } from '../../../src/curriculum/gitArchive.js';
assert.strictEqual(gitArchiveScenarios.length, 200);
const first = getGitArchiveById('gitArchive_scenario_001');
assert.ok(first && first.topic === 'gitArchive');
console.log('gitArchive.test.js passed');
