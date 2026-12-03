export function tokenizeCommand(input) {
  return String(input || '').trim().split(/\s+/).filter(Boolean);
}
