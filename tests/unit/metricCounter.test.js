import assert from 'assert';
import { MetricCounter } from '../../server/utils/metricCounter.js';
const m = new MetricCounter(); m.inc('req'); m.inc('req', 2);
assert.strictEqual(m.get('req'), 3);
console.log('metricCounter.test.js passed');
