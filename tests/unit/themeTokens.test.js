import assert from 'assert';
import { getThemeToken } from '../../src/utils/themeTokens.js';
assert.strictEqual(getThemeToken({ bg: '#111' }, 'bg'), '#111');
console.log('themeTokens.test.js passed');
