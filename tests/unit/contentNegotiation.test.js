import assert from 'assert';
import { prefersJson } from '../../server/utils/contentNegotiation.js';
assert.strictEqual(prefersJson('application/json'), true);
console.log('contentNegotiation.test.js passed');
