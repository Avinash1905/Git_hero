export function computeDiffStats(lines) {
  let added = 0, removed = 0;
  for (const l of lines) { if (l.startsWith('+')) added++; else if (l.startsWith('-')) removed++; }
  return { added, removed };
}
