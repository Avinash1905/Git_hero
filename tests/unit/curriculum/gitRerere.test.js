import assert from 'assert';
import { gitRerereScenarios, getGitRerereById } from '../../../src/curriculum/gitRerere.js';
assert.strictEqual(gitRerereScenarios.length, 200);
const first = getGitRerereById('gitRerere_scenario_001');
assert.ok(first && first.topic === 'gitRerere');
console.log('gitRerere.test.js passed');
