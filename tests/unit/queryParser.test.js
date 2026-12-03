import assert from 'assert';
import { parseIntParam } from '../../server/utils/queryParser.js';
assert.strictEqual(parseIntParam('42', 0), 42);
console.log('queryParser.test.js passed');
