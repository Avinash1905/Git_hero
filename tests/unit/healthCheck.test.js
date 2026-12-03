import assert from 'assert';
import { runHealthChecks } from '../../server/utils/healthCheck.js';
const res = await runHealthChecks({ db: async () => true, cache: async () => false });
assert.strictEqual(res.status, 'DEGRADED');
console.log('healthCheck.test.js passed');
