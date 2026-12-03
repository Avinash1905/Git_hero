import assert from 'assert';
import { estimateUsageRatio } from '../../src/utils/storageQuota.js';
assert.strictEqual(estimateUsageRatio(2621440), 0.5);
console.log('storageQuota.test.js passed');
