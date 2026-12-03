import assert from 'assert';
import { gitBlameScenarios, getGitBlameById } from '../../../src/curriculum/gitBlame.js';
assert.strictEqual(gitBlameScenarios.length, 200);
const first = getGitBlameById('gitBlame_scenario_001');
assert.ok(first && first.topic === 'gitBlame');
console.log('gitBlame.test.js passed');
