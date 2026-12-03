import assert from 'assert';
import { LRUCache } from '../../server/utils/lruCache.js';
const c = new LRUCache(2);
c.set('a', 1); c.set('b', 2); c.get('a'); c.set('c', 3);
assert.strictEqual(c.get('b'), undefined);
assert.strictEqual(c.get('a'), 1);
console.log('lruCache.test.js passed');
