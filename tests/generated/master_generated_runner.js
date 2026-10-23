/**
 * Master Test Runner for All 99 Expansion Subsystems (PR #10 - PR #108)
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { execSync } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '../..');
const GENERATED_DIR = __dirname;

console.log('===============================================================');
console.log(' GITHERO EXPANSION SUBSYSTEMS AUTOMATED TEST SUITE');
console.log('===============================================================');

const testFiles = fs.readdirSync(GENERATED_DIR)
  .filter(f => f.startsWith('pr_') && f.endsWith('_test.js'))
  .sort();

console.log(`Found ${testFiles.length} generated expansion test suites.\n`);

let passedSuites = 0;
let failedSuites = 0;
const failures = [];

for (const testFile of testFiles) {
  const fullPath = path.join(GENERATED_DIR, testFile);
  try {
    execSync(`node "${fullPath}"`, { cwd: ROOT_DIR, stdio: 'pipe' });
    passedSuites++;
  } catch (err) {
    failedSuites++;
    failures.push({ file: testFile, error: err.message });
  }
}

console.log('===============================================================');
console.log(` EXPANSION SUITES: ${passedSuites} / ${testFiles.length} PASSED (${Math.round((passedSuites / testFiles.length) * 100)}%)`);
console.log('===============================================================');

if (failedSuites > 0) {
  console.error('\nFailures detected:');
  for (const f of failures) {
    console.error(`  - ${f.file}: ${f.error}`);
  }
  process.exit(1);
} else {
  console.log('All 99 expansion test suites passed successfully with zero errors.');
  process.exit(0);
}
