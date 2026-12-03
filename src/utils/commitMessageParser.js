export function parseCommitMessage(msg) {
  const m = String(msg || '').match(/^([a-z]+)(?:\(([^)]+)\))?:\s*(.+)$/);
  return m ? { type: m[1], scope: m[2] || null, subject: m[3] } : null;
}
