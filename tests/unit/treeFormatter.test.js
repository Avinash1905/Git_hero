import assert from 'assert';
import { formatTreeLine } from '../../src/utils/treeFormatter.js';
assert.strictEqual(formatTreeLine('src', 1, true), '  └─ src');
console.log('treeFormatter.test.js passed');
