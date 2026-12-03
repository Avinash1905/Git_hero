import assert from 'assert';
import { diffObjects } from '../../server/utils/objectDiff.js';
assert.deepStrictEqual(diffObjects({a:1}, {a:2}), {a:{from:1,to:2}});
console.log('objectDiff.test.js passed');
