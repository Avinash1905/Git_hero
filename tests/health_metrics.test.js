process.env.NODE_ENV = 'test';
import assert from 'node:assert';
import http from 'node:http';
import app from '../server/server.js';

console.log('==================================================');
console.log(' HEALTH & PROMETHEUS METRICS INTEGRATION TESTS');
console.log('==================================================');

let passCount = 0;
let totalCount = 0;

function it(desc, fn) {
  totalCount++;
  try {
    fn();
    console.log(`  ✓ ${desc}`);
    passCount++;
  } catch (err) {
    console.error(`  ✗ ${desc}:`, err.message);
  }
}

async function runAsyncTests() {
  it('Should have server instance defined', () => {
    assert.ok(app);
  });

  const server = http.createServer(app);
  await new Promise(resolve => server.listen(0, resolve));
  const port = server.address().port;

  await new Promise((resolve, reject) => {
    http.get(`http://localhost:${port}/health`, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          totalCount++;
          assert.strictEqual(res.statusCode, 200);
          const parsed = JSON.parse(data);
          assert.strictEqual(parsed.status, 'healthy');
          assert.strictEqual(parsed.database, 'connected');
          assert.ok(parsed.levelsLoaded >= 250);
          console.log('  ✓ Should respond with 200 OK and healthy status on /health');
          passCount++;
          resolve();
        } catch (e) {
          console.error('  ✗ Health test failed:', e.message);
          reject(e);
        }
      });
    }).on('error', reject);
  });

  await new Promise((resolve, reject) => {
    http.get(`http://localhost:${port}/metrics`, res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          totalCount++;
          assert.strictEqual(res.statusCode, 200);
          assert.ok(data.includes('githero_uptime_seconds'));
          assert.ok(data.includes('githero_levels_loaded'));
          assert.ok(data.includes('githero_process_memory_bytes'));
          console.log('  ✓ Should respond with Prometheus format metrics on /metrics');
          passCount++;
          resolve();
        } catch (e) {
          console.error('  ✗ Metrics test failed:', e.message);
          reject(e);
        }
      });
    }).on('error', reject);
  });

  server.close(() => {
    console.log('--------------------------------------------------');
    console.log(` HEALTH & METRICS TESTS: ${passCount} / ${totalCount} PASSED`);
    console.log('==================================================');
    process.exit(passCount === totalCount ? 0 : 1);
  });
}

runAsyncTests().catch(err => {
  console.error('Fatal test error:', err);
  process.exit(1);
});
