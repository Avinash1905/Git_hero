import assert from 'assert';
import { buildCSP } from '../../server/utils/cspBuilder.js';
assert.strictEqual(buildCSP({ 'default-src': ["'self'"] }), "default-src 'self'");
console.log('cspBuilder.test.js passed');
