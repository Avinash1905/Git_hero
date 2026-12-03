import assert from 'assert';
import { assignBucket } from '../../server/utils/abTestBucket.js';
assert.ok(['A', 'B'].includes(assignBucket('user-42')));
console.log('abTestBucket.test.js passed');
