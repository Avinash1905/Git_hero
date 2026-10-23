/**
 * Automated Unit Test Suite for SemanticConflictDetector Subsystem
 * Pull Request #34 | Domain: diff-engine
 */

import assert from 'node:assert';
import { SemanticConflictDetector, createSemanticConflictDetector } from '../../src/diff/semantic/SemanticConflictDetector.js';

console.log('==================================================');
console.log(' TEST SUITE: PR #34 - SemanticConflictDetector Subsystem');
console.log('==================================================');

let passed = 0;
let total = 0;

function it(desc, fn) {
  total++;
  try {
    fn();
    console.log('  ✓ ' + desc);
    passed++;
  } catch (err) {
    console.error('  ✗ ' + desc + ':', err.message);
  }
}

async function run() {
  it('Should instantiate SemanticConflictDetector with default configuration', () => {
    const instance = createSemanticConflictDetector();
    assert.ok(instance);
    assert.strictEqual(instance.options.DOMAIN, 'diff-engine');
  });

  it('Should set, get, and delete entity records', () => {
    const instance = new SemanticConflictDetector();
    const record = instance.set('test-key-1', { foo: 'bar', value: 42 });
    assert.strictEqual(record.id, 'test-key-1');
    assert.strictEqual(instance.has('test-key-1'), true);

    const fetched = instance.get('test-key-1');
    assert.strictEqual(fetched.data.foo, 'bar');

    const deleted = instance.delete('test-key-1');
    assert.strictEqual(deleted, true);
    assert.strictEqual(instance.has('test-key-1'), false);
  });

  it('Should process batch operations transactionally', () => {
    const instance = new SemanticConflictDetector();
    const batch = [
      { type: 'set', id: 'batch-1', data: { score: 100 } },
      { type: 'set', id: 'batch-2', data: { score: 200 } }
    ];
    const res = instance.processBatch(batch);
    assert.strictEqual(res.successfulCount, 2);
    assert.strictEqual(instance.has('batch-1'), true);
    assert.strictEqual(instance.has('batch-2'), true);
  });

  it('Should verify data integrity with checksum hashing', () => {
    const instance = new SemanticConflictDetector();
    instance.set('item-1', { a: 1, b: 2 });
    const report = instance.verifyIntegrity();
    assert.strictEqual(report.integrityOk, true);
    assert.strictEqual(report.totalChecked, 1);
  });

  it('Should export and import state seamlessly', () => {
    const instance1 = new SemanticConflictDetector();
    instance1.set('persisted-key', { message: 'hello world' });
    const exported = instance1.exportState();

    const instance2 = new SemanticConflictDetector();
    const importRes = instance2.importState(exported);
    assert.strictEqual(importRes.imported, 1);
    assert.strictEqual(instance2.has('persisted-key'), true);
  });

  console.log('--------------------------------------------------');
  console.log(' RESULTS: ' + passed + ' / ' + total + ' TESTS PASSED');
  console.log('==================================================');
  if (passed !== total) {
    process.exit(1);
  }
}

run().catch(err => {
  console.error('Test suite failed:', err);
  process.exit(1);
});
