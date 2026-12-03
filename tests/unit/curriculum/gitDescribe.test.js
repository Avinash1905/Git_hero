import assert from 'assert';
import { gitDescribeScenarios, getGitDescribeById } from '../../../src/curriculum/gitDescribe.js';
assert.strictEqual(gitDescribeScenarios.length, 200);
const first = getGitDescribeById('gitDescribe_scenario_001');
assert.ok(first && first.topic === 'gitDescribe');
console.log('gitDescribe.test.js passed');
