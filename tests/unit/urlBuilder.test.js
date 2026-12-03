import assert from 'assert';
import { buildUrl } from '../../src/utils/urlBuilder.js';
assert.strictEqual(buildUrl('/api/levels', { page: '1' }), '/api/levels?page=1');
console.log('urlBuilder.test.js passed');
