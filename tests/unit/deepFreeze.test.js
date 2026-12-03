import assert from 'assert';
import { deepFreeze } from '../../server/utils/deepFreeze.js';
const cfg = deepFreeze({ nested: { a: 1 } });
assert.strictEqual(Object.isFrozen(cfg.nested), true);
console.log('deepFreeze.test.js passed');
