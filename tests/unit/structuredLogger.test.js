import assert from 'assert';
import { formatLogEntry } from '../../server/utils/structuredLogger.js';
const parsed = JSON.parse(formatLogEntry('info', 'started', { port: 3000 }));
assert.strictEqual(parsed.level, 'INFO');
console.log('structuredLogger.test.js passed');
