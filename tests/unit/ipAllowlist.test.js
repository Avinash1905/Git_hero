import assert from 'assert';
import { isIpAllowed } from '../../server/utils/ipAllowlist.js';
assert.strictEqual(isIpAllowed('127.0.0.1', ['127.0.0.1']), true);
console.log('ipAllowlist.test.js passed');
