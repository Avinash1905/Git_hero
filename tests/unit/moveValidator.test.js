import assert from 'assert';
import { isValidMove } from '../../src/utils/moveValidator.js';
assert.strictEqual(isValidMove('git status'), true); assert.strictEqual(isValidMove('   '), false);
console.log('moveValidator.test.js passed');
