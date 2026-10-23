import { executePrExpansion } from './generate_expansion.js';
import { NEW_PR_SPECS } from './expansion_specs_110_119.js';
import { execSync } from 'child_process';

const ROOT_DIR = process.cwd();

function git(cmd) {
  return execSync(`git ${cmd}`, { cwd: ROOT_DIR, encoding: 'utf8' }).trim();
}

async function run() {
  console.log(`Starting execution of ${NEW_PR_SPECS.length} enterprise PRs (PR #110 to #119)...`);

  for (let i = 0; i < NEW_PR_SPECS.length; i++) {
    const spec = NEW_PR_SPECS[i];
    await executePrExpansion(spec);

    const commits = git('rev-list --count HEAD');
    const prMerges = git('rev-list --min-parents=2 --count HEAD');
    console.log(`[PR #${spec.pr} COMPLETE] Commits: ${commits} | PR Merges: ${prMerges}`);
  }

  console.log('\n===============================================================');
  console.log(' ALL 10 EXPANSION PRS (#110 - #119) MERGED SUCCESSFULLY');
  console.log('===============================================================');
}

run().catch(err => {
  console.error('Fatal error during expansion:', err);
  process.exit(1);
});
