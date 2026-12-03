import assert from 'assert';
import { matchesKeywords } from '../../src/utils/searchIndex.js';
assert.strictEqual(matchesKeywords('Git Hero Level 1', ['git', 'level']), true);
console.log('searchIndex.test.js passed');
