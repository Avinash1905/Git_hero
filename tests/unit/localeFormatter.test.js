import assert from 'assert';
import { formatNumber } from '../../src/utils/localeFormatter.js';
assert.strictEqual(formatNumber(1000), '1,000');
console.log('localeFormatter.test.js passed');
