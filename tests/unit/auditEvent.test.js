import assert from 'assert';
import { createAuditEvent } from '../../server/utils/auditEvent.js';
assert.strictEqual(createAuditEvent('u1', 'LOGIN', 'auth').action, 'LOGIN');
console.log('auditEvent.test.js passed');
