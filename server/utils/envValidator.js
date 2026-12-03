export function validateEnv(env, requiredKeys = []) {
  const missing = requiredKeys.filter(k => !env[k] || String(env[k]).trim() === '');
  return { valid: missing.length === 0, missing };
}
