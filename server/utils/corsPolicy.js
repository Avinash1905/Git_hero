export function isOriginAllowed(origin, allowlist = []) {
  if (!origin) return false;
  return allowlist.includes('*') || allowlist.includes(origin);
}
