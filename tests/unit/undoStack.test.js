import assert from 'assert';
import { UndoStack } from '../../src/utils/undoStack.js';
const u = new UndoStack(2); u.push(1); u.push(2); u.push(3); assert.strictEqual(u.pop(), 3);
console.log('undoStack.test.js passed');
