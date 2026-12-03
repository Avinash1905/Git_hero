import assert from 'assert';
import { pickKeys } from '../../server/utils/pickKeys.js';
assert.deepStrictEqual(pickKeys({a:1,b:2}, ['a']), {a:1});
console.log('pickKeys.test.js passed');
