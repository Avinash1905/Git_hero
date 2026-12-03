import assert from 'assert';
import { getMimeType } from '../../server/utils/mimeTypes.js';
assert.strictEqual(getMimeType('.json'), 'application/json');
console.log('mimeTypes.test.js passed');
