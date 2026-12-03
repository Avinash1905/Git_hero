import assert from 'assert';
import { toJsonLines } from '../../server/utils/jsonLines.js';
assert.strictEqual(toJsonLines([{a:1},{b:2}]), '{"a":1}\n{"b":2}');
console.log('jsonLines.test.js passed');
