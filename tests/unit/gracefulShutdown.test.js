import assert from 'assert';
import { createShutdownRegistry } from '../../server/utils/gracefulShutdown.js';
const r = createShutdownRegistry(); let x = 0; r.register(() => { x = 1; }); await r.runAll(); assert.strictEqual(x, 1);
console.log('gracefulShutdown.test.js passed');
