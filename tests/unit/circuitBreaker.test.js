import assert from 'assert';
import { CircuitBreaker } from '../../server/utils/circuitBreaker.js';
const cb = new CircuitBreaker(2, 1000);
cb.recordFailure(100); cb.recordFailure(200);
assert.strictEqual(cb.canExecute(500), false);
assert.strictEqual(cb.canExecute(1300), true);
cb.recordSuccess();
assert.strictEqual(cb.state, 'CLOSED');
console.log('circuitBreaker.test.js passed');
