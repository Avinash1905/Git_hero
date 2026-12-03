import assert from 'assert';
import { topoSort } from '../../src/utils/topoSort.js';
assert.deepStrictEqual(topoSort(['a', 'b'], [['a', 'b']]), ['a', 'b']);
console.log('topoSort.test.js passed');
