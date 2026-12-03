import assert from 'assert';
import { computeDiffStats } from '../../src/utils/diffStats.js';
assert.deepStrictEqual(computeDiffStats(['+a', '-b', ' c']), { added: 1, removed: 1 });
console.log('diffStats.test.js passed');
