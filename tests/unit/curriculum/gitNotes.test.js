import assert from 'assert';
import { gitNotesScenarios, getGitNotesById } from '../../../src/curriculum/gitNotes.js';
assert.strictEqual(gitNotesScenarios.length, 200);
const first = getGitNotesById('gitNotes_scenario_001');
assert.ok(first && first.topic === 'gitNotes');
console.log('gitNotes.test.js passed');
