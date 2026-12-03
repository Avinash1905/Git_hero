import assert from 'assert';
import { parseHeaderList } from '../../server/utils/headerParser.js';
assert.deepStrictEqual(parseHeaderList('gzip, br, deflate'), ['gzip', 'br', 'deflate']);
console.log('headerParser.test.js passed');
