import assert from 'assert';
import { parseCommitMessage } from '../../src/utils/commitMessageParser.js';
assert.deepStrictEqual(parseCommitMessage('feat(ui): add button'), { type: 'feat', scope: 'ui', subject: 'add button' });
console.log('commitMessageParser.test.js passed');
