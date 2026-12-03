import assert from 'assert';
import { getBreakpoint } from '../../src/utils/responsiveBreakpoint.js';
assert.strictEqual(getBreakpoint(1280), 'lg');
console.log('responsiveBreakpoint.test.js passed');
