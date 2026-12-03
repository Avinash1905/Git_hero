import assert from 'assert';
import { gitSubmoduleScenarios, getGitSubmoduleById } from '../../../src/curriculum/gitSubmodule.js';
assert.strictEqual(gitSubmoduleScenarios.length, 200);
const first = getGitSubmoduleById('gitSubmodule_scenario_001');
assert.ok(first && first.topic === 'gitSubmodule');
console.log('gitSubmodule.test.js passed');
