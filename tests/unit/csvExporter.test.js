import assert from 'assert';
import { toCsvRow } from '../../server/utils/csvExporter.js';
assert.strictEqual(toCsvRow(['a', 'b"c']), '"a","b""c"');
console.log('csvExporter.test.js passed');
