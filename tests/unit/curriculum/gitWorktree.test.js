import assert from 'assert';
import { gitWorktreeScenarios, getGitWorktreeById } from '../../../src/curriculum/gitWorktree.js';
assert.strictEqual(gitWorktreeScenarios.length, 200);
const first = getGitWorktreeById('gitWorktree_scenario_001');
assert.ok(first && first.topic === 'gitWorktree');
console.log('gitWorktree.test.js passed');
