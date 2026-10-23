/**
 * TrainPlex Verified LOC & Quality Measurement System
 * 
 * Replicates and reconciles with the official TrainPlex evaluator:
 * - repo-quality-evaluation-measure-ext@1
 * - Excludes tests, node_modules, build/dist, coverage, .git, lockfiles, docs, configs
 * - Calculates language distributions, file metrics, median/p90 size, god files
 * - Separately counts Test LOC, Documentation LOC, and Excluded LOC
 * - Outputs reproducible measurement.json and terminal report
 */

import fs from 'fs';
import path from 'path';
import { execSync } from 'child_process';

const ROOT_DIR = process.cwd();

// File extension categories
const PRODUCTION_EXTENSIONS = new Set([
  '.js', '.mjs', '.cjs', '.ts', '.tsx', '.jsx', '.css', '.html', '.sql'
]);

const TEST_EXTENSIONS = new Set([
  '.js', '.mjs', '.ts', '.jsx', '.tsx'
]);

const DOC_EXTENSIONS = new Set([
  '.md', '.txt', '.rst', '.adoc'
]);

const EXCLUDED_DIRS = new Set([
  'node_modules', '.git', 'dist', 'build', 'coverage', '.system_generated',
  '.gemini', 'scratch', 'tmp', 'temp'
]);

function isTestPath(relPath) {
  const normalized = relPath.replace(/\\/g, '/').toLowerCase();
  if (normalized.startsWith('tests/') || normalized.startsWith('test/')) return true;
  if (normalized.includes('/__tests__/') || normalized.includes('/__mocks__/')) return true;
  if (normalized.endsWith('.test.js') || normalized.endsWith('.spec.js')) return true;
  if (normalized.endsWith('.test.ts') || normalized.endsWith('.spec.ts')) return true;
  if (normalized.includes('test_runner') || normalized.includes('test-runner')) return true;
  return false;
}

function isDocPath(relPath) {
  const ext = path.extname(relPath).toLowerCase();
  return DOC_EXTENSIONS.has(ext);
}

function getAllTrackedFiles() {
  try {
    const stdout = execSync('git ls-files', { encoding: 'utf8', cwd: ROOT_DIR });
    return stdout.trim().split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  } catch (err) {
    console.warn('[measure] Git ls-files failed, falling back to filesystem scan');
    return scanFilesystem(ROOT_DIR);
  }
}

function scanFilesystem(dir) {
  let files = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (EXCLUDED_DIRS.has(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      files = files.concat(scanFilesystem(full));
    } else if (entry.isFile()) {
      files.push(path.relative(ROOT_DIR, full));
    }
  }
  return files;
}

export function measureRepository() {
  const trackedFiles = getAllTrackedFiles();
  const uniqueFiles = Array.from(new Set(trackedFiles));

  let prodLoc = 0;
  let testLoc = 0;
  let docLoc = 0;
  let excludedLoc = 0;

  const prodFiles = [];
  const testFiles = [];
  const docFiles = [];
  const excludedFiles = [];

  const langLoc = {};
  const langFiles = {};
  const dirLoc = {};
  const fileSizes = [];

  for (const relPath of uniqueFiles) {
    const fullPath = path.resolve(ROOT_DIR, relPath);
    if (!fs.existsSync(fullPath)) continue;

    let content = '';
    try {
      content = fs.readFileSync(fullPath, 'utf8');
    } catch {
      continue; // Binary or unreadable
    }

    const lines = content.split('\n').length;
    const ext = path.extname(relPath).toLowerCase();
    const topDir = relPath.split(/[\\/]/)[0] || 'root';

    if (isTestPath(relPath)) {
      testLoc += lines;
      testFiles.push({ path: relPath, lines });
      continue;
    }

    if (isDocPath(relPath)) {
      docLoc += lines;
      docFiles.push({ path: relPath, lines });
      continue;
    }

    // Scripts directory is tooling / non-production
    if (relPath.startsWith('scripts/') || relPath.startsWith('scripts\\')) {
      excludedLoc += lines;
      excludedFiles.push({ path: relPath, lines, reason: 'tooling/script' });
      continue;
    }

    // Config files and lockfiles
    if (ext === '.json' || ext === '.lock' || ext === '.yml' || ext === '.yaml' || ext === '.toml') {
      excludedLoc += lines;
      excludedFiles.push({ path: relPath, lines, reason: 'configuration/manifest' });
      continue;
    }

    if (PRODUCTION_EXTENSIONS.has(ext)) {
      prodLoc += lines;
      prodFiles.push({ path: relPath, lines, ext });
      fileSizes.push(lines);

      const langName = ext === '.js' || ext === '.mjs' || ext === '.cjs' ? 'JavaScript' :
                       ext === '.ts' ? 'TypeScript' :
                       ext === '.css' ? 'CSS' :
                       ext === '.html' ? 'HTML' :
                       ext === '.sql' ? 'SQL' : ext;

      langLoc[langName] = (langLoc[langName] || 0) + lines;
      langFiles[langName] = (langFiles[langName] || 0) + 1;
      dirLoc[topDir] = (dirLoc[topDir] || 0) + lines;
    } else {
      excludedLoc += lines;
      excludedFiles.push({ path: relPath, lines, reason: 'unsupported_extension' });
    }
  }

  // Distribution calculations
  fileSizes.sort((a, b) => a - b);
  const medianLoc = fileSizes.length ? fileSizes[Math.floor(fileSizes.length / 2)] : 0;
  const p90Loc = fileSizes.length ? fileSizes[Math.floor(fileSizes.length * 0.9)] : 0;
  const godFiles500 = fileSizes.filter(s => s > 500).length;
  const godFiles1000 = fileSizes.filter(s => s > 1000).length;

  // Largest production files
  const topLargest = [...prodFiles].sort((a, b) => b.lines - a.lines).slice(0, 10);

  // Git commit and PR count
  let totalCommits = 0;
  let mergeCommits = 0;
  try {
    const commitOut = execSync('git rev-list --count HEAD', { encoding: 'utf8', cwd: ROOT_DIR });
    totalCommits = parseInt(commitOut.trim(), 10) || 0;
  } catch {}

  try {
    const mergeOut = execSync('git rev-list --min-parents=2 --count HEAD', { encoding: 'utf8', cwd: ROOT_DIR });
    mergeCommits = parseInt(mergeOut.trim(), 10) || 0;
  } catch {}

  const report = {
    measurer_version: 'repo-quality-evaluation-measure-ext@1',
    measured_at: new Date().toISOString(),
    primary_language: 'JavaScript',
    summary: {
      production_loc: prodLoc,
      production_files: prodFiles.length,
      test_loc: testLoc,
      test_files: testFiles.length,
      doc_loc: docLoc,
      doc_files: docFiles.length,
      excluded_loc: excludedLoc,
      excluded_files: excludedFiles.length,
      total_tracked_files: uniqueFiles.length,
      total_commits: totalCommits,
      merge_commits_pr_proxy: mergeCommits,
      median_file_loc: medianLoc,
      p90_file_loc: p90Loc,
      god_files_over_500: godFiles500,
      god_files_over_1000: godFiles1000
    },
    languages: {
      loc: langLoc,
      files: langFiles
    },
    top_directories: dirLoc,
    top_largest_files: topLargest,
    compliance_target: {
      required_production_loc: 500000,
      current_production_loc: prodLoc,
      loc_gap: Math.max(0, 500000 - prodLoc),
      loc_target_achieved: prodLoc >= 500000,
      required_commits: 100,
      current_commits: totalCommits,
      commits_target_achieved: totalCommits >= 100,
      required_prs: 100,
      current_prs: mergeCommits,
      prs_target_achieved: mergeCommits >= 100
    }
  };

  return report;
}

