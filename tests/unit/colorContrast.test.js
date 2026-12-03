import assert from 'assert';
import { relativeLuminance } from '../../src/utils/colorContrast.js';
assert.strictEqual(relativeLuminance(0, 0, 0), 0);
console.log('colorContrast.test.js passed');
