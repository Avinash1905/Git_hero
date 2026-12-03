import assert from 'assert';
import { normalizeShortcut } from '../../src/utils/keyboardShortcuts.js';
assert.strictEqual(normalizeShortcut({ ctrlKey: true, key: 'k' }), 'Ctrl+K');
console.log('keyboardShortcuts.test.js passed');
