export async function runHealthChecks(checks = {}) {
  const results = {};
  let healthy = true;
  for (const [name, fn] of Object.entries(checks)) {
    try { results[name] = (await fn()) ? 'UP' : 'DOWN'; if (results[name] === 'DOWN') healthy = false; }
    catch { results[name] = 'DOWN'; healthy = false; }
  }
  return { status: healthy ? 'UP' : 'DEGRADED', checks: results };
}
