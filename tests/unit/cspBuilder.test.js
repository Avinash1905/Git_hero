import assert from 'assert';
import { buildCSP } from '../../server/utils/cspBuilder.js';
const csp = buildCSP({ 'default-src': ["'self'"], 'img-src': ["'self'", 'data:'] });
assert.strictEqual(csp, "default-src 'self'; img-src 'self' data:");
console.log('cspBuilder.test.js passed');
