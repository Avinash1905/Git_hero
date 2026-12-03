import assert from 'assert';
import { chunkArray } from '../../server/utils/chunkArray.js';
assert.deepStrictEqual(chunkArray([1,2,3], 2), [[1,2],[3]]);
console.log('chunkArray.test.js passed');
