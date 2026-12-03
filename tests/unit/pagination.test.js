import assert from 'assert';
import { paginate } from '../../server/utils/pagination.js';
assert.deepStrictEqual(paginate({ page: 2, limit: 10 }), { page: 2, limit: 10, offset: 10 });
assert.deepStrictEqual(paginate({ page: -1, limit: 500 }), { page: 1, limit: 100, offset: 0 });
console.log('pagination.test.js passed');
