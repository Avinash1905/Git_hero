import assert from 'assert';
import { tokenizeCommand } from '../../src/utils/commandTokenizer.js';
assert.deepStrictEqual(tokenizeCommand('git commit -m'), ['git', 'commit', '-m']);
console.log('commandTokenizer.test.js passed');