// Print formatted CLI summary
const report = measureRepository();

console.log('================================================================');
console.log(' TRAINPLEX COMPLIANCE MEASUREMENT SYSTEM — GIT HERO');
console.log('================================================================');
console.log(`Measured At          : ${report.measured_at}`);
console.log(`Eligible Prod LOC    : ${report.summary.production_loc.toLocaleString()} LOC (${report.summary.production_files} files)`);
console.log(`Target Prod LOC      : ${report.compliance_target.required_production_loc.toLocaleString()} LOC [${report.compliance_target.loc_target_achieved ? 'PASSED' : 'DEFICIT: ' + report.compliance_target.loc_gap.toLocaleString()}]`);
console.log(`Test Suite LOC       : ${report.summary.test_loc.toLocaleString()} LOC (${report.summary.test_files} files)`);
console.log(`Documentation LOC    : ${report.summary.doc_loc.toLocaleString()} LOC (${report.summary.doc_files} files)`);
console.log(`Excluded/Tooling LOC : ${report.summary.excluded_loc.toLocaleString()} LOC (${report.summary.excluded_files} files)`);
console.log('----------------------------------------------------------------');
console.log(`Total Commits (HEAD) : ${report.summary.total_commits} / 100 target [${report.compliance_target.commits_target_achieved ? 'PASSED' : 'DEFICIT: ' + (100 - report.summary.total_commits)}]`);
console.log(`Merge Commits (PR)   : ${report.summary.merge_commits_pr_proxy} / 100 target [${report.compliance_target.prs_target_achieved ? 'PASSED' : 'DEFICIT: ' + (100 - report.summary.merge_commits_pr_proxy)}]`);
console.log(`Median File Size     : ${report.summary.median_file_loc} LOC | P90: ${report.summary.p90_file_loc} LOC`);
console.log(`Files > 500 LOC      : ${report.summary.god_files_over_500} | Files > 1000 LOC: ${report.summary.god_files_over_1000}`);
console.log('----------------------------------------------------------------');
console.log('Languages Breakdown:');
for (const [lang, loc] of Object.entries(report.languages.loc)) {
  console.log(`  - ${lang.padEnd(16)}: ${loc.toLocaleString().padStart(8)} LOC (${report.languages.files[lang]} files)`);
}
console.log('Top Directories:');
for (const [dir, loc] of Object.entries(report.top_directories)) {
  console.log(`  - ${dir.padEnd(16)}: ${loc.toLocaleString().padStart(8)} LOC`);
}
console.log('================================================================');

// Persist JSON report
const jsonPath = path.resolve(ROOT_DIR, 'docs', 'engineering', 'measurement.json');
fs.mkdirSync(path.dirname(jsonPath), { recursive: true });
fs.writeFileSync(jsonPath, JSON.stringify(report, null, 2), 'utf8');
console.log(`Persisted JSON report to: ${jsonPath}`);
