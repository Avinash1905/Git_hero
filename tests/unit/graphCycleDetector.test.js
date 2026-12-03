import assert from 'assert';
import { hasCycle } from '../../src/utils/graphCycleDetector.js';
assert.strictEqual(hasCycle({a:['b'], b:['a']}), true); assert.strictEqual(hasCycle({a:['b'], b:[]}), false);
console.log('graphCycleDetector.test.js passed');
