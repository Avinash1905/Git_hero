import assert from 'assert';
import { omitKeys } from '../../server/utils/omitKeys.js';
assert.deepStrictEqual(omitKeys({a:1,b:2}, ['b']), {a:1});
console.log('omitKeys.test.js passed');
