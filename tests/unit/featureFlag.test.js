import assert from 'assert';
import { isFeatureEnabled } from '../../server/utils/featureFlag.js';
assert.strictEqual(isFeatureEnabled({ dark: true }, 'dark'), true); assert.strictEqual(isFeatureEnabled({}, 'dark', false), false);
console.log('featureFlag.test.js passed');
