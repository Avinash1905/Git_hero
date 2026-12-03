import assert from 'assert';
import { createCodeChallenge } from '../../server/utils/pkceHelper.js';
assert.ok(createCodeChallenge('test-verifier').length > 20);
console.log('pkceHelper.test.js passed');
