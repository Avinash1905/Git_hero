import assert from 'assert';
import { normalizeVfsPath } from '../../src/utils/pathNormalizer.js';
assert.strictEqual(normalizeVfsPath('/a/b/../c'), '/a/c');
console.log('pathNormalizer.test.js passed');
