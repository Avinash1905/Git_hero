import assert from 'assert';
import { RedoStack } from '../../src/utils/redoStack.js';
const r = new RedoStack(2); r.push(1); assert.strictEqual(r.pop(), 1);
console.log('redoStack.test.js passed');
