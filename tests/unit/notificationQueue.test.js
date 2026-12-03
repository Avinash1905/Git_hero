import assert from 'assert';
import { pushToast } from '../../src/utils/notificationQueue.js';
assert.strictEqual(pushToast(['a','b','c'], 'd', 3).length, 3);
console.log('notificationQueue.test.js passed');
