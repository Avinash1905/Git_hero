import assert from 'assert';
import { paginate } from '../../server/utils/pagination.js';
assert.deepStrictEqual(paginate({ page: 2, limit: 10 }), { page: 2, limit: 10, offset: 10 });
console.log('pagination.test.js passed');
