import assert from 'assert';
import { createErrorState } from '../../src/utils/errorBoundaryHelper.js';
assert.deepStrictEqual(createErrorState(new Error('boom')), { hasError: true, message: 'boom' });
console.log('errorBoundaryHelper.test.js passed');
