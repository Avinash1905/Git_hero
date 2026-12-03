import assert from 'assert';
import { gitRevParseScenarios, getGitRevParseById } from '../../../src/curriculum/gitRevParse.js';
assert.strictEqual(gitRevParseScenarios.length, 200);
const first = getGitRevParseById('gitRevParse_scenario_001');
assert.ok(first && first.topic === 'gitRevParse');
console.log('gitRevParse.test.js passed');
