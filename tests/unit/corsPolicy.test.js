import assert from 'assert';
import { isOriginAllowed } from '../../server/utils/corsPolicy.js';
assert.strictEqual(isOriginAllowed('https://githero.dev', ['https://githero.dev']), true);
assert.strictEqual(isOriginAllowed('https://evil.com', ['https://githero.dev']), false);
console.log('corsPolicy.test.js passed');
